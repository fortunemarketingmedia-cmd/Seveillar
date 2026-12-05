"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { ArrowRight, Building2, Globe2, Handshake, MessagesSquare } from "lucide-react";
import Counter from "./Counter";

/* ---------- bespoke milestone marks (drawn, not stock glyphs) ---------- */

function GmpSeal() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M24 4l3.6 2.6 4.4-.3 1.8 4 4 1.8-.3 4.4L44 20l-2.6 3.6.3 4.4-4 1.8-1.8 4-4.4-.3L24 36l-3.6-2.6-4.4.3-1.8-4-4-1.8.3-4.4L8 20l2.6-3.6-.3-4.4 4-1.8 1.8-4 4.4.3z" />
      <path d="M17 34l-3 10 5-2.5 3 4 2-7M31 34l3 10-5-2.5-3 4-2-7" />
      <text x="24" y="23.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor" stroke="none" fontFamily="Arial, sans-serif">GMP</text>
    </svg>
  );
}

function SapScreen() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="5" y="8" width="38" height="25" rx="3" />
      <path d="M18 40h12M24 33v7" />
      <text x="24" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" stroke="none" fontFamily="Arial, sans-serif">SAP</text>
    </svg>
  );
}

function EuQpMark() {
  return (
    <span className="flex h-10 w-10 flex-col items-center justify-center rounded-full border-2 border-current text-[8px] font-black leading-none">
      <span className="tracking-tight">EU</span>
      <span className="mt-0.5 text-[7px] tracking-[0.18em]">QP</span>
    </span>
  );
}

function GlobeCount({ n }: { n: string }) {
  return (
    <span className="flex flex-col items-center leading-none">
      <Globe2 size={24} strokeWidth={1.5} />
      <span className="mt-0.5 text-[11px] font-bold">{n}</span>
    </span>
  );
}

function Laurel({ side }: { side: "l" | "r" }) {
  return (
    <svg viewBox="0 0 30 80" className={`h-24 w-9 text-[#E95A25] ${side === "r" ? "-scale-x-100" : ""}`} fill="currentColor" aria-hidden="true">
      <path d="M24 78C10 66 4 48 8 28 10 18 15 9 22 2" fill="none" stroke="currentColor" strokeWidth="2" />
      {[10, 20, 30, 40, 50, 60].map((y, i) => (
        <g key={y}>
          <ellipse cx={i < 3 ? 11 + i : 9 + (i - 3) * 1.6} cy={y} rx="3.2" ry="7" transform={`rotate(-35 ${i < 3 ? 11 + i : 9 + (i - 3) * 1.6} ${y})`} />
          <ellipse cx={i < 3 ? 20 - i * 0.5 : 17 + i * 0.4} cy={y + 4} rx="2.6" ry="6" transform={`rotate(40 ${i < 3 ? 20 - i * 0.5 : 17 + i * 0.4} ${y + 4})`} opacity="0.75" />
        </g>
      ))}
    </svg>
  );
}

/* ---------------------------------- data ---------------------------------- */

type Milestone = { year: string; title: string; text: ReactNode; mark: ReactNode };

const milestones: Milestone[] = [
  {
    year: "2015",
    title: "Company Incorporated",
    text: "Seveillar Clinical Supplies Services Pvt. Ltd. is incorporated with a vision to deliver world-class clinical trial supply services.",
    mark: <Building2 size={30} strokeWidth={1.5} />,
  },
  {
    year: "2017",
    title: "GMP Certification Achieved",
    text: "Received GMP Certificate, establishing a strong quality foundation and reinforcing our commitment to compliance and excellence.",
    mark: <GmpSeal />,
  },
  {
    year: "2019",
    title: "50+ Global Clinical Studies",
    text: "Successfully supported 50+ global clinical studies, marking our growing presence in the clinical research industry.",
    mark: <GlobeCount n="50+" />,
  },
  {
    year: "2021",
    title: "200+ Global Clinical Studies",
    text: "Expanded our global footprint by successfully completing 200+ clinical studies across multiple therapeutic areas and countries.",
    mark: <GlobeCount n="200+" />,
  },
  {
    year: "2023",
    title: "EU QP Certified",
    text: "Achieved Qualified Person (QP) Certification, enabling the release of Investigational Medicinal Products (IMPs) for clinical trials in the European Union.",
    mark: <EuQpMark />,
  },
  {
    year: "2024",
    title: "SAP Implemented for Inventory Management",
    text: "SAP is implemented for Inventory Management, enhancing accuracy, efficiency and real-time visibility across operations.",
    mark: <SapScreen />,
  },
];

