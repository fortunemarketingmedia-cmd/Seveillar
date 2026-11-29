"use client";

import { useEffect, useState } from "react";
import { Archive, CalendarRange, Globe2, PackageCheck, RotateCcw, Shuffle } from "lucide-react";
import Counter from "./Counter";

const steps = [
  { icon: CalendarRange, label: "Plan & forecast" },
  { icon: PackageCheck, label: "Label & pack" },
  { icon: Archive, label: "Store & reconcile" },
  { icon: Globe2, label: "Distribute" },
  { icon: RotateCcw, label: "Returns & destruction" },
  { icon: Shuffle, label: "IRT randomisation" },
];

/**
 * Vertical clinical-supply lifecycle where a highlight travels step to step,
 * topped with a clean "600+ global studies" stat.
 */
export default function LifecycleRail() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-[36px] bg-[#28151B] p-8 text-white shadow-[0_40px_90px_rgba(40,21,27,0.3)] md:p-10">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#E95A25]/25 blur-[90px]" />
      <div className="absolute inset-0 supply-grid opacity-10" />

      <div className="relative flex items-end justify-between gap-6 border-b border-white/10 pb-7">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E95A25]">Global studies supported</p>
          <p className="mt-2 text-6xl font-bold leading-none tracking-tight md:text-7xl">
            <Counter value="600+" />
          </p>
        </div>
        <p className="max-w-[160px] text-right text-sm leading-relaxed text-white/60">One partner across the full supply lifecycle</p>
      </div>

      <ol className="relative mt-7 space-y-2">
        <span className="absolute bottom-5 left-[23px] top-5 w-px bg-white/10" aria-hidden="true" />
        {steps.map(({ icon: Icon, label }, i) => {
          const on = i === active;
          return (
            <li key={label} className={`relative flex items-center gap-4 rounded-2xl px-1 py-2 transition-colors duration-500 ${on ? "bg-white/[0.06]" : ""}`}>
              <span
                className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ${
                  on ? "border-[#E95A25] bg-[#E95A25] text-white" : "border-white/15 bg-[#28151B] text-white/60"
                }`}
              >
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <span className={`text-[15px] font-medium transition-colors duration-500 ${on ? "text-white" : "text-white/55"}`}>{label}</span>
              <span className={`ml-auto pr-3 font-mono text-xs transition-colors duration-500 ${on ? "text-[#E95A25]" : "text-white/25"}`}>0{i + 1}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
