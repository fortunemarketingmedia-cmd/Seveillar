"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Globe2, PackageCheck, PackageSearch, ShieldCheck, Thermometer } from "lucide-react";
import DnaHelix from "./DnaHelix";
import MoleculeField from "./MoleculeField";

const scenes = [
  { icon: PackageSearch, kicker: "01 · Source", title: "Comparator sourcing", line: "Approved global wholesalers, full traceability." },
  { icon: ShieldCheck, kicker: "02 · Blind", title: "Blinding & labelling", line: "Protocol-specific packs in multilingual labels." },
  { icon: Thermometer, kicker: "03 · Protect", title: "2°C – 8°C to −80°C", line: "Validated storage under continuous monitoring." },
  { icon: PackageCheck, kicker: "04 · Release", title: "QP-certified release", line: "IMPs released for EU clinical trials." },
  { icon: Globe2, kicker: "05 · Deliver", title: "Global distribution", line: "600+ studies supported across continents." },
];

/**
 * A looping, film-like animation for the home "Built for Global Clinical Supply Excellence" section:
 * a rotating DNA helix with scene captions that walk through Seveillar's supply chain.
 */
export default function ClinicalSupplyFilm() {
  const [scene, setScene] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setScene((s) => (s + 1) % scenes.length), 3600);
    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(id);
      clearInterval(tick);
    };
  }, []);

  const current = scenes[scene];
  const Icon = current.icon;
  const tc = `00:${String(Math.floor(seconds / 60) % 60).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div
      className="relative h-[460px] overflow-hidden rounded-[32px] border border-[#E95A25]/20 bg-[#1C0F13] shadow-[0_40px_100px_rgba(40,21,27,0.35)] md:h-[520px]"
      role="img"
      aria-label="Animation of a DNA helix with captions walking through Seveillar's clinical supply chain: sourcing, blinding, cold storage, QP release and global distribution."
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(233,90,37,0.22),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(76,41,47,0.9),transparent_60%)]" />
      <MoleculeField tone="dark" density={9} />

      {/* helix */}
      <div className="absolute inset-y-0 left-[4%] w-[46%] md:left-[6%]">
        <DnaHelix orientation="vertical" pairs={22} speed={1.1} />
      </div>

      {/* scan line */}
      <div className="sv-scan pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#E95A25]/10 to-transparent" />

      {/* top HUD */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FAD1C3]/80">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E95A25]" />
          Seveillar · Clinical Supply
        </span>
        <span className="font-mono tracking-[0.15em] text-white/50">{tc}</span>
      </div>

      {/* scene caption */}
      <div className="absolute right-5 top-1/2 z-10 w-[56%] -translate-y-1/2 md:right-8 md:w-[50%]">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md md:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E95A25] text-white shadow-[0_10px_30px_rgba(233,90,37,0.45)]">
                <Icon size={20} strokeWidth={1.7} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E95A25]">{current.kicker}</span>
            </div>
            <h3 className="mt-4 text-xl font-bold leading-tight text-white md:text-2xl">{current.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{current.line}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* chapter progress */}
      <div className="absolute inset-x-6 bottom-6 z-10 flex gap-2">
        {scenes.map((s, i) => (
          <div key={s.kicker} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            {i === scene && (
              <motion.div
                key={`bar-${scene}`}
                className="h-full bg-[#E95A25]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.6, ease: "linear" }}
              />
            )}
            {i < scene && <div className="h-full w-full bg-[#E95A25]/60" />}
          </div>
        ))}
      </div>
    </div>
  );
}
