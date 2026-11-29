"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import MoleculeField from "./MoleculeField";
import FloatingIcons from "./FloatingIcons";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  crumb: string;
  /** Optional right-hand column (stats, badges, illustration) */
  aside?: ReactNode;
  /** Extra content under the subtitle (stats row, buttons) */
  children?: ReactNode;
  /** Background colour of the section below, so the bottom curve blends in */
  curveColor?: string;
}

/**
 * Photo-free hero shared by inner pages: maroon field, drifting molecule network,
 * floating science icons and a staggered headline reveal.
 */
export default function PageHero({ eyebrow, title, subtitle, crumb, aside, children, curveColor = "#ffffff" }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-[#28151B] pb-28 pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(233,90,37,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(76,41,47,0.9),transparent_60%)]" />
      <div className="sv-grid-pulse absolute inset-0 supply-grid opacity-[0.12]" />
      <MoleculeField tone="dark" />
      <FloatingIcons tone="dark" />
      <div className="sv-orb absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-white/10" />
      <div className="sv-orb-rev absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-dashed border-[#E95A25]/25" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-16 lg:px-20">
        <div className={`grid items-center gap-14 ${aside ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
          <div className="max-w-4xl">
            <motion.nav
              aria-label="Breadcrumb"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/50"
            >
              <Link href="/" className="transition-colors hover:text-[#E95A25]">
                Home
              </Link>
              <span className="h-px w-6 bg-white/30" />
              <span className="text-[#FAD1C3]">{crumb}</span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E95A25] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E95A25]" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/85">{eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-white md:text-6xl lg:text-[4.4rem]"
            >
              {title}
            </motion.h1>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
                className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
              >
                {subtitle}
              </motion.p>
            )}

            {children && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
                {children}
              </motion.div>
            )}
          </div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-16 left-1/2 z-10 hidden -translate-x-1/2 md:block" aria-hidden="true">
        <div className="flex h-11 w-7 justify-center rounded-full border border-white/25 pt-2">
          <span className="sv-scroll-dot h-2 w-1 rounded-full bg-[#E95A25]" />
        </div>
      </div>

      {/* soft curve into the next section */}
      <svg className="absolute -bottom-px left-0 z-10 h-[70px] w-full" style={{ color: curveColor }} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 70V40C240 8 480 0 720 12s480 40 720 20v38H0Z" />
      </svg>
    </section>
  );
}
