"use client";

import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import PageHero from "../components/fx/PageHero";
import MoleculeField from "../components/fx/MoleculeField";
import DnaHelix from "../components/fx/DnaHelix";
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import ScrollProgress from "../components/ScrollProgress";
import { Check, ShieldCheck, ClipboardList, Pill, PackageSearch, PackageCheck, Warehouse, MonitorCog, BadgeCheck, Snowflake, FileCheck2, ScrollText, Globe2, type LucideIcon } from "lucide-react";

const services = [
  {
    id: 'consultancy',
    icon: ClipboardList as LucideIcon,
    title: 'Clinical Supplies Consultancy & Project Management',
    description:
      'Strategic planning and end-to-end clinical supply execution for global trials.',

    details:
      'We develop clinical supplies management strategies for global studies, provide supply chain consultation, and design innovative blinding techniques.',
    points: [
      'Supply Chain Consultation',
      'Clinical Supply Strategy',
      'Risk Management',
      'Study Start-up Support',
    ],
  },
  {
    id: 'manufacturing',
    icon: Pill as LucideIcon,
    title: 'Clinical Supplies Manufacturing',
    description:
      'cGMP manufacturing support for placebo and active dosage forms.',

    details:
      'Clinical supplies manufacturing includes placebo and active dosage forms, over encapsulation, and strategic partnerships with third-party cGMP contract manufacturers.',
    points: [
      'Placebo Manufacturing',
      'Active Dosage Forms',
      'Over Encapsulation',
      'Third-Party cGMP Partnerships',
    ],
  },
  {
    id: 'sourcing',
    icon: PackageSearch as LucideIcon,
    title: 'Comparator & Ancillary Supplies Sourcing',
    description:
      'Global comparator sourcing with regulatory and cold-chain compliance.',

    details:
      'We source comparator and ancillary supplies globally through approved wholesalers, with cold chain management, traceability, and supply chain documentation.',
    points: [
      'Comparator Drug Sourcing',
      'Approved Global Wholesalers',
      'Cold Chain Management',
      'Traceability & Documentation',
    ],
  },
  {
    id: 'packaging',
    icon: PackageCheck as LucideIcon,
    title: 'Blinding, Packaging & Labelling',
    description:
      'Protocol-specific packaging and multilingual labeling solutions.',

    details:
      'Our teams provide primary packaging for non-potent oral solid dosage forms, protocol-specific blinded packs, and clinical supplies label design and generation.',
    points: [
      'Blinding Strategy Design',
      'Primary & Secondary Packaging',
      'Multi-language Labels',
      'Protocol-Specific Solutions',
    ],
  },
  {
    id: 'logistics',
    icon: Warehouse as LucideIcon,
    title: 'Storage, Distribution & Global Logistics',
    description:
      'Temperature-controlled storage and international clinical logistics.',

    details:
      'Clinical supplies are stored and distributed at 15°C to 25°C, 2°C to 8°C, -15°C to -25°C, and -80°C through a global depot network and GDP-aligned processes.',
    points: [
      '15°C to 25°C and 2°C to 8°C Storage',
      '-15°C to -25°C and -80°C Storage',
      'Global Depot Network',
      'cGMP, GDP and WHO Guidelines',
    ],
  },
  {
    id: 'irt',
    icon: MonitorCog as LucideIcon,
    title: 'IVRS / IWRS (IRT) Services',
    description:
      'Advanced IRT systems for randomization and supply management.',

    details:
      'Our customized IRT platform supports global studies with a user-friendly, 21 CFR Part 11 compliant system, multilingual service, and 24/7 call support.',
    points: [
      'Customized IRT Platform',
      '21 CFR Part 11 Compliant',
      'Multilingual 24/7 Call Support',
      'Randomization and Supply Management',
    ],
  },
];

// Animation variants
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
    transition: { duration: 0.8, ease: [0.25, 0.25, 0, 1] }
  }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.25, 0, 1] }
  }
};

