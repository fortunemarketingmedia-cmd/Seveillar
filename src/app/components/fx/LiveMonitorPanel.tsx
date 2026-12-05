"use client";

import { useEffect, useState } from "react";

const zones = [
  { name: "Controlled Room", range: "15°C – 25°C", base: 21.2, spread: 0.3 },
  { name: "Cold Room", range: "2°C – 8°C", base: 5.1, spread: 0.2 },
  { name: "Deep Freezer", range: "−15°C – −25°C", base: -20.4, spread: 0.3 },
  { name: "ULT Freezer", range: "−80°C", base: -79.6, spread: 0.4 },
];

/** Glass "control room" panel with gently fluctuating, in-range temperature readouts. */
export default function LiveMonitorPanel() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl" aria-label="Illustrative temperature monitoring panel">
      <div className="sv-scan pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">Environmental Monitoring</p>
        <span className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {zones.map((z, i) => {
          const wobble = Math.sin(tick * 1.3 + i * 2) * z.spread;
          const value = (z.base + wobble).toFixed(1);
          return (
            <div key={z.name} className="rounded-2xl border border-white/10 bg-[#1C0F13]/60 p-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">{z.name}</p>
              <p className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
                {value}
                <span className="ml-0.5 text-sm text-[#E95A25]">°C</span>
              </p>
              <p className="mt-1 text-[11px] text-[#FAD1C3]/70">{z.range}</p>
            </div>
          );
        })}
      </div>
      <svg viewBox="0 0 300 40" className="mt-5 h-10 w-full" aria-hidden="true">
        <path
          className="sv-ecg"
          d="M0 22 H60 L70 22 L78 8 L86 34 L94 14 L100 22 H160 L170 22 L178 6 L186 36 L194 16 L200 22 H300"
          fill="none"
          stroke="#E95A25"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <p className="mt-1 text-[11px] text-white/40">Illustrative readouts · alarms notify on deviation</p>
    </div>
  );
}
