import { useState } from "react";
import { useQueries } from "@tanstack/react-query";
import { parseEvmWindow, toQorAddress } from "@qorechain/evm";
import { useAccount } from "wagmi";

// Public relayer addresses to watch. A connected QoreX/injected account is added too.
export const RELAYERS: string[] = ["0xF6e6fb2d33Bef3043682658E2b69F3a2F8616cCD"];
const EVM_RE = /^0x[0-9a-fA-F]{40}$/;

type Window = ReturnType<typeof parseEvmWindow>;
type Reading = { qor: string; window?: Window; windowError?: string; uqor?: bigint; balanceError?: string };

async function getJson(path: string): Promise<any> {
  const r = await fetch(`/api/rest${path}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function readAccount(evm: string): Promise<Reading> {
  const qor = toQorAddress(evm);
  const [w, b] = await Promise.allSettled([
    getJson(`/qorechain/pqc/v1/evm_window/${qor}`),
    getJson(`/cosmos/bank/v1beta1/balances/${qor}`),
  ]);
  const out: Reading = { qor };
  if (w.status === "fulfilled") out.window = parseEvmWindow(w.value);
  else out.windowError = (w.reason as Error).message;
  if (b.status === "fulfilled") {
    const coin = (b.value.balances ?? []).find((c: any) => c.denom === "uqor");
    out.uqor = BigInt(coin?.amount ?? "0");
  } else out.balanceError = (b.reason as Error).message;
  return out;
}

const fmtQor = (u?: bigint) => (u === undefined ? "?" : `${(Number(u) / 1e6).toLocaleString(undefined, { maximumFractionDigits: 6 })} QOR`);

export function Board() {
  const { address: connected } = useAccount();
  const [extra, setExtra] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [err, setErr] = useState<string | undefined>();

  const list = Array.from(
    new Set([...RELAYERS, ...extra, ...(connected && EVM_RE.test(connected) ? [connected] : [])]),
  );

  const results = useQueries({
    queries: list.map((evm) => ({
      queryKey: ["board", evm],
      queryFn: () => readAccount(evm),
      refetchInterval: 15_000,
    })),
  });

  const rows = list.map((evm, i) => ({ evm, q: results[i] }));
  const cannot = rows.filter((r) => r.q.data?.window && !(r.q.data.window.found && r.q.data.window.live)).length;
  const unreadable = rows.filter((r) => r.q.data && !r.q.data.window).length + rows.filter((r) => !r.q.data).length;

  function addAddress() {
    const v = input.trim();
    if (!EVM_RE.test(v)) return setErr("Enter a 0x address (20 bytes, 40 hex characters).");
    if (list.some((a) => a.toLowerCase() === v.toLowerCase())) return setErr("Already on the board.");
    setErr(undefined);
    setExtra([...extra, v]);
    setInput("");
  }

  return (
    <section style={{ marginBottom: "2rem" }}>
      <h2 style={{ fontSize: "1.4rem" }}>
        {cannot} of {list.length} relayers cannot send transactions right now
      </h2>
      {unreadable > 0 && <p>{unreadable} could not be read from the REST API; they are not counted above.</p>}
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
        <thead>
          <tr style={{ textAlign: "left" }}>
            <th>Account</th><th>Status</th><th>Blocks left</th><th>Txs left</th><th>Value left (uqor)</th><th>Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ evm, q }) => {
            const d = q.data;
            const w = d?.window;
            const status = !d ? (q.isError ? "error" : "loading...") : !w ? "unreadable" : !w.found ? "no window" : w.live ? "LIVE" : "EXPIRED";
            return (
              <tr key={evm} style={{ borderTop: "1px solid #ddd" }}>
                <td title={d?.qor}><code>{evm.slice(0, 10)}...{evm.slice(-6)}</code>{connected?.toLowerCase() === evm.toLowerCase() && " (you)"}</td>
                <td><b>{status}</b></td>
                <td>{w?.found ? w.remainingBlocks.toString() : "-"}</td>
                <td>{w?.found ? w.remainingTxs.toString() : "-"}</td>
                <td>{w?.found ? w.remainingValue.toString() : "-"}</td>
                <td>{d?.uqor !== undefined ? fmtQor(d.uqor) : d?.balanceError ? `unreadable (${d.balanceError})` : "..."}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div style={{ marginTop: "1rem", display: "flex", gap: 8 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="0x... address to add" style={{ flex: 1, padding: 6 }} />
        <button type="button" onClick={addAddress}>Add to board</button>
      </div>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      <p style={{ fontSize: "0.8rem", color: "#666" }}>
        Live data from api-testnet.qore.host (Diana testnet). Refreshes every 15 s. Testnet only.
      </p>
    </section>
  );
}