export default function ServicesClient() {
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);

  return (
    <>
      <Navbar />
      <main className="bg-white overflow-x-clip">

        {/* ================================================= */}
{/* PREMIUM INTERNAL HERO SECTION */}
{/* ================================================= */}
<PageHero
  crumb="Our Services"
  eyebrow="Clinical Supply Services"
  title={<>Integrated Clinical Trial <span className="text-[#E95A25]">Supply Services</span></>}
  subtitle="Seveillar Clinical Supplies Services Pvt. Ltd. delivers integrated clinical supply management solutions supporting pharmaceutical, biotechnology, and CRO organizations globally."
  aside={
    <div className="hidden grid-cols-3 gap-4 lg:grid">
      {services.map((service, i) => (
        <a
          key={service.id}
          href={`#${service.id}`}
          className="sv-float group flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/[0.06] p-4 text-center backdrop-blur-md transition-colors hover:border-[#E95A25]/60 hover:bg-[#E95A25]/15"
          style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${9 + i}s` }}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E95A25] text-white shadow-[0_10px_30px_rgba(233,90,37,0.4)]">
            <service.icon size={22} strokeWidth={1.7} />
          </span>
          <span className="text-[11px] font-semibold leading-tight text-white/80">{service.title.split(' & ')[0].replace('Clinical Supplies ', '')}</span>
        </a>
      ))}
    </div>
  }
/>

        {/* ================================================= */}
        {/* SERVICES OVERVIEW SECTION - OPTIMIZED */}
        {/* ================================================= */}
        {/* About/Overview Background: #FFFFFF per specification */}
        <section className="relative py-28 bg-white overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#E95A25]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-20 items-center">
              {/* LEFT SIDE */}
              <motion.div
                variants={fadeInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-12 h-[2px] bg-[#E95A25]" />
                  <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                    SERVICE OVERVIEW
                  </span>
                </div>
                <h2 className="text-5xl md:text-6xl font-bold text-[#28151B] leading-[1] tracking-tight">
                  Delivering Reliable
                  Clinical Supply
                  <span className="block text-[#E95A25]">
                    Solutions Worldwide
                  </span>
                </h2>
              </motion.div>

              {/* RIGHT SIDE */}
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <p className="text-xl text-[#5A3A3E] leading-relaxed font-light">
                  Seveillar Clinical Supplies Services Pvt. Ltd.
                  supports pharmaceutical, biotechnology,
                  and CRO organizations with integrated
                  clinical trial supply management services
                  designed around compliance, scalability,
                  and operational precision.
                </p>
                <p className="mt-8 text-lg text-[#5A3A3E] leading-relaxed font-light">
                  Our expertise spans comparator sourcing,
                  packaging & labeling, temperature-controlled
                  logistics, warehousing, manufacturing support,
                  IRT systems, and end-to-end supply chain
                  coordination for multinational clinical studies.
                </p>

                <div className="grid sm:grid-cols-2 gap-5 mt-10">
                  {[
                    'Global Clinical Supply Operations',
                    'GDP & GMP Compliant Processes',
                    'Temperature-Controlled Logistics',
                    'End-to-End Trial Support',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#E95A25]/10 flex items-center justify-center">
                        <Check className="w-4 h-4 text-[#E95A25]" aria-hidden="true" />
                      </div>
                      <p className="text-[#28151B] font-medium">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* PREMIUM SERVICES GRID - OPTIMIZED */}
        {/* ================================================= */}
        <section className="py-28 bg-[#F8F2EF]">
          <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="mb-20">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-[#E95A25]" />
                <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                  SERVICE PORTFOLIO
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-[#28151B] tracking-tight">
                Clinical Supply
                <span className="block text-[#E95A25]">
                  Capabilities
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  id={service.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => setSelectedService(service)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedService(service);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Learn more about ${service.title}`}
                  className="group relative overflow-hidden rounded-[28px] bg-[#28151B] min-h-[360px] cursor-pointer"
                >
                  <div className="absolute inset-0 supply-grid opacity-20" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#E95A25]/25 to-transparent" />
                  <service.icon aria-hidden="true" strokeWidth={0.8} className="absolute -right-8 -top-8 h-52 w-52 text-white/[0.05] transition-all duration-700 group-hover:rotate-12 group-hover:text-[#E95A25]/15" />
                  <span className="absolute right-8 top-9 font-mono text-xs tracking-[0.2em] text-white/30">0{index + 1}</span>

                  {/* CONTENT */}
                  <div className="relative z-10 flex flex-col justify-end min-h-[360px] p-8">
                    <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E95A25] text-white shadow-[0_15px_40px_rgba(233,90,37,0.35)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                      <service.icon size={26} strokeWidth={1.6} />
                    </span>
                    <h3 className="text-3xl font-bold text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="mt-5 text-white/70 text-base leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-8 flex items-center gap-3 text-[#E95A25] font-semibold">
                      <span>Learn More</span>
                      <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* ================================================= */}

        {/* COMPLIANCE SECTION - OPTIMIZED */}
        {/* ================================================= */}
        {/* Services Offered Background: #FFF8F5 (very pale orange) per specification */}
        <section className="relative py-32 bg-[#FFF8F5] overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#E95A25]/5 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-20">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-[#E95A25]" />
                <span className="text-[#E95A25] uppercase tracking-[0.25em] text-xs font-medium">
                  COMPLIANCE & QUALITY
                </span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold text-[#28151B] leading-[1] tracking-tight">
                Built Around
                Global Regulatory
                <span className="block text-[#E95A25]">
                  Standards
                </span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">
              {[
                { icon: BadgeCheck, title: 'USFDA Aligned Operations', text: 'Operational systems aligned with global pharmaceutical regulatory expectations.' },
                { icon: ShieldCheck, title: 'GDP & GMP Compliance', text: 'Clinical storage, handling, packaging, and distribution under global standards.' },
                { icon: Snowflake, title: 'Cold Chain Validation', text: 'Validated temperature-controlled logistics supporting critical clinical products.' },
                { icon: FileCheck2, title: 'Quality Management Systems', text: 'Traceability, audit readiness, documentation control, and operational quality assurance.' },
                { icon: ScrollText, title: '21 CFR Part 11', text: 'Technology and documentation systems aligned with electronic compliance standards.' },
                { icon: Globe2, title: 'Global Regulatory Support', text: 'Regional documentation, import/export support, and protocol-specific compliance.' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group bg-white rounded-[32px] p-8 border border-[#FAD1C3]/40 shadow-lg hover:-translate-y-2 hover:border-[#E95A25]/40 transition-all duration-500"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#E95A25]/10 flex items-center justify-center mb-8 transition-colors duration-300 group-hover:bg-[#E95A25]">
                    <item.icon className="w-8 h-8 text-[#E95A25] transition-colors duration-300 group-hover:text-white" aria-hidden="true" strokeWidth={1.6} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#28151B] leading-tight">{item.title}</h3>
                  <p className="mt-5 text-[#5A3A3E] leading-relaxed text-[15px]">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* CTA SECTION - OPTIMIZED */}
        {/* ================================================= */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-[#28151B]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(233,90,37,0.25),transparent_60%)]" />
          <MoleculeField tone="dark" />
          <div className="absolute inset-x-0 bottom-0 h-40 opacity-60">
            <DnaHelix orientation="horizontal" pairs={40} speed={0.7} />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-14 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-md mb-8">
              <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
              <span className="text-white uppercase tracking-[0.2em] text-sm">
                Global Clinical Support
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight">
              Ready To Optimize
              <span className="block text-[#E95A25]">
                Your Clinical Supply Chain?
              </span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-white/75 leading-relaxed font-light max-w-3xl mx-auto">
              Partner with Seveillar Clinical Supplies Services
              for compliant, scalable, and globally integrated
              clinical trial supply solutions.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-5">
              <Link href="/contact" className="rounded-2xl bg-[#E95A25] px-8 py-4 font-semibold text-white shadow-[0_20px_60px_rgba(233,90,37,0.3)] transition-all duration-300 hover:bg-white hover:text-[#28151B]">
                Talk to Our Team
              </Link>
              <Link href="/facility" className="rounded-2xl border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20">
                See Our Facility
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================= */}
        {/* PREMIUM POPUP MODAL - OPTIMIZED */}
        {/* ================================================= */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
              onClick={() => setSelectedService(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 40 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white rounded-[20px] overflow-hidden w-full max-w-5xl max-h-[88vh] shadow-[0_30px_100px_rgba(0,0,0,0.45)]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#E95A25] transition-all duration-300"
                >
                  ✕
                </button>

                <div className="overflow-y-auto max-h-[88vh] custom-scroll">
                  <div className="relative min-h-[200px] overflow-hidden bg-[#28151B]">
                    <div className="absolute inset-0 supply-grid opacity-30" />
                    <selectedService.icon aria-hidden="true" strokeWidth={0.8} className="absolute -right-6 -top-10 h-64 w-64 text-[#E95A25]/15" />
                    <div className="absolute bottom-8 left-8 md:left-10 right-8">
                      <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 mb-5">
                        <div className="w-2 h-2 rounded-full bg-[#E95A25]" />
                        <span className="text-white uppercase tracking-[0.2em] text-[10px]">
                          Clinical Services
                        </span>
                      </div>
                      <h2 className="text-3xl md:text-5xl font-bold text-white leading-[1.05] max-w-3xl">
                        {selectedService.title}
                      </h2>
                    </div>
                  </div>

                  <div className="p-8 md:p-12">
                    <div className="max-w-4xl">
                      <p className="text-lg text-[#5A3A3E] leading-relaxed font-light">
                        {selectedService.details}
                      </p>
                      <p className="mt-6 text-lg text-[#5A3A3E] leading-relaxed font-light">
                        Our operational teams work closely with sponsors,
                        CROs, manufacturing partners, and logistics providers
                        to ensure uninterrupted clinical supply execution
                        across all study phases while maintaining regulatory
                        compliance, product integrity, and temperature-controlled
                        distribution standards.
                      </p>
                      <p className="mt-6 text-lg text-[#5A3A3E] leading-relaxed font-light">
                        Seveillar focuses on scalable infrastructure,
                        process-driven execution, risk mitigation,
                        inventory visibility, and global coordination
                        to support complex international clinical trial operations.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5 mt-14">
                      {selectedService.points.map((point: string, idx: number) => (
                        <div
                          key={idx}
                          className="flex items-start gap-4 p-5 rounded-[18px] bg-[#FFF8F5] border border-[#FAD1C3]/40 hover:border-[#E95A25]/30 transition-all duration-300"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#E95A25]/10 flex items-center justify-center flex-shrink-0">
                            <Check className="w-5 h-5 text-[#E95A25]" aria-hidden="true" />
                          </div>
                          <p className="text-[#28151B] font-medium leading-relaxed">{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
      <ScrollProgress />
      <Footer />
    </>
  );
}