/* ------------------------------- component -------------------------------- */

export default function JourneyTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section className="relative overflow-hidden bg-[#FFF8F5] px-6 py-24 md:px-14 md:py-32" aria-labelledby="journey-title">
      <div className="absolute -left-40 top-20 h-[460px] w-[460px] rounded-full bg-[#E95A25]/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-40 h-[460px] w-[460px] rounded-full bg-[#28151B]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* ---------- intro ---------- */}
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }}>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#E95A25]">The Seveillar Journey</p>
            <h2 id="journey-title" className="mt-5 text-5xl font-bold uppercase leading-[0.95] tracking-tight text-[#28151B] md:text-6xl lg:text-7xl">
              A Decade of Trust.
              <span className="mt-2 block text-[#E95A25]">A Global Impact.</span>
            </h2>
            <div className="mt-7 flex items-center gap-0">
              <motion.span className="h-[3px] bg-[#E95A25]" initial={{ width: 0 }} whileInView={{ width: 96 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} />
              <motion.span className="h-[3px] bg-[#28151B]" initial={{ width: 0 }} whileInView={{ width: 36 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1 }} />
            </div>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#5A3A3E]">
              From our inception to global recognition, every milestone reflects our commitment to quality, compliance and patient safety.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 40 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[48px] rounded-tr-[140px] border-2 border-[#E95A25]" />
            <div
              className="relative isolate h-[320px] overflow-hidden rounded-[40px] rounded-tr-[130px] shadow-[0_30px_80px_rgba(40,21,27,0.18)] md:h-[400px]"
              style={{
                /* keeps the rounded corners clipped while the photo zooms (prevents sharp-corner flicker) */
                clipPath: "inset(0 round 40px 130px 40px 40px)",
                WebkitMaskImage: "-webkit-radial-gradient(white, black)",
                transform: "translateZ(0)",
              }}
            >
              <Image src="/images/facility-exterior.webp" alt="Seveillar Clinical Supplies Services facility, Ranjangaon MIDC, Pune" fill sizes="(max-width: 1024px) 100vw, 50vw" className="sv-drift object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#28151B]/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-3 backdrop-blur">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E95A25]">Since</p>
                <p className="text-2xl font-bold text-[#28151B]">2015</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ---------- milestones ---------- */}
        <div className="mt-24 flex items-center justify-center gap-4">
          <span className="hidden h-px w-24 bg-[#E95A25] sm:block" />
          <span className="h-2.5 w-2.5 rounded-full border-2 border-[#E95A25]" />
          <span className="rounded-full bg-[#E95A25] px-7 py-2.5 text-lg font-bold uppercase tracking-wide text-white shadow-[0_12px_30px_rgba(233,90,37,0.35)]">Our Milestones</span>
          <span className="h-2.5 w-2.5 rounded-full border-2 border-[#E95A25]" />
          <span className="hidden h-px w-24 bg-[#E95A25] sm:block" />
        </div>

        <div ref={trackRef} className="relative mt-14">
          {/* track */}
          <div className="absolute bottom-0 left-5 top-0 w-[3px] rounded-full bg-[#28151B]/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div style={{ scaleY: progress }} className="absolute bottom-0 left-5 top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#E95A25] to-[#28151B] md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-4">
            {milestones.map((m, i) => {
              const left = i % 2 === 0;
              return (
                <div key={m.year} className="relative grid md:grid-cols-2 md:gap-16">
                  {/* node */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16 }}
                    className="absolute left-5 top-10 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#E95A25] bg-white md:left-1/2"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E95A25]" />
                    <span className="absolute inset-0 animate-ping rounded-full border border-[#E95A25]/50 [animation-duration:2.5s]" />
                  </motion.span>

                  <motion.article
                    initial={{ opacity: 0, x: left ? -60 : 60, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative ml-12 md:ml-0 ${left ? "md:col-start-1" : "md:col-start-2 md:mt-16"}`}
                  >
                    <span className="absolute -top-4 left-6 z-10 rounded-t-xl rounded-br-xl bg-[#E95A25] px-4 py-1.5 text-xl font-bold text-white shadow-[0_8px_20px_rgba(233,90,37,0.35)]">
                      {m.year}
                    </span>
                    <div className="relative flex flex-col items-start gap-5 overflow-hidden rounded-2xl sm:flex-row sm:items-center border border-[#28151B]/15 bg-white p-6 pt-8 shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#E95A25]/40 group-hover:shadow-[0_24px_60px_rgba(233,90,37,0.14)] md:p-7 md:pt-9">
                      <span className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-[#E95A25] transition-transform duration-500 group-hover:scale-y-100" />
                      <span className="flex h-[72px] w-[72px] flex-shrink-0 items-center justify-center rounded-full border-2 border-[#E95A25] text-[#28151B] transition-colors duration-500 group-hover:bg-[#E95A25] group-hover:text-white">
                        {m.mark}
                      </span>
                      <div className="sm:border-l sm:border-dashed sm:border-[#28151B]/20 sm:pl-5">
                        <h3 className="text-lg font-bold uppercase leading-tight tracking-wide text-[#28151B] md:text-xl">{m.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#5A3A3E]">{m.text}</p>
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}

            {/* 2025 – headline milestone */}
            <div className="relative pt-10">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
                className="absolute left-5 top-0 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#E95A25] bg-white md:left-1/2"
              >
                <span className="h-3 w-3 rounded-full bg-[#E95A25]" />
              </motion.span>
              <motion.article
                initial={{ opacity: 0, y: 60, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative ml-12 md:ml-0"
              >
                <span className="absolute -top-4 left-6 z-10 rounded-t-xl rounded-br-xl bg-[#E95A25] px-4 py-1.5 text-xl font-bold text-white shadow-[0_8px_20px_rgba(233,90,37,0.35)]">
                  2025
                </span>
                <div className="relative grid items-center gap-8 overflow-hidden rounded-3xl border border-[#28151B]/15 bg-white p-7 pt-10 shadow-[0_30px_80px_rgba(40,21,27,0.08)] md:grid-cols-[auto_1fr_auto] md:p-10">
                  <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#E95A25]/10 blur-3xl" />
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E95A25] text-[#28151B]">
                    <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M6 42h36M10 42V18h14v24M24 42V10h12v32" />
                      <path d="M14 23h2M18 23h2M14 29h2M18 29h2M14 35h2M18 35h2M28 15h4M28 21h4M28 27h4M28 33h4" />
                      <path d="M40 4v10M37 7l3-3 3 3" stroke="#E95A25" />
                    </svg>
                  </span>
                  <div className="relative">
                    <h3 className="text-xl font-bold uppercase leading-tight tracking-wide text-[#28151B] md:text-2xl">Expansion of Facility &amp; 500+ Global Studies</h3>
                    <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#5A3A3E]">
                      <li className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E95A25]" />
                        Expansion of facility on first floor of existing facility is completed to support our growing operations.
                      </li>
                      <li className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#E95A25]" />
                        Proudly crossed the milestone of 500+ global clinical studies, reflecting the confidence and trust of our global partners.
                      </li>
                    </ul>
                  </div>
                  <div className="relative flex items-center justify-center">
                    <Laurel side="l" />
                    <div className="flex flex-col items-center px-1 text-center">
                      <Counter value="500+" className="text-5xl font-extrabold tracking-tight text-[#28151B]" />
                      <span className="text-sm font-bold uppercase tracking-wide text-[#28151B]">Global Studies</span>
                      <span className="mt-2 rounded-md bg-[#28151B] px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-white">Completed</span>
                    </div>
                    <Laurel side="r" />
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </div>

        {/* ---------- closing band ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mt-20 grid overflow-hidden rounded-3xl border border-[#28151B]/10 bg-white shadow-[0_30px_80px_rgba(40,21,27,0.08)] md:grid-cols-2"
        >
          <div className="sv-shine relative flex items-center gap-5 overflow-hidden bg-[#E95A25] p-8 text-white md:p-10">
            <Handshake size={52} strokeWidth={1.3} className="flex-shrink-0" />
            <p className="text-xl font-bold uppercase leading-snug md:text-2xl">
              A Journey Built on Trust.
              <br />A Future Driven by Purpose.
            </p>
          </div>
          <Link href="/contact" className="group flex items-center gap-5 p-8 md:p-10">
            <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#E95A25] text-[#E95A25] transition-colors group-hover:bg-[#E95A25] group-hover:text-white">
              <MessagesSquare size={28} strokeWidth={1.5} />
            </span>
            <span>
              <span className="block text-xl font-bold text-[#28151B]">Let&apos;s start a conversation</span>
              <span className="block text-[#5A3A3E]">to simplify your IMP supply chain</span>
              <span className="mt-1 inline-flex items-center gap-2 font-bold text-[#E95A25]">
                Contact us today
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
