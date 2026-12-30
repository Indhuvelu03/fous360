"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import type { SoftwareProduct } from "@/data/focusData";
import { getProjectTheme } from "@/data/projectThemes";
import { Navbar } from "./Navbar";
import { AppIcon, HighlightBrush } from "./BrandAssets";
import { ContactModal, ExecutiveFooter, FloatingDeskButton } from "./ExecutiveFooter";
import { MotifIcon } from "./ProjectDomainVisual";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.08,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.48, ease: EASE_OUT_EXPO },
  },
};

const PROJECT_HERO_IMAGES: Record<string, string> = {
  "autoaudit-ai": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=85",
  revelo: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&crop=right&w=1800&q=85",
  "pas-parts-audit": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85",
  qualitylens: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85",
  "3rdeye": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&crop=right&w=1800&q=85",
  "multi-brand-ecommerce": "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1800&q=85",
  "school-management": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=85",
  "pawn-billing": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=85",
  "focus-hrms-ai": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
  "focus-hrm-core": "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=85",
  "grove-ecommerce": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85",
  "ops-honda-eqms": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1800&q=85",
  "ib-survey": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1800&q=85",
  "quality-inspection-portal": "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1800&q=85",
};

const PROJECT_OVERVIEW_IMAGES: Record<string, string> = {
  "autoaudit-ai": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
  revelo: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85",
  "pas-parts-audit": "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
  qualitylens: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
  "3rdeye": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
  "multi-brand-ecommerce": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
  "school-management": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85",
  "pawn-billing": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
  "focus-hrms-ai": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
  "focus-hrm-core": "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
  "grove-ecommerce": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
  "ops-honda-eqms": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85",
  "ib-survey": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
  "quality-inspection-portal": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
};

function HighlightedTitle({
  title,
  reducedMotion,
}: {
  title: string;
  reducedMotion: boolean;
}) {
  const words = title.trim().split(" ");
  if (words.length < 2) return <>{title}</>;
  const lastWord = words.pop();
  return (
    <>
      {words.join(" ")}{" "}
      <span className="text-brand-blue">
        <span className="relative inline-block">
          <span className="relative z-10">{lastWord}</span>
          <motion.span
            aria-hidden="true"
            initial={reducedMotion ? false : { opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }
            }
            className="absolute -bottom-1 left-0 z-0 block h-2.5 w-full origin-left"
          >
            <HighlightBrush className="h-full w-full" />
          </motion.span>
        </span>
      </span>
    </>
  );
}

