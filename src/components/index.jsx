/**
 * @file components/index.jsx
 * @description Shared, reusable UI components used across views.
 */

import { STATUS_STYLES } from "../constants";

// ─── StatusBadge ───────────────────────────────────────────────────────────

/**
 * Renders a colour-coded pill badge for patient status or user role.
 * @param {{ label: string }} props
 */
export function StatusBadge({ label }) {
  const style = STATUS_STYLES[label] ?? { bg: "#f5f5f5", color: "#333" };
  return (
    <span
      style={{
        background: style.bg,
        color: style.color,
        padding: "2px 10px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: 0.3,
      }}
    >
      {label}
    </span>
  );
}

// ─── Sparkline ─────────────────────────────────────────────────────────────

/**
 * Lightweight SVG line chart with an area fill gradient.
 * Built without an external charting library to keep the bundle lean.
 *
 * @param {{ data: number[], months: string[] }} props
 */
export function Sparkline({ data, months }) {
  const W = 520, H = 120;
  const pad = { t: 10, b: 30, l: 10, r: 10 };
  const iW = W - pad.l - pad.r;
  const iH = H - pad.t - pad.b;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1; // guard against flat data

  const pts = data.map((v, i) => [
    pad.l + (i / (data.length - 1)) * iW,
    pad.t + iH - ((v - min) / range) * iH,
  ]);

  const linePath = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1][0]},${H - pad.b} L${pts[0][0]},${H - pad.b} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: H }} aria-label="Patient admissions chart">
      <defs>
        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#1a1a2e" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1a1a2e" stopOpacity="0"    />
        </linearGradient>
      </defs>

      {/* Area fill */}
      <path d={areaPath} fill="url(#areaGradient)" />

      {/* Line */}
      <path
        d={linePath}
        fill="none"
        stroke="#1a1a2e"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Data points + month labels */}
      {pts.map(([x, y], i) => (
        <g key={months[i]}>
          <circle cx={x} cy={y} r={3} fill="#1a1a2e" />
          <text
            x={x} y={H - 8}
            textAnchor="middle"
            fontSize={9}
            fill="#aaa"
            fontFamily="'DM Sans', sans-serif"
          >
            {months[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─── PageHeader ────────────────────────────────────────────────────────────

/**
 * Consistent section header used at the top of every view.
 * @param {{ eyebrow: string, title: string }} props
 */
export function PageHeader({ eyebrow, title }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
        {eyebrow}
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>
        {title}
      </div>
    </div>
  );
}

// ─── Card ──────────────────────────────────────────────────────────────────

/**
 * Generic white card container with consistent border and shadow.
 * @param {{ children: React.ReactNode, style?: object }} props
 */
export function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #eee",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── TableHeader ───────────────────────────────────────────────────────────

/**
 * Standardised <thead> row for data tables.
 * @param {{ columns: string[] }} props
 */
export function TableHeader({ columns }) {
  return (
    <thead>
      <tr style={{ background: "#fafafa" }}>
        {columns.map((col) => (
          <th
            key={col}
            style={{
              padding: "10px 20px",
              textAlign: "left",
              fontSize: 11,
              color: "#aaa",
              fontWeight: 600,
              letterSpacing: 0.5,
              textTransform: "uppercase",
            }}
          >
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
}
