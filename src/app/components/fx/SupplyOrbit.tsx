"use client";

import { motion } from "framer-motion";
import { ClipboardList, MonitorCog, PackageCheck, PackageSearch, Pill, Warehouse } from "lucide-react";

const nodes = [
  { icon: ClipboardList, label: "Consultancy" },
  { icon: Pill, label: "Manufacturing" },
  { icon: PackageSearch, label: "Sourcing" },
  { icon: PackageCheck, label: "Blinding & Labelling" },
  { icon: Warehouse, label: "Storage & Logistics" },
  { icon: MonitorCog, label: "IRT Services" },
];

/**
 * Seveillar at the centre of an orbiting ring of its six service lines,
 * with supply "packets" travelling round the orbit.
 */
export default function SupplyOrbit() {
  const R = 41; // % radius of the node ring
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      role="img"
      aria-label="Seveillar at the centre of its six clinical supply services: consultancy, manufacturing, sourcing, blinding and labelling, storage and logistics, and IRT services."
    >
      {/* glow */}
      <div className="absolute inset-[18%] rounded-full bg-[#E95A25]/15 blur-3xl" />

      {/* rings */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="orbitGrad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#E95A25" />
            <stop offset="1" stopColor="#FAD1C3" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={R} fill="none" stroke="#FAD1C3" strokeWidth="0.35" />
        <circle cx="50" cy="50" r={R} fill="none" stroke="url(#orbitGrad)" strokeWidth="0.6" strokeDasharray="2 4" className="sv-dash" />
        <circle cx="50" cy="50" r="27" fill="none" stroke="#E95A25" strokeOpacity="0.25" strokeWidth="0.3" strokeDasharray="0.6 1.6" />
        <circle cx="50" cy="50" r="49" fill="none" stroke="#28151B" strokeOpacity="0.06" strokeWidth="0.3" />
        {/* spokes */}
        {nodes.map((_, i) => {
          const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <motion.line
              key={i}
              x1="50"
              y1="50"
              x2={50 + Math.cos(a) * R}
              y2={50 + Math.sin(a) * R}
              stroke="#E95A25"
              strokeOpacity="0.22"
              strokeWidth="0.3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.12 }}
            />
          );
        })}
      </svg>

      {/* travelling packets */}
      <div className="sv-rotate absolute inset-0" aria-hidden="true">
        {[0, 120, 240].map((deg) => (
          <div key={deg} className="absolute inset-0" style={{ transform: `rotate(${deg + 30}deg)` }}>
            <span
              className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E95A25] shadow-[0_0_14px_4px_rgba(233,90,37,0.45)]"
              style={{ left: "50%", top: `${50 - R}%` }}
            />
          </div>
        ))}
      </div>

      {/* centre hub */}
      <div className="absolute left-1/2 top-1/2 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#E95A25]/10 [animation-duration:3s]" />
        <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#28151B] to-[#4C292F] text-center shadow-[0_25px_60px_rgba(40,21,27,0.35)] ring-8 ring-white">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E95A25]">End-to-End</span>
          <span className="mt-1 text-xl font-bold text-white md:text-2xl">Seveillar</span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#FAD1C3]/80">Since 2015</span>
        </div>
      </div>

      {/* service nodes */}
      {nodes.map(({ icon: Icon, label }, i) => {
        const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(a) * R;
        const y = 50 + Math.sin(a) * R;
        return (
          <motion.div
            key={label}
            className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.12, type: "spring", stiffness: 180, damping: 16 }}
          >
            <span className="group flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FAD1C3] bg-white text-[#E95A25] shadow-[0_12px_30px_rgba(233,90,37,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E95A25] hover:text-white md:h-16 md:w-16">
              <Icon size={24} strokeWidth={1.6} />
            </span>
            <span className="whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#28151B] shadow-sm backdrop-blur">
              {label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
