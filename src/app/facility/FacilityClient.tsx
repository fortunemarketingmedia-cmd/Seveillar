"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ScrollProgress from "../components/ScrollProgress";
import { Activity, ThermometerSnowflake, PackageCheck, BookOpenText, PillBottle, Tablets, Boxes, Radar, Network, Database, ScanEye, BellRing } from "lucide-react";
import PageHero from "../components/fx/PageHero";
import MoleculeField from "../components/fx/MoleculeField";
import LiveMonitorPanel from "../components/fx/LiveMonitorPanel";
import HexagonBackdrop from "../components/fx/HexagonBackdrop";

// Animation variants (memoized outside component)
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.25, 0, 1] }
  }
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.25, 0.25, 0, 1] }
  }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.25, 0.25, 0, 1] }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function FacilityClient() {
  return (
    <>
      <Navbar />
      <main className="bg-white overflow-x-clip">

        {/* ================================================= */}
{/* FACILITY HERO SECTION */}
{/* ================================================= */}
<PageHero
  crumb="Facility & Infrastructure"
  eyebrow="cGMP Infrastructure · Pune, India"
  title={<>Facility, Infrastructure <span className="block text-[#E95A25]">&amp; Global Operations</span></>}
  subtitle="Seveillar operates advanced cGMP-compliant infrastructure supporting clinical packaging, cold-chain storage, warehousing, labeling, and worldwide clinical trial distribution operations."
  aside={<LiveMonitorPanel />}
/>

        {/* ================================================= */}
        {/* FACILITY OVERVIEW SECTION - OPTIMIZED */}
        {/* ================================================= */}
        {/* About/Overview Background: #FFFFFF per specification */}
        <section className="relative py-28 bg-white overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#E95A25]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-24 items-center">
              {/* LEFT IMAGES */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative"
              >
                <div className="relative">
                  <div className="absolute -left-4 -top-4 h-full w-full rounded-[38px] border-2 border-[#E95A25]/30" aria-hidden="true" />
                  <div className="group relative h-[460px] overflow-hidden rounded-[34px] shadow-[0_30px_80px_rgba(0,0,0,0.14)] md:h-[520px]">
                    <Image src="/images/facility-exterior.webp" alt="Seveillar Clinical Supplies Services facility in Ranjangaon MIDC, Pune" fill sizes="(max-width: 1024px) 100vw, 50vw" className="sv-drift object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#28151B]/55 via-transparent to-transparent" />
                    <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#28151B] backdrop-blur">
                      Ranjangaon MIDC · Pune
                    </div>
                  </div>
                  <div className="absolute -right-6 -top-10 hidden h-36 w-52 overflow-hidden rounded-3xl border-4 border-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:block">
                    <Image src="/images/cold-storage.webp" alt="Controlled storage area inside the Seveillar facility" fill sizes="224px" className="object-cover" />
                  </div>

                  {/* 24/7 monitoring card */}
                  <div className="relative mt-16 overflow-hidden rounded-[28px] bg-[#28151B] p-7 text-white shadow-[0_30px_70px_rgba(40,21,27,0.3)] sm:absolute sm:-bottom-24 sm:right-[-32px] sm:mt-0 sm:w-[280px]">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#E95A25]/30 blur-3xl" />
                    <div className="relative flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E95A25] shadow-[0_10px_30px_rgba(233,90,37,0.45)]">
                        <Activity className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live
                      </span>
                    </div>
                    <p className="relative mt-5 text-5xl font-bold tracking-tight">24/7</p>
                    <svg viewBox="0 0 240 30" className="relative mt-2 h-7 w-full" aria-hidden="true">
                      <path className="sv-ecg" d="M0 16 H70 L78 16 L84 4 L92 28 L98 10 L104 16 H170 L176 16 L182 6 L188 26 L194 16 H240" fill="none" stroke="#E95A25" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                    <p className="relative mt-3 text-sm leading-relaxed text-white/70">
                      Real-time environmental monitoring and validated operational systems.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* RIGHT CONTENT */}
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="inline-flex items-center gap-3 mb-7">
                  <div className="w-12 h-[2px] bg-[#E95A25]" />
                  <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                    FACILITY OVERVIEW
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-bold text-[#28151B] leading-[0.95] tracking-[-0.04em]">
                  Engineered For Clinical
                  <span className="block text-[#4C292F]">Trial Operations</span>
                </h2>
                <p className="mt-8 text-lg text-[#5A3A3E] leading-relaxed font-light">
                  Seveillar Clinical Supplies Services Pvt. Ltd.
                  operates purpose-built cGMP-compliant
                  infrastructure strategically designed for
                  clinical trial supply management,
                  temperature-controlled storage,
                  packaging operations, and global logistics.
                </p>
                <p className="mt-6 text-lg text-[#5A3A3E] leading-relaxed font-light">
                  Our facility integrates warehousing,
                  cold-chain systems, online monitoring,
                  quality-controlled packaging suites,
                  and validated operational workflows
                  supporting multinational clinical studies.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* COLD CHAIN & STORAGE SECTION - OPTIMIZED */}
        {/* ================================================= */}
        {/* Using dark brown background with orange accents */}
        <section className="relative py-28 overflow-hidden bg-[#28151B]">
          <div className="absolute inset-0">

          </div>
          <MoleculeField tone="dark" density={8} />
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#E95A25]/10 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl mb-8">
                <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
                <span className="text-white uppercase tracking-[0.25em] text-[11px] font-medium">
                  COLD CHAIN & STORAGE
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-white">
                Controlled Storage & Temperature
                <span className="block text-[#E95A25]">Monitoring Systems</span>
              </h2>
              <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed font-light max-w-3xl">
                Advanced temperature-controlled infrastructure supporting global clinical trial operations with
                validated monitoring systems, backup power, and continuous environmental tracking.
              </p>
            </div>

            {/* FEATURED STORAGE PANEL - image and text side by side, no stretching */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-20 grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[36px] border border-white/10 bg-[#3A1F25]"
            >
              <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[480px] overflow-hidden bg-[#1E0F13]">
                <Image src="/images/cold-storage.webp" alt="Seveillar cold storage room" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#28151B]/50 via-transparent to-transparent" />
                <div className="absolute left-6 top-6 flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#E95A25] flex items-center justify-center shadow-[0_20px_60px_rgba(233,90,37,0.3)]">
                    <ThermometerSnowflake className="w-7 h-7 text-white" aria-hidden="true" />
                  </div>
                  <div className="bg-[#28151B]/60 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-2.5">
                    <span className="text-white text-xs uppercase tracking-[0.2em]">VALIDATED STORAGE</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">12,000 sq. ft. Dedicated IMP Storage Facility (15°C to 25°C)</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['15°C – 25°C'].map((range) => (
                    <span key={range} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{range}</span>
                  ))}
                </div>
                <p className="mt-6 whitespace-pre-line text-base md:text-lg leading-relaxed text-white/70">{'A dedicated 12,000 sq. ft. temperature-controlled storage facility designed for the secure storage of Investigational Medicinal Products (IMPs) under controlled ambient conditions of 15°C to 25°C. The facility is equipped with a controlled environmental monitoring system to maintain the required storage conditions and ensure the quality, safety, and integrity of clinical trial supplies.\n\nWith dedicated storage infrastructure, systematic temperature monitoring, and established quality management procedures, we ensure reliable storage and management of IMPs in compliance with applicable regulatory requirements and sponsor-specific requirements.'}</p>
              </div>
            </motion.div>

            {/* STORAGE CARDS - uniform 2 x 2 grid; every image keeps its own proportions */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Cold Rooms for storage of IMPs at 2°C to 8°C',
                    desc: 'Dedicated temperature-controlled cold rooms designed to support the storage, labelling, packaging, and distribution of Investigational Medicinal Products (IMPs) under controlled refrigerated conditions of 2°C to 8°C. Our specialized infrastructure ensures that temperature-sensitive clinical trial supplies are handled and maintained under the required temperature conditions throughout the operational process, preserving product quality and integrity.\n\nSupported by controlled environmental monitoring systems and established quality management procedures, our cold room facilities enable reliable and compliant handling of IMPs in accordance with applicable regulatory and sponsor-specific requirements.',
                    image: '/images/cold-room-2-8.webp',
                    alt: 'Walk-in cold room with shelved clinical trial supply cartons',
                  },
                  {
                    title: 'Walk-In Deep Freezer for IMP Labelling, Packaging & Storage (−15°C to −25°C)',
                    desc: 'Dedicated walk-in deep freezer facilities designed to support the storage, labelling, and packaging of temperature-sensitive Investigational Medicinal Products (IMPs) under controlled frozen conditions of −15°C to −25°C. The specialized infrastructure enables handling and processing of IMPs while maintaining the required temperature conditions throughout the operational activities.\n\nEquipped with temperature monitoring systems and supported by established quality management procedures, our facilities ensure controlled handling, product integrity, and reliable execution of clinical trial supply operations in accordance with applicable regulatory and sponsor-specific requirements.',
                    image: '/images/walk-in-deep-freezer.webp',
                    alt: 'Walk-in deep freezer room with temperature monitoring equipment',
                  },
                  {
                    title: '−80°C Ultra-Low Temperature (ULT) Freezer for IMP Storage',
                    desc: 'Dedicated Ultra-Low Temperature (ULT) freezer facilities designed for the secure storage of highly temperature-sensitive Investigational Medicinal Products (IMPs) at temperatures as low as −80°C. These specialized storage solutions provide controlled ultra-low temperature conditions to preserve product stability, quality, and integrity throughout the storage period.\n\nSupported by continuous temperature monitoring, alarm systems, and established quality management procedures, our ULT storage facilities ensure reliable handling and storage of temperature-sensitive clinical trial supplies in accordance with sponsor-specific storage requirements and applicable regulatory standards.',
                    image: '/images/ult-freezer-80.webp',
                    alt: 'Ultra-low temperature (ULT) −80°C freezer in the IMP storage area',
                  },
                  {
                    title: '21 CFR Part 11-Compliant Temperature and Relative Humidity Monitoring System',
                    desc: 'Our facility is equipped with a 21 CFR Part 11-compliant electronic monitoring system for continuous monitoring and recording of temperature and relative humidity across designated storage and operational areas. The system incorporates secure electronic records, audit trails, controlled user access, and alarm notifications to ensure data integrity, traceability, and reliable monitoring of critical environmental parameters.\n\nContinuous monitoring and timely alerts enable prompt identification and management of environmental excursions, supporting regulatory compliance and helping maintain the quality and integrity of Investigational Medicinal Products (IMPs) throughout storage and handling operations.',
                    image: '/images/temperature-monitoring-system.png',
                    alt: 'Seveillar room layout and environmental monitoring system',
                    fit: 'contain',
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ delay: (index % 2) * 0.08 }}
                    className="group flex flex-col overflow-hidden rounded-[30px] border border-white/10 bg-[#3A1F25]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#1E0F13]">
                      {item.fit === 'contain' && (
                        <Image src={item.image} alt="" aria-hidden="true" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover scale-125 blur-2xl opacity-40" />
                      )}
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className={`${item.fit === 'contain' ? 'object-contain p-4' : 'object-cover'} transition-transform duration-[1.4s] ease-out group-hover:scale-105`}
                      />
                      {item.fit !== 'contain' && (
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#3A1F25] to-transparent" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-7 md:p-8">
                      <h3 className="text-xl md:text-2xl font-bold leading-snug text-white">{item.title}</h3>
                      <div className="mt-4 h-[2px] w-12 rounded-full bg-[#E95A25]" />
                      <p className="mt-4 whitespace-pre-line text-[15px] md:text-base text-white/65 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
            </div>

          </div>
        </section>

        {/* ================================================= */}
        {/* PACKAGING & LABELING INFRASTRUCTURE - OPTIMIZED */}
        {/* ================================================= */}
        {/* Capabilities Background: #F8F2EF (light brown tint) per specification */}
        <section className="relative py-28 bg-[#F8F2EF] overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#E95A25]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="w-12 h-[2px] bg-[#E95A25]" />
                <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                  PACKAGING & LABELING
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#28151B]">
                Advanced Clinical<br />Packaging &
                <span className="block text-[#4C292F]">Labeling Operations</span>
              </h2>
              <p className="mt-8 text-lg md:text-xl text-[#5A3A3E] leading-relaxed font-light max-w-3xl">
                Dedicated packaging and labeling infrastructure engineered for global clinical studies,
                supporting booklet labeling, blister packaging, bottle packaging, kitting, and protocol-driven operational execution.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 mt-20">
              {/* LEFT LARGE PANEL */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative overflow-hidden rounded-[36px] min-h-[460px] bg-[#4C292F]"
              >
                <div className="absolute inset-0 supply-grid opacity-20" />
                {/* animated clinical label */}
                <div className="absolute right-6 top-24 hidden w-[260px] md:block" aria-hidden="true">
                  <motion.div
                    initial={{ y: 30, opacity: 0, rotate: -6 }}
                    whileInView={{ y: 0, opacity: 1, rotate: -4 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.3 }}
                    className="sv-float rounded-2xl bg-white p-5 shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
                    style={{ animationDuration: "12s" }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E95A25]">Clinical Trial Use Only</span>
                      <span className="rounded bg-[#28151B] px-1.5 py-0.5 text-[8px] font-bold text-white">EN · DE · FR</span>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      {[92, 70, 84, 56].map((w, i) => (
                        <motion.div key={i} className="h-1.5 rounded-full bg-[#28151B]/15" initial={{ width: 0 }} whileInView={{ width: `${w}%` }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.8 + i * 0.15 }} />
                      ))}
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div className="flex h-10 items-end gap-[2px]">
                        {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 2, 2, 1, 3].map((b, i) => (
                          <motion.span key={i} className="block bg-[#28151B]" style={{ width: b }} initial={{ height: 0 }} whileInView={{ height: 40 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: 1.3 + i * 0.03 }} />
                        ))}
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] uppercase tracking-[0.2em] text-[#5A3A3E]">Kit No.</p>
                        <p className="font-mono text-sm font-bold text-[#28151B]">000-1247</p>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ y: 40, opacity: 0, rotate: 8 }}
                    whileInView={{ y: 0, opacity: 1, rotate: 6 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.6 }}
                    className="-mt-6 ml-16 w-40 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                  >
                    <div className="grid grid-cols-4 gap-2">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <motion.span key={i} className="aspect-square rounded-full border border-white/40 bg-white/20" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 + i * 0.08, type: "spring" }} />
                      ))}
                    </div>
                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/70">Blinded blister</p>
                  </motion.div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#4C292F]/95 via-[#4C292F]/30 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-between p-10">
                  <div className="flex items-center justify-between">
                    <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-3">
                      <span className="text-white uppercase tracking-[0.2em] text-xs">ISO CLASSIFIED SUITES</span>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-[#E95A25] flex items-center justify-center shadow-[0_20px_60px_rgba(233,90,37,0.3)]">
                      <PackageCheck className="w-8 h-8 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-4xl font-bold text-white leading-tight">Integrated Packaging & Labeling Suites</h3>
                    <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-2xl">
                      Dedicated infrastructure supporting protocol-specific packaging, relabeling, booklet labels,
                      randomization workflows, and temperature-sensitive operations.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* RIGHT GRID - OPTIMIZED: reduced scale on hover */}
              <div className="grid gap-8">
                {[
                  {
                    title: 'Booklet Labeling',
                    desc: 'Multilingual booklet label generation and application.',
                    icon: BookOpenText,
                  },
                  {
                    title: 'Blister Packaging',
                    desc: 'Clinical blister packaging with validated workflows.',
                    icon: Tablets,
                  },
                  {
                    title: 'Bottle Packaging',
                    desc: 'Bottle packaging and secondary packaging systems.',
                    icon: PillBottle,
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="group relative overflow-hidden rounded-[30px] min-h-[175px] border border-[#FAD1C3]/60 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#E95A25]/40 hover:shadow-[0_24px_60px_rgba(233,90,37,0.12)]"
                  >
                    <item.icon aria-hidden="true" strokeWidth={0.8} className="absolute -right-6 -bottom-6 h-36 w-36 text-[#E95A25]/[0.07] transition-transform duration-700 group-hover:-rotate-12" />
                    <div className="relative z-10 h-full flex items-center gap-6 p-8">
                      <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-[#E95A25]/10 text-[#E95A25] transition-colors duration-300 group-hover:bg-[#E95A25] group-hover:text-white">
                        <item.icon size={28} strokeWidth={1.5} />
                      </span>
                      <div>
                      <h3 className="text-2xl font-bold text-[#28151B]">{item.title}</h3>
                      <p className="mt-2 text-[#5A3A3E] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ================================================= */}
        {/* GLOBAL DEPOT NETWORK SECTION - OPTIMIZED */}
        {/* ================================================= */}
        {/* Using dark brown background */}
        <section className="relative py-28 overflow-hidden bg-[#4C292F]">
          <div className="absolute inset-0">

          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#4C292F] via-[#4C292F] to-[#4C292F]" />
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#E95A25]/10 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl mb-8">
                <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
                <span className="text-white uppercase tracking-[0.25em] text-[11px] font-medium">
                  GLOBAL DEPOT NETWORK
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-white">
                Connected Global Distribution &
                <span className="block text-[#E95A25]">Depot Operations</span>
              </h2>
              <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed font-light max-w-3xl mx-auto">
                Integrated global depot and logistics networks supporting global clinical trial supply
                operations with efficient regional distribution, storage coordination, and uninterrupted supply continuity.
              </p>
            </div>

            <div className="relative mt-20 overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl">
              <div className="bg-[#28151B] p-5 text-white">
                <p className="font-semibold">Seveillar headquarters · Ranjangaon MIDC, Pune</p>
                <p className="mt-1 text-sm text-white/70">Clinical studies supported across the US, Europe, Africa and Asia Pacific.</p>
              </div>
              <iframe
                title="Map of Seveillar headquarters in Ranjangaon MIDC, Pune"
                src="https://www.google.com/maps?q=Seveillar%20Clinical%20Supplies%20Services%20Pvt%20Ltd%20Ranjangaon%20MIDC%20Pune&output=embed"
                loading="lazy"
                className="pointer-events-none h-[400px] w-full border-0"
              />
              <a href="https://www.google.com/maps/search/?api=1&query=Seveillar+Clinical+Supplies+Services+Ranjangaon+MIDC+Pune" target="_blank" rel="noopener noreferrer" className="block px-6 py-4 text-sm font-semibold text-[#F1D5C8] hover:text-white">Open interactive map and directions ↗</a>

              <div className="grid md:grid-cols-3 gap-6 p-6">
                {[
                  { title: 'Regional Depot Network', desc: 'Integrated regional distribution support across global clinical trial operations.' },
                  { title: 'Global Distribution', desc: 'Efficient logistics coordination for global clinical study requirements.' },
                  { title: 'Supply Continuity', desc: 'Optimized inventory movement and uninterrupted clinical material availability.' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="relative overflow-hidden rounded-[28px] bg-white/8 backdrop-blur-xl border border-white/10 p-7"
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-[#E95A25]/10 blur-[50px]" />
                    <div className="relative z-10">
                      <div className="w-12 h-[3px] bg-[#E95A25] rounded-full mb-5" />
                      <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                      <p className="mt-4 text-white/65 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* COMPLIANCE & QUALITY SYSTEMS - OPTIMIZED */}
        {/* ================================================= */}
        {/* Services Offered Background: #FFF8F5 (very pale orange) per specification */}
        <section className="relative py-28 overflow-hidden bg-[#FFF8F5]">
          <div className="absolute inset-0">

          </div>
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#E95A25]/6 blur-[120px]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#28151B]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-[#FAD1C3]/50 mb-8">
                  <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
                  <span className="text-[#28151B] uppercase tracking-[0.25em] text-[11px] font-medium">
                    QUALITY & COMPLIANCE
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#28151B]">
                  Compliance-Driven Clinical Supply
                  <span className="block text-[#4C292F]">Infrastructure</span>
                </h2>
                <p className="mt-8 text-lg md:text-xl text-[#5A3A3E] leading-relaxed font-light">
                  Seveillar maintains strict quality systems, validated operational workflows,
                  environmental monitoring, and regulatory-ready infrastructure aligned with international
                  clinical supply standards.
                </p>
                <div className="space-y-5 mt-12">
                  {[
                    'GDP Compliant Operations',
                    'GMP Aligned Infrastructure',
                    'Validated Quality Systems',
                    'Audit Ready Documentation',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="relative flex items-center justify-center">
                        <div className="absolute w-5 h-5 rounded-full bg-green-500/20 animate-ping" />
                        <div className="relative w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <p className="text-[#28151B] text-lg font-medium">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="rounded-[36px] border border-[#FAD1C3]/50 bg-white overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
                  <div className="flex items-center justify-between px-8 py-6 border-b border-[#FAD1C3]/30">
                    <h3 className="text-[#28151B] text-xl font-semibold">Compliance Monitoring</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-green-600 text-sm font-medium">Operational</span>
                    </div>
                  </div>
                  <div className="p-8 space-y-6">
                    {[
                      { title: 'Environmental Monitoring', value: '24/7 Active' },
                      { title: 'Temperature Validation', value: 'Validated' },
                      { title: 'Quality Documentation', value: 'Compliant' },
                      { title: 'Audit Readiness', value: 'Maintained' },
                    ].map((item, index) => (
                      <div key={index} className="relative overflow-hidden rounded-[24px] bg-[#FAF7F2] border border-[#FAD1C3]/40 p-6">
                        <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-[#E95A25]/5 blur-[40px]" />
                        <div className="relative z-10 flex items-center justify-between">
                          <div>
                            <p className="text-[#5A3A3E] text-sm uppercase tracking-[0.15em]">{item.title}</p>
                            <h4 className="mt-3 text-2xl font-bold text-[#28151B]">{item.value}</h4>
                          </div>
                          <div className="w-14 h-14 rounded-2xl bg-[#E95A25]/10 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-[#E95A25]" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* TECHNOLOGY & MONITORING INFRASTRUCTURE - OPTIMIZED */}
        {/* ================================================= */}
        <section className="relative py-28 bg-white overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#E95A25]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="w-12 h-[2px] bg-[#E95A25]" />
                <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                  TECHNOLOGY INFRASTRUCTURE
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#28151B]">
                Intelligent Systems<br />For Clinical Supply
                <span className="block text-[#4C292F]">Visibility & Control</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-[1fr_0.9fr] gap-10 mt-20">
              <div className="relative overflow-hidden rounded-[36px] bg-[#4C292F] p-10">
                <MoleculeField tone="dark" density={6} />

                <div className="relative z-10">
                  <h3 className="text-4xl font-bold text-white">Operational Intelligence</h3>
                  <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-2xl">
                    Integrated monitoring and operational systems designed to support inventory visibility,
                    shipment tracking, environmental monitoring, and global clinical supply coordination.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 mt-12">
                    {[
                      { label: 'SAP ERP Integration', icon: Database },
                      { label: 'Inventory Visibility', icon: ScanEye },
                      { label: 'Online Monitoring', icon: Activity },
                      { label: 'Backup Alert Systems', icon: BellRing },
                    ].map((item, index) => (
                      <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group rounded-[24px] border border-white/10 bg-white/5 p-6 transition-colors hover:border-[#E95A25]/40 hover:bg-white/10">
                        <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E95A25]/15 text-[#E95A25] transition-colors group-hover:bg-[#E95A25] group-hover:text-white">
                          <item.icon size={20} strokeWidth={1.7} />
                        </span>
                        <p className="text-white font-medium">{item.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-8">
                {[
                  { title: 'Inventory Tracking', desc: 'Real-time stock visibility and supply monitoring.', icon: Boxes },
                  { title: 'Automated Monitoring', desc: 'Continuous environmental and operational tracking systems.', icon: Radar },
                  { title: 'Integrated Logistics', desc: 'Connected workflows supporting global clinical distribution.', icon: Network },
                ].map((item, index) => (
                  <div key={index} className="group relative overflow-hidden rounded-[30px] border border-[#FAD1C3]/50 bg-[#FAF7F2] p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_60px_rgba(233,90,37,0.1)]">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-[#E95A25]/5 blur-[50px]" />
                    <svg viewBox="0 0 120 36" className="absolute right-6 top-8 h-9 w-28 text-[#E95A25]/50" aria-hidden="true">
                      <path className="sv-ecg" style={{ animationDelay: `${index * 0.6}s` }} d="M0 28 L15 22 L30 25 L45 14 L60 18 L75 8 L90 12 L105 4 L120 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <div className="relative z-10">
                      <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E95A25]/10 text-[#E95A25] transition-colors duration-300 group-hover:bg-[#E95A25] group-hover:text-white">
                        <item.icon size={22} strokeWidth={1.6} />
                      </span>
                      <h3 className="text-2xl font-bold text-[#28151B]">{item.title}</h3>
                      <p className="mt-4 text-[#5A3A3E] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* FINAL CTA SECTION - OPTIMIZED */}
        {/* ================================================= */}
        <section className="relative overflow-hidden py-32 bg-[#28151B]">
          <HexagonBackdrop opacity={0.45} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#28151B]/70 via-[#28151B]/40 to-[#28151B]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_110%,rgba(233,90,37,0.3),transparent_60%)]" />
          <MoleculeField tone="dark" />
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div className="sv-rotate absolute h-[700px] w-[700px] rounded-full border border-dashed border-white/10" />
            <div className="sv-rotate-rev absolute h-[480px] w-[480px] rounded-full border border-[#E95A25]/15" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-xl mb-8">
              <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
              <span className="text-white uppercase tracking-[0.25em] text-[11px] font-medium">
                GLOBAL INFRASTRUCTURE
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[4rem] font-bold leading-[0.95] tracking-[-0.05em] text-white">
              Built To Support Global Clinical
              <span className="block text-[#E95A25]">Trial Operations</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-white/70 leading-relaxed font-light max-w-3xl mx-auto">
              Partner with Seveillar for compliant, scalable, and technology-driven
              clinical supply infrastructure supporting multinational studies.
            </p>
            <div className="flex flex-wrap justify-center gap-5 mt-12">
              <Link href="/contact" className="bg-[#E95A25] hover:bg-[#4C292F] text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-[0_20px_60px_rgba(233,90,37,0.25)]">
                Contact Our Team
              </Link>
              <Link href="/services" className="bg-white/10 backdrop-blur-xl border border-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300">
                Explore Services
              </Link>
            </div>
          </div>
        </section>

      </main>
      <ScrollProgress />
      <Footer />
    </>
  );
}
