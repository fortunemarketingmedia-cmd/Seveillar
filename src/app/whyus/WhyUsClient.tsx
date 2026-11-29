"use client";

import { motion, Variants } from "framer-motion";
import { createElement, useState } from "react";
import { ClipboardCheck, Warehouse, Route, Award, TrendingUp, Cpu, Handshake, type LucideIcon } from "lucide-react";
import PageHero from "../components/fx/PageHero";
import Counter from "../components/fx/Counter";
import DnaHelix from "../components/fx/DnaHelix";
import MoleculeField from "../components/fx/MoleculeField";
import LifecycleRail from "../components/fx/LifecycleRail";

/* EU-style ring of stars with a check: reads as "QP certified for Europe" without borrowing any real logo */
function EuQpMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={16 + Math.cos(a) * 12} cy={16 + Math.sin(a) * 12} r="1.5" fill="currentColor" />;
      })}
      <path d="M11 16.5l3.4 3.4L21.5 12.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollProgress from "../components/ScrollProgress";

// ─── Animation Variants ────────────────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.25, 0, 1] },
  },
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.25, 0.25, 0, 1] },
  },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.25, 0.25, 0, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// ─── Data ──────────────────────────────────────────────────────────────────────

const differentiators = [
  {
    title: "QP Certified Facility for Europe",
    description:
      "Seveillar operates a Qualified Person (QP) certified facility, enabling full support for clinical trials across the European region with complete EU GMP compliance.",
    icon: EuQpMark as unknown as LucideIcon,
  },
  {
    title: "USFDA Audited Facility",
    description:
      "Our facility has been audited by USFDA, demonstrating our commitment to the highest quality standards, regulatory compliance, and operational excellence for global clinical trials.",
    icon: ClipboardCheck,
  },
  {
    title: "One of the Largest Facilities",
    description:
      "Seveillar offers one of the largest facilities for Labelling, Packaging, and Storage of IMPs — engineered to handle complex, large-scale clinical trials with precision and efficiency.",
    icon: Warehouse,
  },
  {
    title: "End-to-End Clinical Supply Solutions",
    description:
      "Comprehensive services spanning trial supply planning, IMP labelling & packaging, secondary packaging, storage, global distribution, and returns & reconciliation — all under one roof.",
    icon: Route,
  },
  {
    title: "Quality & Compliance First",
    description:
      "Operations aligned with global regulatory standards including GMP, GDP, and GCP, ensuring quality, traceability, and full supply chain compliance on every study.",
    icon: Award,
  },
  {
    title: "Scalable & Agile Operations",
    description:
      "Our infrastructure and experienced team enable management of small to large-scale trials across multiple regions with the speed and flexibility that modern clinical research demands.",
    icon: TrendingUp,
  },
  {
    title: "Technology-Driven Operations",
    description:
      "We leverage SAP ERP, in-house IRT platforms, and advanced digital monitoring solutions to ensure real-time inventory visibility, traceability, and seamless clinical supply management.",
    icon: Cpu,
  },
  {
    title: "Customer-Centric Approach",
    description:
      "We operate as an extension of your team, offering customized, responsive, and reliable support for every clinical trial — from protocol review through final reconciliation.",
    icon: Handshake,
  },
];

const capabilities = [
  {
    title: "End-to-End Clinical Supply",
    text: "Strategic Partner across the full Clinical Trial Supply Management domain.",
  },
  {
    title: "Walleting & Booklet Labels",
    text: "In-house developed walleting and booklet label printing capabilities.",
  },
  {
    title: "Global Depot Network",
    text: "Network of approved global depots for regional clinical distribution.",
  },
  {
    title: "Innovative Blinding Technologies",
    text: "Developed and tested proprietary blinding technologies for complex studies.",
  },
  {
    title: "SAP Platform",
    text: "Enterprise-grade SAP ERP platform managing end-to-end supply chain.",
  },
  {
    title: "In-House IRT Platform",
    text: "Proprietary IRT platform supporting patient randomization and supply management.",
  },
];

const commitments = [
  "Global Regulatory Compliance",
  "Quality-Driven Operations",
  "Timely Execution",
  "Scalable Solutions",
  "Long-Term Partnerships",
];

