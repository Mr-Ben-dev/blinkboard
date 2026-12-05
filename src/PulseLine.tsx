import { motion } from "framer-motion";

/**
 * The chain's heartbeat: an ECG trace that re-draws on every new block.
 * The trace itself is a fixed motif; the beat rate and the block number are
 * live (latest block from wagmi, passed in as `block`).
 */
export function PulseLine({ block }: { block?: bigint }) {
  return (
    <div className="pulse-strip" aria-label={`Chain heartbeat, latest block ${block?.toString() ?? "…"}`}>
      <svg className="pulse-svg" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          key={block?.toString() ?? "none"}
          d="M0 24 H120 L140 24 L152 10 L166 38 L178 24 H300 L320 24 L332 12 L344 36 L356 24 H600"
          fill="none"
          stroke="#2bff88"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>
      <span className="pulse-label">
        <i className="dot dot-live pulse-dot" />
        chain heartbeat · latest block{" "}
        <span className="mono pulse-block">{block?.toString() ?? "…"}</span>
      </span>
    </div>
  );
}
