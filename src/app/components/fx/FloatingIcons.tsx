"use client";

import { Atom, Dna, FlaskConical, HeartPulse, Microscope, Pill, Syringe, TestTubeDiagonal, Thermometer, type LucideIcon } from "lucide-react";

type Spot = { icon: LucideIcon; top: string; left: string; size: number; delay: number; duration: number };

const spots: Spot[] = [
  { icon: Dna, top: "14%", left: "6%", size: 22, delay: 0, duration: 9 },
  { icon: FlaskConical, top: "72%", left: "9%", size: 18, delay: 1.2, duration: 11 },
  { icon: Pill, top: "24%", left: "88%", size: 18, delay: 0.6, duration: 10 },
  { icon: Atom, top: "64%", left: "84%", size: 24, delay: 2, duration: 12 },
  { icon: Microscope, top: "84%", left: "46%", size: 18, delay: 1.6, duration: 10 },
  { icon: HeartPulse, top: "10%", left: "58%", size: 18, delay: 2.6, duration: 9 },
  { icon: Syringe, top: "44%", left: "94%", size: 16, delay: 3.1, duration: 13 },
  { icon: TestTubeDiagonal, top: "46%", left: "3%", size: 16, delay: 0.4, duration: 12 },
  { icon: Thermometer, top: "88%", left: "72%", size: 16, delay: 2.2, duration: 11 },
];

/** Science glyphs that bob gently in glass discs, scattered around a hero. */
export default function FloatingIcons({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const disc =
    tone === "dark"
      ? "border-white/15 bg-white/[0.06] text-[#FAD1C3]"
      : "border-[#E95A25]/15 bg-white/70 text-[#E95A25] shadow-[0_8px_24px_rgba(233,90,37,0.08)]";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 hidden md:block ${className}`}>
      {spots.map(({ icon: Icon, top, left, size, delay, duration }, i) => (
        <span
          key={i}
          className={`sv-float absolute flex items-center justify-center rounded-full border backdrop-blur-sm ${disc}`}
          style={{
            top,
            left,
            width: size * 2.4,
            height: size * 2.4,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        >
          <Icon size={size} strokeWidth={1.4} />
        </span>
      ))}
    </div>
  );
}