// ─── Component ─────────────────────────────────────────────────────────────────

export default function WhyUsClient() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="bg-white overflow-x-clip">

        {/* ============================================================ */}
{/* HERO SECTION */}
{/* ============================================================ */}
<PageHero
  crumb="Why Us"
  eyebrow="Why Seveillar"
  title={<>Your Trusted Partner <span className="block text-[#E95A25]">For Global Clinical</span>Trial Supply Solutions</>}
  subtitle="At Seveillar Clinical Supplies Services Pvt. Ltd., we deliver reliable, compliant, and efficient clinical trial supply solutions designed to support global clinical research."
  aside={
    <div className="hidden flex-col gap-5 lg:flex">
      {[
        { label: "USFDA Audited", sub: "Regulatory Excellence", icon: ClipboardCheck },
        { label: "QP Certified", sub: "EU GMP Compliance", icon: EuQpMark as unknown as LucideIcon },
        { label: "35,000 Sq. Ft", sub: "GMP Facility", icon: Warehouse },
      ].map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.15, duration: 0.7 }}
          className="sv-shine relative flex items-center justify-between overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.07] px-7 py-6 backdrop-blur-md"
        >
          <div>
            <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-white/60">{item.sub}</p>
            <h4 className="text-2xl font-bold text-white">{item.label}</h4>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E95A25] text-white shadow-[0_10px_30px_rgba(233,90,37,0.4)]">
            {createElement(item.icon, { size: 22, strokeWidth: 1.7 })}
          </span>
        </motion.div>
      ))}
    </div>
  }
>
  <div className="mt-10 flex flex-wrap gap-10">
    {[
      ["600+", "Global Studies"],
      ["100+", "Sponsors Served"],
      ["1,200+", "Pallet Capacity"],
    ].map(([n, l]) => (
      <div key={l}>
        <p className="text-3xl font-bold tracking-[-0.04em] text-[#E95A25] md:text-4xl"><Counter value={n} /></p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.15em] text-white">{l}</p>
      </div>
    ))}
  </div>
