import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { motion } from "framer-motion";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  QORECHAIN_REST_ENDPOINTS,
  classifyEvmWindowRejection,
  qorechainTestnet,
  evmWindowStatus,
  type EvmWindowRejection,
} from "@qorechain/evm";
import { useQuery } from "@tanstack/react-query";
import { formatEther } from "viem";
import { useAccount, useBalance, useBlockNumber, useSendTransaction } from "wagmi";
import { RELAYERS, EVM_RE } from "./boardData";
import { useBoard } from "./useBoard";
import { AnimatedNumber } from "./AnimatedNumber";
import { Radar } from "./Radar";
import { PulseLine } from "./PulseLine";
import { HowItWorks } from "./HowItWorks";

// The board is lazy-loaded so the wallet + table code splits out of the first chunk.
const Board = lazy(() => import("./Board").then((m) => ({ default: m.Board })));

const REMEDY: Record<EvmWindowRejection, string> = {
  "no-pqc-key": "This account has no registered ML-DSA-87 key. Register one on the native lane first.",
  "no-window": "No EVM authorisation window is open. Open one on the native lane, then retry.",
  exhausted: "The window has run out of blocks, transactions or value. Open a new one.",
  invalid: "The chain refused the window parameters.",
};

/**
 * True when the send failed because the user rejected it in their wallet.
 * A rejection is not a window error, so the REMEDY map never matches it —
 * without this check the site showed the raw viem error dump instead.
 */
function isUserRejection(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as {
    name?: string;
    message?: string;
    walk?: (fn: (inner: unknown) => boolean) => unknown;
  };
  if (e.name === "UserRejectedRequestError") return true;
  if (typeof e.walk === "function") {
    try {
      if (e.walk((inner) => (inner as { name?: string })?.name === "UserRejectedRequestError"))
        return true;
    } catch {
      // fall through to the message check
    }
  }
  return /user rejected/i.test(e.message ?? "");
}

/**
 * The REST API of each chain, through the dev server's proxy (vite.config.ts):
 * the public REST endpoints send no CORS headers. Same chains as
 * QORECHAIN_REST_ENDPOINTS.
 */
const REST_PROXY: Record<number, string | undefined> = Object.fromEntries(
  Object.keys(QORECHAIN_REST_ENDPOINTS).map((id) => [
    Number(id),
    Number(id) === qorechainTestnet.id ? "/lcd-testnet" : "/lcd-mainnet",
  ]),
);

/** The account's EVM authorisation window, read over the native-lane REST API. */
function WindowStatus({ address, chainId }: { address: `0x${string}`; chainId: number }) {
  const rest = REST_PROXY[chainId];
  const { data, error, isLoading } = useQuery({
    queryKey: ["evm-window", chainId, address],
    queryFn: () => evmWindowStatus({ rest: rest!, address }),
    enabled: rest !== undefined,
    refetchInterval: 10_000,
  });
  if (!rest) return <p>Unknown network.</p>;
  if (isLoading) return <p>Reading the EVM window…</p>;
  if (error) return <p>Could not read the window: {error.message}</p>;
  if (!data?.found) {
    return (
      <p className="window-line">
        <i className="dot dot-dead" /> EVM window: <strong>none</strong> — sending from this account is
        refused until one is opened.
      </p>
    );
  }
  return (
    <p className="window-line">
      <i className={`dot ${data.live ? "dot-live" : "dot-dead"}`} /> EVM window:{" "}
      <strong>{data.live ? "live" : "not usable"}</strong> ·{" "}
      <span className="mono">{data.remainingBlocks.toString()}</span> blocks ·{" "}
      <span className="mono">{data.remainingTxs.toString()}</span> transactions ·{" "}
      <span className="mono">{data.remainingValue.toString()}</span> uqor left
    </p>
  );
}

function Logo() {
  return (
    <span className="logo" aria-label="Blinkboard">
      <svg viewBox="0 0 32 32" className="logo-mark" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="none" stroke="#2bff88" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="8.5" fill="none" stroke="#37e6ff" strokeWidth="1" opacity="0.6" />
        <circle cx="16" cy="16" r="3.2" fill="#2bff88" />
        <line x1="16" y1="3" x2="16" y2="7" stroke="#2bff88" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="16" y1="25" x2="16" y2="29" stroke="#2bff88" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="3" y1="16" x2="7" y2="16" stroke="#2bff88" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="25" y1="16" x2="29" y2="16" stroke="#2bff88" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      Blinkboard
    </span>
  );
}

