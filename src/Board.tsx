import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAccount } from "wagmi";
import { EVM_RE, STATUS_META, fmtQor, type RelayerStatus } from "./boardData";
import { useBoard, type BoardData } from "./useBoard";

type Filter = "all" | RelayerStatus;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live" },
  { id: "expired", label: "Expired" },
  { id: "none", label: "No window" },
  { id: "unreadable", label: "Unreadable" },
];

export function Board({
  list,
  board,
  onAdd,
}: {
  list: string[];
  board: BoardData;
  onAdd: (address: string) => void;
}) {
  const { address: connected } = useAccount();
  const [input, setInput] = useState("");
  const [err, setErr] = useState<string | undefined>();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [copied, setCopied] = useState<string | undefined>();

  const shown = board.sorted.filter((r) => {
    if (filter !== "all") {
      if (filter === "unreadable") {
        if (r.status !== "unreadable" && r.status !== "error" && r.status !== "loading") return false;
      } else if (r.status !== filter) return false;
    }
    return r.evm.toLowerCase().includes(search.trim().toLowerCase());
  });

  function addAddress() {
    const v = input.trim();
    if (!EVM_RE.test(v)) return setErr("Enter a 0x address (20 bytes, 40 hex characters).");
    if (list.some((a) => a.toLowerCase() === v.toLowerCase())) return setErr("Already on the board.");
    setErr(undefined);
    onAdd(v);
    setInput("");
  }

  const copy = (a: string) => {
    navigator.clipboard?.writeText(a);
    setCopied(a);
    setTimeout(() => setCopied(undefined), 1200);
  };

  const filterCount = (f: Filter) =>
    f === "all"
      ? board.total
      : f === "unreadable"
        ? board.unreadable
        : f === "live"
          ? board.live
          : f === "expired"
            ? board.expired
            : board.none;

  return (
    <section className="board" aria-labelledby="board-title" id="board">
      <div className="board-head">
        <h2 id="board-title">The board</h2>
        <p className="board-sub">
          {board.total} relayers watched · refreshes every 15 s · sorted with the ones that need attention first
        </p>
      </div>

      {board.unreadable > 0 && (
        <p className="note warn">
          {board.unreadable} could not be read from the REST API; they are not counted in the headline.
        </p>
      )}

      <div className="toolbar">
        <input
          className="in"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search address…"
          aria-label="Search address"
        />
        <div className="chips" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${filter === f.id ? "chip-on" : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span className="chip-n">{filterCount(f.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card scroll">
        <table>
          <thead>
            <tr>
              <th>Account</th>
              <th>Status</th>
              <th>Blocks left</th>
              <th>Txs left</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {shown.map(({ evm, data, status }) => {
                const w = data?.window;
                const meta = STATUS_META[status];
                return (
                  <motion.tr
                    key={evm}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <td title={data?.qor}>
                      <span className="mono">
                        {evm.slice(0, 8)}…{evm.slice(-6)}
                      </span>{" "}
                      <button type="button" className="btn ghost" onClick={() => copy(evm)}>
                        {copied === evm ? "copied" : "copy"}
                      </button>
                      {connected?.toLowerCase() === evm.toLowerCase() && (
                        <span className="you">you</span>
                      )}
                    </td>
                    <td>
                      <span className={`pill ${meta.cls}`}>
                        {status === "live" && <i className="dot dot-live" />}
                        {meta.label}
                      </span>
                    </td>
                    <td className="mono">{w?.found ? w.remainingBlocks.toString() : "—"}</td>
                    <td className="mono">{w?.found ? w.remainingTxs.toString() : "—"}</td>
                    <td className="mono">
                      {data?.uqor !== undefined ? fmtQor(data.uqor) : data?.balanceError ? "unreadable" : "…"}
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
        {shown.length === 0 && <p className="empty">No relayers match this filter.</p>}
      </div>

      <div className="toolbar add-row">
        <input
          className="in"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addAddress()}
          placeholder="0x… address to watch"
          aria-label="Address to add to the board"
        />
        <button type="button" className="btn primary" onClick={addAddress}>
          Add to board
        </button>
      </div>
      {err && <p className="err">{err}</p>}
    </section>
  );
}
// Board data hook lives in useBoard.ts; App imports it directly.
