"use client";

import { motion } from "framer-motion";

const destinations = [
  { label: "North America", x: 62, y: 118, d: 0 },
  { label: "Europe", x: 178, y: 92, d: 0.4 },
  { label: "Africa", x: 190, y: 222, d: 0.8 },
  { label: "Asia Pacific", x: 338, y: 236, d: 1.2 },
];
const hub = { x: 262, y: 160 }; // Pune, India (stylised position)

/**
 * Stylised globe: rotating graticule, Seveillar's Pune hub and animated supply lanes
 * to the regions it serves. Pure SVG, so it stays crisp and light.
 */
export default function GlobeNetwork({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const line = tone === "dark" ? "rgba(250,209,195,0.18)" : "rgba(76,41,47,0.14)";
  const label = tone === "dark" ? "#FAD1C3" : "#28151B";
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px]" role="img" aria-label="Globe showing supply lanes from Seveillar in Pune, India to North America, Europe, Africa and Asia Pacific.">
      <svg viewBox="0 0 400 320" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="globeFill" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#E95A25" stopOpacity="0.18" />
            <stop offset="1" stopColor="#E95A25" stopOpacity="0" />
          </radialGradient>
          <clipPath id="globeClip">
            <circle cx="200" cy="160" r="140" />
          </clipPath>
        </defs>

        <circle cx="200" cy="160" r="140" fill="url(#globeFill)" stroke={line} strokeWidth="1.2" />
        <g clipPath="url(#globeClip)" stroke={line} fill="none" strokeWidth="0.8">
          {[-100, -60, -20, 20, 60, 100].map((dy) => (
            <ellipse key={dy} cx="200" cy={160 + dy} rx={Math.sqrt(140 * 140 - dy * dy)} ry={Math.max(4, 18 - Math.abs(dy) / 8)} />
          ))}
          {/* drifting meridians */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.ellipse
              key={i}
              cx="200"
              cy="160"
              ry="140"
              animate={{ rx: [140, 0, 140] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: -i * 3 }}
            />
          ))}
        </g>

        {/* lanes */}
        {destinations.map((p) => {
          const mx = (hub.x + p.x) / 2;
          const my = Math.min(hub.y, p.y) - 70;
          const d = `M${hub.x},${hub.y} Q${mx},${my} ${p.x},${p.y}`;
          return (
            <g key={p.label}>
              <motion.path
                d={d}
                fill="none"
                stroke="#E95A25"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: p.d, ease: "easeInOut" }}
              />
              <path d={d} fill="none" stroke="#FAD1C3" strokeWidth="2.2" strokeDasharray="3 22" strokeLinecap="round" className="sv-dash" opacity="0.9" />
              <circle cx={p.x} cy={p.y} r="4" fill="#E95A25" />
              <circle cx={p.x} cy={p.y} r="4" fill="none" stroke="#E95A25">
                <animate attributeName="r" values="4;14" dur="2.4s" begin={`${p.d}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0" dur="2.4s" begin={`${p.d}s`} repeatCount="indefinite" />
              </circle>
              <text x={p.x} y={p.y + 20} textAnchor="middle" fontSize="10" fontWeight="600" fill={label} style={{ letterSpacing: "0.08em" }}>
                {p.label.toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* hub */}
        <circle cx={hub.x} cy={hub.y} r="22" fill="#E95A25" opacity="0.12">
          <animate attributeName="r" values="12;26;12" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx={hub.x} cy={hub.y} r="7" fill="#E95A25" stroke="#fff" strokeWidth="2" />
        <text x={hub.x + 12} y={hub.y - 12} fontSize="11" fontWeight="700" fill={label}>
          Pune, India
        </text>
      </svg>
    </div>
  );
}