export function App() {
  const { address, chainId, isConnected } = useAccount();
  const { data: balance } = useBalance({ address });
  const { data: block } = useBlockNumber({ watch: true });
  const send = useSendTransaction();
  const rejection = send.error ? classifyEvmWindowRejection(send.error) : undefined;
  const userRejected = send.error ? isUserRejection(send.error) : false;

  // Addresses the user adds to the board this session (persisted nowhere — the
  // board re-reads the on-chain list on every load).
  const [extra, setExtra] = useState<string[]>([]);
  const list = useMemo(
    () =>
      Array.from(
        new Set([...RELAYERS, ...extra, ...(address && EVM_RE.test(address) ? [address] : [])]),
      ),
    [extra, address],
  );
  const board = useBoard(list);

  // Smooth scrolling (lenis) — the board is long; the scroll should feel alive.
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.12 });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <main className="wrap">
      <header className="top">
        <Logo />
        <div className="top-right">
          <span className="chain-badge">
            <i className="dot dot-live" /> Diana testnet · chain 9800
          </span>
          <ConnectButton />
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <motion.p
            className="kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Live health board for QoreChain relayers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
          >
            Is your relayer <em>up?</em>
          </motion.h1>
          <motion.p
            className="sub"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            A relayer goes dark the moment its EVM authorisation window expires — silently.
            Blinkboard watches every relayer&apos;s window live and blinks it alive or dead
            before your users notice a failed transaction.
          </motion.p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <a className="btn primary" href="#board">
              See the board ↓
            </a>
            <a
              className="btn ghost-lg"
              href="https://explore.qore.network"
              target="_blank"
              rel="noreferrer"
            >
              QoreChain explorer ↗
            </a>
          </motion.div>
        </div>
        <motion.div
          className="hero-radar"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <Radar rows={board.rows} />
        </motion.div>
      </section>

      <PulseLine block={block} />

      <section className="hero-stats" aria-label="Relayer health summary">
        <motion.div
          className="card big"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="num">
            {board.loading ? <span>…</span> : <AnimatedNumber value={board.cannot} />}{" "}
            <span className="num-of">of {board.total}</span>
          </div>
          <div className="lbl">relayers cannot send transactions right now</div>
        </motion.div>
        {[
          { n: board.live, label: "Live", cls: "stat-live" },
          { n: board.expired, label: "Expired", cls: "stat-dead" },
          { n: board.none, label: "No window", cls: "stat-dim" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className={`card stat ${s.cls}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 + i * 0.07 }}
          >
            <div className="num">
              {board.loading ? <span>…</span> : <AnimatedNumber value={s.n} />}
            </div>
            <div className="lbl">{s.label}</div>
          </motion.div>
        ))}
      </section>

      <HowItWorks />

      <Suspense fallback={<div className="card">Loading the board…</div>}>
        <Board list={list} board={board} onAdd={(a) => setExtra((xs) => [...xs, a])} />
      </Suspense>

      <section className="account" aria-labelledby="account-title">
        <h2 id="account-title">Your account</h2>
        <div className="card">
          {isConnected && address && chainId ? (
            <div>
              <p>
                Account <code className="mono">{address}</code> on chain {chainId}
              </p>
              <p>
                Balance:{" "}
                <span className="mono">{balance ? `${formatEther(balance.value)} QOR` : "…"}</span>
              </p>
              <WindowStatus address={address} chainId={chainId} />
              <button
                type="button"
                className="btn primary"
                disabled={send.isPending}
                onClick={() => send.sendTransaction({ to: address, value: 0n })}
              >
                {send.isPending ? "Sending…" : "Send 0 QOR to yourself"}
              </button>
              {send.data && (
                <p>
                  Sent:{" "}
                  <a
                    className="mono link"
                    href={`https://explore.qore.network/tx/${send.data}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {send.data}
                  </a>
                </p>
              )}
              {send.error && (
                <p className="err">
                  {userRejected
                    ? "You rejected the request in your wallet. Nothing was sent."
                    : `Refused: ${rejection ? REMEDY[rejection] : send.error.message}`}
                </p>
              )}
            </div>
          ) : (
            <p className="note">
              Connect a wallet to read your account and test a 0-QOR send through your live window.
            </p>
          )}
        </div>
      </section>

      <footer>
        Testnet only · Data read live from the Diana REST API ·{" "}
        <a className="link" href="https://docs.qorechain.io/developer-guide/evm-window-reference/" target="_blank" rel="noreferrer">
          EVM window reference
        </a>{" "}
        · Built with create-qorechain-dapp
      </footer>
    </main>
  );
}
