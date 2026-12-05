import { hash01, STATUS_META } from "./boardData";
import type { BoardRow } from "./useBoard";

const CX = 160;
const CY = 160;
const R = 148;

/**
 * The board's radar scope. Every watched relayer is a blip placed by a
 * deterministic hash of its address; its colour is its live status, so the
 * scope literally blinks relayers alive and dead as the REST reads land.
 */
export function Radar({ rows }: { rows: BoardRow[] }) {
  return (
    <div className="radar-wrap" role="img" aria-label={`Radar scope showing ${rows.length} watched relayers`}>
      <svg className="radar" viewBox="0 0 320 320" aria-hidden="true">
        <defs>
          <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#37e6ff" stopOpacity="0" />
            <stop offset="100%" stopColor="#37e6ff" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="scopeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#37e6ff" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#37e6ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={CX} cy={CY} r={R} fill="url(#scopeGlow)" />
        {[R, 108, 68, 30].map((r) => (
          <circle key={r} cx={CX} cy={CY} r={r} className="radar-ring" />
        ))}
        <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} className="radar-ring" />
        <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} className="radar-ring" />
        <circle cx={CX} cy={CY} r="3" fill="#37e6ff" />

        {/* Rotating sweep wedge */}
        <g className="radar-sweep">
          <path d={`M ${CX} ${CY} L ${CX + R} ${CY} A ${R} ${R} 0 0 1 ${CX + R * 0.72} ${CY - R * 0.72} Z`} fill="url(#sweepGrad)" />
          <line x1={CX} y1={CY} x2={CX + R} y2={CY} stroke="#37e6ff" strokeWidth="1.5" opacity="0.8" />
        </g>

        {/* Live blips */}
        {rows.map((row) => {
          const angle = hash01(row.evm, 1) * Math.PI * 2;
          const dist = 14 + hash01(row.evm, 2) * (R - 22);
          const x = CX + Math.cos(angle) * dist;
          const y = CY + Math.sin(angle) * dist;
          const color = STATUS_META[row.status].blip;
          const isLive = row.status === "live";
          return (
            <g key={row.evm}>
              {isLive && <circle cx={x} cy={y} r="9" fill="none" stroke={color} strokeWidth="1" className="blip-ring" style={{ animationDelay: `${hash01(row.evm, 3) * 2}s` }} />}
              <circle cx={x} cy={y} r={isLive ? 3.5 : 3} fill={color} className={isLive ? "blip-live" : undefined} opacity={row.status === "loading" ? 0.4 : 0.95} />
            </g>
          );
        })}
      </svg>
      <div className="radar-legend">
        <span><i className="dot dot-live" /> live</span>
        <span><i className="dot dot-dead" /> expired</span>
        <span><i className="dot dot-dim" /> no window / unreadable</span>
      </div>
    </div>
  );
}