export function ProjectDetailView({ product }: { product: SoftwareProduct }) {
  const theme = getProjectTheme(product.id);
  const reducedMotion = useReducedMotion() ?? false;
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState(`Demo Request: ${product.name}`);

  const overviewBandRef = useRef<HTMLElement>(null);
  const { scrollYProgress: overviewProgress } = useScroll({
    target: overviewBandRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(overviewProgress, [0, 1], reducedMotion ? [0, 0] : [28, -28]);
  const imageScale = useTransform(
    overviewProgress,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [1.06, 1, 1.04]
  );

  const openContact = (preset = `Demo Request: ${product.name}`) => {
    setContactPreset(preset);
    setContactOpen(true);
  };

  const heroImage = PROJECT_HERO_IMAGES[product.id] ?? PROJECT_HERO_IMAGES["autoaudit-ai"];
  const overviewImage =
    PROJECT_OVERVIEW_IMAGES[product.id] ?? PROJECT_OVERVIEW_IMAGES["pas-parts-audit"];

  return (
    <div className="min-h-screen text-slate-900" style={{ backgroundColor: "#f6fbff" }}>
      <main className="overflow-x-clip">
        {/* Hero Banner */}
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <motion.section
            data-project-id={product.id}
            id="overview"
            variants={reveal}
            initial={reducedMotion ? false : "hidden"}
            animate="show"
            style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: "right center" }}
            className="relative overflow-hidden rounded-[1.5rem] bg-cover bg-center p-6 shadow-[0_18px_60px_-34px_rgba(15,36,70,.35)] ring-1 ring-slate-200/80 sm:p-9"
          >
            <Navbar onOpenContact={openContact} fixed />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/80 md:bg-gradient-to-r md:from-white md:via-white/90 md:to-white/20" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cyan-50/50 via-transparent to-transparent" />
            <div className="relative grid gap-8 xl:grid-cols-2 xl:items-center">
              <div className="max-w-2xl">
                <div className="section-kicker section-kicker-pink mb-5 sm:mb-6">
                  <MotifIcon name={theme.motifs[0]} className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="leading-tight">{theme.eyebrow}</span>
                </div>
                <h1 className="max-w-[24ch] text-[34px] font-medium leading-[1.04] tracking-[-.045em] text-brand-navy sm:text-[52px] md:text-[72px] md:leading-[0.98] md:tracking-[-.065em] lg:text-[64px] xl:text-[72px] 2xl:text-[84px]">
                  {product.id === "quality-inspection-portal" ? (
                    <>
                      Quality Inspection
                      <br />
                      Portal
                    </>
                  ) : (
                    product.name
                  )}
                </h1>
                <p className="mt-4 max-w-xl text-[15px] font-medium leading-6 text-slate-700 sm:mt-6 sm:text-base sm:leading-7 sm:text-slate-600 md:text-lg md:leading-8">
                  <span className="sm:hidden">{product.tagline}</span>
                  <span className="hidden sm:inline">{product.description}</span>
                </p>
                <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:flex-wrap">
                  {product.liveUrls[0] ? (
                    <motion.a
                      whileHover={reducedMotion ? undefined : { y: -2 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      href={product.liveUrls[0].url}
                      target="_blank"
                      rel="noreferrer"
                      className="brand-button-gradient inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg px-5 text-sm font-bold text-brand-primary-ink shadow-lg shadow-blue-600/20 transition-[filter] hover:brightness-95 sm:min-h-14 sm:w-auto sm:gap-3 sm:px-6"
                    >
                      Open platform <ExternalLink className="h-4 w-4" />
                    </motion.a>
                  ) : (
                    <motion.button
                      whileHover={reducedMotion ? undefined : { y: -2 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      onClick={() => openContact(`Access / Demo: ${product.name}`)}
                      className="brand-button-gradient inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold text-brand-primary-ink shadow-lg shadow-blue-600/20 transition-[filter] hover:brightness-95 sm:min-h-14 sm:w-auto sm:px-6"
                    >
                      Open platform <ExternalLink className="h-4 w-4" />
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    onClick={() => openContact(`Walkthrough: ${product.name}`)}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-brand-cyan bg-white/95 px-5 text-sm font-bold text-brand-blue hover:bg-cyan-50 sm:min-h-14 sm:w-auto sm:px-6"
                  >
                    Request guided demo <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* 01 — Project Overview */}
        <section
          ref={overviewBandRef}
          id="features"
          className="relative overflow-hidden py-14 sm:py-24 lg:py-28"
          style={{
            background:
              "radial-gradient(circle at 88% 15%, rgba(32, 200, 226, 0.10), transparent 36%), #ffffff",
          }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <motion.div
                variants={reveal}
                initial={reducedMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: false, amount: 0.15 }}
                className="lg:col-span-7"
              >
                <SectionBadge number="01" label="Project Overview" />
                <h2 className="section-title text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                  <HighlightedTitle
                    title={theme.storyTitle || `What ${product.shortName} solves`}
                    reducedMotion={reducedMotion}
                  />
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                  {product.description}
                </p>

                <motion.div
                  variants={staggerContainer}
                  initial={reducedMotion ? false : "hidden"}
                  whileInView="show"
                  viewport={{ once: false, amount: 0.15 }}
                  className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4"
                >
                  {product.highlights.slice(0, 3).map((item, idx) => {
                    const accentColors = [
                      "var(--brand-blue)",
                      "var(--brand-cyan)",
                      "var(--brand-pink)",
                    ];
                    const accent = accentColors[idx % accentColors.length];

                    return (
                      <motion.div
                        key={item.label}
                        variants={staggerItem}
                        whileHover={reducedMotion ? undefined : { y: -4 }}
                        className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-[#f7fbff] px-4 py-3.5 shadow-sm transition-shadow hover:shadow-md sm:flex-col sm:items-start sm:gap-3 sm:px-5 sm:py-4"
                      >
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accent} 12%, white)`,
                            borderColor: `color-mix(in srgb, ${accent} 28%, white)`,
                            color: accent,
                          }}
                        >
                          <MotifIcon
                            name={theme.motifs[idx] ?? theme.motifs[0]}
                            className="h-5 w-5"
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-base font-bold text-brand-navy sm:mt-1 sm:text-lg">
                            {item.value}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>

              <motion.div
                variants={reveal}
                initial={reducedMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: false, amount: 0.15 }}
                className="lg:col-span-5"
              >
                <motion.div
                  style={{ y: imageY }}
                  className="group relative h-[320px] overflow-hidden rounded-3xl border border-brand-cyan/25 bg-slate-100 shadow-[0_26px_70px_-34px_rgba(6,26,58,0.28)] sm:h-[380px]"
                >
                  <motion.div style={{ scale: imageScale }} className="absolute inset-0">
                    <Image
                      src={overviewImage}
                      alt={`${product.name} platform showcase`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </motion.div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-brand-navy/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-white/92 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-navy shadow-sm backdrop-blur-md">
                      <AppIcon iconKey={product.iconKey} className="h-4 w-4" />
                      {product.shortName}
                    </span>
                    <span className="rounded-lg bg-white/92 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-blue shadow-sm backdrop-blur-md">
                      {product.saasStatus}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                      Core Capability
                    </p>
                    <p className="mt-1 text-base font-semibold leading-snug sm:text-lg">
                      {product.tagline}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              variants={staggerContainer}
              initial={reducedMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: false, amount: 0.15 }}
              className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            >
              {product.modules.slice(0, 6).map((module) => (
                <motion.div
                  key={module}
                  variants={staggerItem}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-[#f7fbff] px-6 py-5 shadow-xs transition-all duration-300 hover:border-brand-cyan/45 hover:bg-cyan-50/45 hover:shadow-[0_18px_40px_-28px_rgba(6,26,58,0.28)]"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-cyan/15 text-brand-cyan transition-transform duration-300 group-hover:scale-110">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <span className="pt-1 text-sm font-semibold leading-6 text-slate-800 sm:text-[15px]">
                    {module}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 02 — Workflow */}
        <section
          id="workflow"
          className="relative overflow-hidden py-14 sm:py-24 lg:py-28"
          style={{
            background:
              "radial-gradient(circle at 12% 20%, rgba(233, 64, 173, 0.06), transparent 34%), radial-gradient(circle at 86% 80%, rgba(32, 200, 226, 0.12), transparent 36%), #eef8fc",
          }}
        >
          {!reducedMotion && (
            <>
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, 32, 0], y: [0, -18, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl"
              />
              <motion.span
                aria-hidden="true"
                animate={{ x: [0, -28, 0], y: [0, 20, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-brand-pink/10 blur-3xl"
              />
            </>
          )}

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={reveal}
              initial={reducedMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: false, amount: 0.15 }}
              className="max-w-3xl"
            >
              <SectionBadge number="02" label="Workflow" />
              <h2 className="section-title text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                <HighlightedTitle
                  title="From request to operational result"
                  reducedMotion={reducedMotion}
                />
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                {theme.storySubtitle || product.tagline}
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial={reducedMotion ? false : "hidden"}
              whileInView="show"
              viewport={{ once: false, amount: 0.15 }}
              className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
            >
              {theme.storySteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  variants={staggerItem}
                  whileHover={reducedMotion ? undefined : { y: -6 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-cyan-200/60 bg-white p-7 shadow-[0_18px_46px_-30px_rgba(6,26,58,0.22)] transition-shadow duration-300 hover:border-brand-cyan/60 hover:shadow-[0_26px_54px_-28px_rgba(6,26,58,0.3)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-pink transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-brand-pink/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-pink">
                      0{index + 1}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-cyan/12 text-brand-cyan transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <MotifIcon name={step.icon} className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-semibold leading-snug text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.detail}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 03 — Technology & Access */}
        <section
          id="technology"
          className="relative overflow-hidden py-14 sm:py-24 lg:py-28"
          style={{
            background:
              "radial-gradient(circle at 82% 18%, rgba(136, 123, 207, 0.08), transparent 34%), #ffffff",
          }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <motion.div
                variants={reveal}
                initial={reducedMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: false, amount: 0.15 }}
                className="lg:col-span-5"
              >
                <SectionBadge number="03" label="Technology & Access" />
                <h2 className="section-title text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                  <HighlightedTitle
                    title="Built for dependable operations"
                    reducedMotion={reducedMotion}
                  />
                </h2>
                <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
                  {product.saasDetails}
                </p>
                {(product.techStack?.length ?? 0) > 0 && (
                  <motion.div
                    variants={staggerContainer}
                    initial={reducedMotion ? false : "hidden"}
                    whileInView="show"
                    viewport={{ once: false, amount: 0.15 }}
                    className="mt-8 flex flex-wrap gap-2.5"
                  >
                    {(product.techStack || []).map((tech) => (
                      <motion.span
                        key={tech}
                        variants={staggerItem}
                        whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
                        className="rounded-lg border border-slate-200/80 bg-[#f6fbff] px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-brand-cyan/50 hover:text-brand-blue"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                )}
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial={reducedMotion ? false : "hidden"}
                whileInView="show"
                viewport={{ once: false, amount: 0.15 }}
                className="grid gap-6 sm:grid-cols-2 lg:col-span-7"
              >
                <InfoCard
                  icon={<Users className="h-5 w-5 text-brand-blue" />}
                  title="Intended users"
                  items={product.intendedUsers}
                  surface="#f3f9ff"
                  reducedMotion={reducedMotion}
                />
                <InfoCard
                  icon={<Layers className="h-5 w-5 text-brand-pink" />}
                  title="Target sectors"
                  items={product.sectors}
                  surface="#fdf5fa"
                  reducedMotion={reducedMotion}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 04 — Key Impact */}
        <section
          id="impact"
          className="relative overflow-hidden py-14 sm:py-24 lg:py-28"
          style={{
            background:
              "radial-gradient(circle at 80% 30%, rgba(152, 200, 148, 0.22), transparent 38%), radial-gradient(circle at 12% 75%, rgba(32, 200, 226, 0.14), transparent 36%), #f2fbf7",
          }}
        >
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute right-[8%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-cyan/20 blur-3xl"
            />
          )}

          <motion.div
            variants={reveal}
            initial={reducedMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: false, amount: 0.15 }}
            className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          >
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
              <div>
                <SectionBadge number="04" label="Key Impact" />
                <h2 className="section-title text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                  <HighlightedTitle
                    title="Make the next decision with confidence."
                    reducedMotion={reducedMotion}
                  />
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                  {product.availability}
                </p>
              </div>
              <motion.button
                whileHover={reducedMotion ? undefined : { y: -3, scale: 1.02 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => openContact(`Access / Demo: ${product.name}`)}
                className="brand-button-gradient inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-lg px-7 text-sm font-bold text-brand-primary-ink shadow-lg shadow-cyan-600/20 transition-[filter] hover:brightness-95"
              >
                Talk to project team <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        </section>
      </main>

      <ExecutiveFooter onOpenContact={openContact} />
      <FloatingDeskButton onClick={() => openContact(`Inquiry: ${product.name}`)} />
      <ContactModal
        open={contactOpen}
        presetSubject={contactPreset}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

function SectionBadge({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-kicker section-kicker-pink mb-6">
      <span className="h-2 w-2 rounded-full bg-brand-pink" />
      <Sparkles className="h-3.5 w-3.5 text-brand-pink" aria-hidden="true" />
      <span>{number}</span>
      <span className="h-3 w-px bg-brand-pink/30" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  items,
  surface,
  reducedMotion,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  surface: string;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      className="rounded-2xl border border-slate-200/80 p-7 shadow-xs transition-shadow duration-300 hover:shadow-[0_20px_48px_-30px_rgba(6,26,58,0.28)]"
      style={{ backgroundColor: surface }}
    >
      <div className="flex items-center gap-3 text-base font-bold text-brand-navy">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm">
          {icon}
        </span>
        {title}
      </div>
      <ul className="mt-6 space-y-3.5">
        {items.slice(0, 4).map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
            <Check className="mt-1 h-4 w-4 shrink-0 text-brand-cyan" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
