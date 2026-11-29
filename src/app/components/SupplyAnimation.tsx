"use client";

import { motion } from "framer-motion";
import { Box, Globe2, ShieldCheck, Thermometer } from "lucide-react";

const steps = [
  { label: "Source", icon: Box, x: 13, y: 63 },
  { label: "Protect", icon: ShieldCheck, x: 38, y: 32 },
  { label: "Monitor", icon: Thermometer, x: 63, y: 63 },
  { label: "Deliver", icon: Globe2, x: 87, y: 32 },
];

export default function SupplyAnimation() {
  return (
    <div className="relative min-h-[340px] overflow-hidden rounded-[28px] border border-[#E95A25]/20 bg-[#28151B] p-8 text-white shadow-xl" aria-label="Illustration of clinical supply moving from sourcing to global delivery">
      <div className="absolute inset-0 opacity-20 supply-grid" />
      <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#FAD1C3]">
        <span>Clinical supply network</span><span>Seveillar</span>
      </div>
      <svg className="absolute inset-x-[8%] top-[22%] h-[55%] w-[84%] overflow-visible" viewBox="0 0 840 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M42 142 C155 142 150 42 280 42 S415 142 525 142 S660 42 798 42" fill="none" stroke="#775550" strokeWidth="2" strokeDasharray="5 8" />
        <motion.path d="M42 142 C155 142 150 42 280 42 S415 142 525 142 S660 42 798 42" fill="none" stroke="#E95A25" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.8, ease: "easeInOut" }} />
      </svg>
      {steps.map(({ label, icon: Icon, x, y }, index) => (
        <motion.div key={label} className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3" style={{ left: `${x}%`, top: `${y}%` }} initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.45 + index * 0.4, duration: 0.5 }}>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E95A25] bg-[#4C292F] shadow-[0_0_0_7px_#28151B]"><Icon size={20} strokeWidth={1.6} /></span>
          <span className="text-xs font-semibold tracking-wide text-[#FAD1C3]">{label}</span>
        </motion.div>
      ))}
      <div className="absolute bottom-6 left-8 right-8 h-px bg-white/10" />
    </div>
  );
}
