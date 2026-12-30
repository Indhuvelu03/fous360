"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CoreServicesSection } from "@/components/CoreServicesSection";
import { WhyFocusSection } from "@/components/WhyFocusSection";
import { SoftwareSuiteSection } from "@/components/SoftwareSuiteSection";
import { EnterpriseBento } from "@/components/EnterpriseBento";
import { AboutSection } from "@/components/AboutSection";
import { WaveHeroBackdrop } from "@/components/WaveHeroBackdrop";
import {
  ContactModal,
  ExecutiveFooter,
  FloatingDeskButton,
  GrowthCTA,
} from "@/components/ExecutiveFooter";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState("Software Demo Request");
  const reducedMotion = useReducedMotion();

  const openContact = (preset = "Software Demo Request") => {
    setContactPreset(preset);
    setContactOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenContact={openContact} />

      <main>
        <section className="home-hero relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-20 lg:pt-40">
          <WaveHeroBackdrop />

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-4 lg:px-8">
            <div className="relative z-10 max-w-3xl">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.45 }}
                className="mb-5 inline-flex max-w-full items-center gap-2 rounded-lg border border-brand-pink/30 bg-white/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#9B286F] shadow-sm backdrop-blur-md sm:mb-6 sm:px-3.5 sm:py-2 sm:tracking-[0.18em]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-pink" />
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-pink" />
                <span className="leading-tight">Focus Hub 360 · enterprise technology</span>
              </motion.div>

              <motion.h1
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.06 }}
                className="max-w-[18ch] text-[38px] font-medium leading-[1.02] tracking-[-0.055em] text-brand-navy sm:text-[54px] md:text-[72px] lg:text-[64px] xl:text-[72px] 2xl:text-[84px]"
              >
                All business on
                <span className="brand-spectrum mt-1.5 block bg-clip-text text-transparent sm:mt-2 sm:whitespace-nowrap">
                  one platform.
                </span>
              </motion.h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.14 }}
                className="mt-5 max-w-xl text-[15px] font-medium leading-7 text-slate-600 sm:mt-6 md:text-lg md:leading-8"
              >
                14 integrated platforms for AI audits, automotive, e-commerce, industrial vision,
                HRMS, School ERP, and Pawn Billing SaaS.
              </motion.p>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.22 }}
                className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row"
              >
                <motion.div
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/projects"
                    className="brand-button-gradient inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-lg px-6 text-sm font-bold text-brand-primary-ink shadow-lg shadow-blue-600/20 transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 sm:w-auto"
                  >
                    Explore All 14 Projects
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  className="w-full sm:w-auto"
                >
                  <a
                    href="#software"
                    className="inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-lg border border-slate-200 bg-white/90 px-6 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 sm:w-auto"
                  >
                    <PlayCircle className="h-4 w-4 text-brand-cyan" />
                    Explore capabilities
                  </a>
                </motion.div>
              </motion.div>

            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: 28, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.16 }}
              className="relative z-0 mt-2 flex items-center justify-center lg:mt-0 lg:-mr-20 lg:ml-[-2rem] lg:justify-end"
            >
              <Image
                src="/hero-dashboard.png"
                alt="Focus Hub 360 business dashboard illustration"
                width={1100}
                height={700}
                priority
                className="h-auto w-full max-w-[520px] object-contain drop-shadow-[0_24px_36px_rgba(37,99,235,0.18)] sm:max-w-[600px] lg:max-w-[680px]"
              />
            </motion.div>

          </div>
        </section>

        <CoreServicesSection />
        <AboutSection />
        <WhyFocusSection />

        {/* ═══ CURVED APP ICON GRID (Each icon opens its own dedicated full page) ═══ */}
        <SoftwareSuiteSection />

        {/* Temporarily hidden; restore the productivity showcase when needed. */}
        {/* <ProductivityShowcase /> */}

        {/* ═══ ENTERPRISE SOFTWARE BENTO + GLOBAL MOSAIC (Odoo screenshot 7-8) ═══ */}
        <EnterpriseBento onOpenContact={openContact} />

        {/* ═══ UNLEASH YOUR GROWTH POTENTIAL CTA (Odoo screenshot 9) ═══ */}
        <GrowthCTA onOpenContact={openContact} />
      </main>

      {/* ═══ EXECUTIVE FOOTER (Exact match to fe-3-d.vercel.app screenshot 11) ═══ */}
      <ExecutiveFooter onOpenContact={openContact} />

      {/* Floating Executive Desk Widget */}
      <FloatingDeskButton onClick={() => openContact("Direct Executive Desk")} />

      {/* Interactive Frontend Inquiry Modal */}
      <ContactModal
        open={contactOpen}
        presetSubject={contactPreset}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