</PageHero>

        {/* ============================================================ */}
        {/* OUR KEY DIFFERENTIATORS                                        */}
        {/* ============================================================ */}
        <section className="relative py-28 bg-white overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#E95A25]/4 blur-[140px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#28151B]/4 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            {/* Section Header */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="max-w-3xl mb-20"
            >
              <div className="inline-flex items-center gap-3 mb-7">
                <div className="w-12 h-[2px] bg-[#E95A25]" />
                <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                  KEY DIFFERENTIATORS
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-[#28151B] leading-[0.95] tracking-[-0.04em]">
                What Sets Seveillar
                <span className="block text-[#E95A25]">Apart From the Rest</span>
              </h2>
              <p className="mt-7 text-lg text-[#5A3A3E] leading-relaxed font-light max-w-2xl">
                Our combination of USFDA-audited infrastructure, QP certification, proprietary
                technology platforms, and over a century of consolidated CTSM expertise creates
                an unmatched foundation for global clinical trial supply operations.
              </p>
            </motion.div>

            {/* Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
              {differentiators.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`group relative overflow-hidden rounded-[28px] border p-7 transition-all duration-500 cursor-default
                    ${hoveredCard === index
                      ? "bg-[#28151B] border-[#E95A25]/30 shadow-[0_20px_60px_rgba(40,21,27,0.2)] -translate-y-2"
                      : "bg-[#FAF7F2] border-[#FAD1C3]/50 hover:-translate-y-1"
                    }`}
                >
                  <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-[#E95A25]/5 blur-[60px]" />

                  {/* Service-specific icon */}
                  <div className={`relative z-10 mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500
                    ${hoveredCard === index ? "bg-[#E95A25] text-white rotate-[-6deg] scale-110 shadow-[0_12px_30px_rgba(233,90,37,0.45)]" : "bg-white text-[#E95A25] border border-[#FAD1C3] shadow-sm"}`}>
                    {createElement(item.icon, { size: 26, strokeWidth: 1.6 })}
                  </div>

                  <h3 className={`relative z-10 text-xl font-bold leading-tight mb-4 transition-colors duration-500
                    ${hoveredCard === index ? "text-white" : "text-[#28151B]"}`}>
                    {item.title}
                  </h3>
                  <p className={`relative z-10 text-sm leading-relaxed transition-colors duration-500
                    ${hoveredCard === index ? "text-white/65" : "text-[#5A3A3E]"}`}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CAPABILITIES DEEP DIVE – DARK SECTION                         */}
        {/* ============================================================ */}
        <section className="relative py-28 overflow-hidden bg-[#28151B]">
          <div className="absolute inset-0">

          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#28151B] via-[#4C292F]/60 to-[#28151B]" />
          <MoleculeField tone="dark" density={8} />
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#E95A25]/8 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#28151B]/20 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-20">
              <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl mb-8">
                  <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
                  <span className="text-white uppercase tracking-[0.25em] text-[11px] font-medium">
                    CORE CAPABILITIES
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[0.95] tracking-[-0.05em] text-white">
                  Built For
                  <span className="block text-[#E95A25]">Operational</span>
                  Excellence
                </h2>
              </motion.div>
              <motion.p variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="text-lg text-white/70 leading-relaxed font-light lg:pb-2">
                From proprietary IRT platforms and SAP-driven supply chain management to
                in-house blinding technologies and global depot networks, our capabilities
                are purpose-built for complex multinational studies.
              </motion.p>
            </div>
            <div className="relative mt-14 h-40 md:h-48" aria-hidden="true">
              <DnaHelix orientation="horizontal" pairs={46} speed={0.8} />
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* END-TO-END SERVICES DETAIL – WHITE SECTION                    */}
        {/* ============================================================ */}
        <section className="relative py-28 bg-[#F8F2EF] overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#E95A25]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">

              {/* Left content */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="inline-flex items-center gap-3 mb-7">
                  <div className="w-12 h-[2px] bg-[#E95A25]" />
                  <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                    SERVICE BREADTH
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-bold text-[#28151B] leading-[0.95] tracking-[-0.04em]">
                  Comprehensive
                  End-to-End Clinical Trial
                  <span className="block text-[#E95A25]">Supply Services</span>
                </h2>
                <p className="mt-8 text-lg text-[#5A3A3E] leading-relaxed font-light">
                  Seveillar is a strategic partner across the entire Clinical Trial Supply Management
                  domain — from initial planning and comparator sourcing through to packaging,
                  global distribution, and final reconciliation.
                </p>

                <div className="space-y-4 mt-10">
                  {[
                    "Clinical trial supply planning & forecasting",
                    "IMP labelling, packaging & secondary packaging",
                    "Storage, inventory management & reconciliation",
                    "Global distribution & cold-chain logistics",
                    "Returns, destruction & documentation",
                    "IVRS / IWRS (IRT) randomization services",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="relative flex items-center justify-center flex-shrink-0">
                        <div className="absolute w-5 h-5 rounded-full bg-[#E95A25]/20 animate-ping" />
                        <div className="relative w-3 h-3 rounded-full bg-[#E95A25]" />
                      </div>
                      <p className="text-[#28151B] font-medium leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeInRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                <LifecycleRail />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* OUR COMMITMENT – DARK BAND                                     */}
        {/* ============================================================ */}
        <section className="relative py-28 overflow-hidden bg-[#4C292F]">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#E95A25]/8 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-20 items-center">

              {/* Left */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl mb-8">
                  <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
                  <span className="text-white uppercase tracking-[0.25em] text-[11px] font-medium">
                    OUR COMMITMENT
                  </span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[0.95] tracking-[-0.05em] text-white">
                  A Partner You
                  <span className="block text-[#E95A25]">Can Rely On</span>
                  Every Time
                </h2>
                <p className="mt-8 text-lg text-white/68 leading-relaxed font-light max-w-xl">
                  At Seveillar, every engagement is built on a foundation of regulatory
                  discipline, operational transparency, and a relentless commitment to your
                  trial timeline and quality expectations.
                </p>
              </motion.div>

              {/* Right – commitment pillars */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="grid grid-cols-1 gap-4"
              >
                {commitments.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInRight}
                    className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-xl px-7 py-5 flex items-center justify-between hover:border-[#E95A25]/30 hover:bg-white/8 transition-all duration-500"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-[#E95A25]/8 blur-[50px]" />
                    <div className="relative z-10 flex items-center gap-5">
                      <div className="w-10 h-10 rounded-xl bg-[#E95A25] flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-white font-semibold text-lg">{item}</p>
                    </div>
                    <div className="relative z-10 text-white/20 group-hover:text-[#E95A25]/50 transition-colors duration-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* COMPLIANCE & CERTIFICATIONS                                    */}
        {/* ============================================================ */}
        <section className="relative py-28 bg-[#FFF8F5] overflow-hidden">
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[#28151B]/4 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center max-w-3xl mx-auto mb-20"
            >
              <div className="inline-flex items-center gap-3 mb-7">
                <div className="w-12 h-[2px] bg-[#E95A25]" />
                <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                  COMPLIANCE & CERTIFICATIONS
                </span>
                <div className="w-12 h-[2px] bg-[#E95A25]" />
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-[#28151B] leading-[0.95] tracking-[-0.04em]">
                Regulatory Standards
                <span className="block text-[#E95A25]">We Are Aligned With</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
              {[
                {
                  title: "QP Certified — EU GMP",
                  text: "Qualified Person certification enabling direct support for European clinical trials under EU GMP requirements.",
                  accent: "#E95A25",
                },
                {
                  title: "USFDA Audited",
                  text: "Independently audited by USFDA demonstrating compliance with 21 CFR and US clinical supply quality standards.",
                  accent: "#4C292F",
                },
                {
                  title: "GDP Compliant",
                  text: "Good Distribution Practice aligned storage, handling, and global distribution operations.",
                  accent: "#E95A25",
                },
                {
                  title: "GMP Certified Facility",
                  text: "35,000 sq. ft GMP facility with validated environmental monitoring and controlled operations.",
                  accent: "#4C292F",
                },
                {
                  title: "21 CFR Part 11",
                  text: "Electronic records and signatures technology aligned with FDA electronic compliance requirements.",
                  accent: "#E95A25",
                },
                {
                  title: "5-Star Industrial Zone",
                  text: "Located in a 5-star industrial zone with robust infrastructure, power backup, and logistical advantages.",
                  accent: "#4C292F",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="relative overflow-hidden rounded-[28px] bg-white border border-[#FAD1C3]/50 p-8 hover:-translate-y-2 transition-all duration-500 shadow-sm hover:shadow-lg group"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[60px]"
                    style={{ backgroundColor: item.accent + "15" }} />
                  <div className="w-[3px] h-14 rounded-full mb-7"
                    style={{ backgroundColor: item.accent }} />
                  <h3 className="text-xl font-bold text-[#28151B] leading-tight mb-4">{item.title}</h3>
                  <p className="text-[#5A3A3E] leading-relaxed text-sm">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FINAL CTA                                                      */}
        {/* ============================================================ */}
        <section className="relative overflow-hidden py-32">
          <Image
            src="/images/facility-exterior.webp"
            alt="Seveillar facility exterior"
            fill
            sizes="100vw"
            className="sv-drift object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#28151B]/80 via-[#28151B]/65 to-[#28151B]/85" />
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-[#E95A25]/10 blur-[100px]" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl mb-8">
                <div className="w-2 h-2 rounded-full bg-[#E95A25] animate-pulse" />
                <span className="text-white uppercase tracking-[0.25em] text-[11px] font-medium">
                  YOUR TRUSTED PARTNER
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-white">
                Ready to Partner With
                <span className="block text-[#E95A25]">Seveillar Clinical Supplies?</span>
              </h2>
              <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed font-light max-w-3xl mx-auto">
                Discover how our USFDA-audited, QP-certified, technology-driven clinical supply
                infrastructure can accelerate your next global clinical trial.
              </p>
              <div className="flex flex-wrap justify-center gap-5 mt-12">
                <Link href="/contact" className="bg-[#E95A25] hover:bg-[#4C292F] text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-[0_20px_60px_rgba(233,90,37,0.25)] hover:shadow-[0_20px_60px_rgba(233,90,37,0.4)]">
                  Contact Our Team
                </Link>
                <Link href="/services" className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300">
                  Explore Our Services
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <ScrollProgress />
      <Footer />
    </>
  );
}
