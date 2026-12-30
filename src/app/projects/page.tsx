"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, Layers } from "lucide-react";
import {
  SOFTWARE_SUITE,
  type ProductFilter,
} from "@/data/focusData";
import { Navbar } from "@/components/Navbar";
import {
  ContactModal,
  ExecutiveFooter,
  FloatingDeskButton,
} from "@/components/ExecutiveFooter";
import { CinematicCard3D } from "@/components/CinematicCard3D";

const FILTER_DEFS: { id: ProductFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "saas", label: "SaaS & Multi-Tenant" },
  { id: "ai", label: "AI & Computer Vision" },
  { id: "ecommerce", label: "E-Commerce & Auto" },
  { id: "enterprise", label: "Enterprise & Client" },
];

const PROJECT_IMAGES = [
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85",
];

export default function ProjectsDirectoryPage() {
  const [filter, setFilter] = useState<ProductFilter>("all");
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState("Portfolio Inquiry");

  const openContact = (preset = "Portfolio Inquiry") => {
    setContactPreset(preset);
    setContactOpen(true);
  };

  const visible =
    filter === "all"
      ? SOFTWARE_SUITE
      : SOFTWARE_SUITE.filter((item) => item.filters.includes(filter));

  return (
    <div className="min-h-screen bg-[#f7fafc] text-slate-900 flex flex-col">
      <Navbar onOpenContact={openContact} />

      <main className="section-theme theme-projects !overflow-visible flex-1 pt-28 pb-16 sm:pt-36 sm:pb-28 md:pb-44">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="relative mx-auto mb-12 grid max-w-7xl gap-8 sm:mb-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-cyan/10 blur-3xl" />
            <div className="relative">
              <div className="section-kicker section-kicker-pink mb-6">
                <Layers className="h-3.5 w-3.5 text-brand-cyan" />
                Focus software suite
              </div>
              <h1 className="section-title text-4xl font-medium leading-[1.02] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                Explore our
                <span className="brand-spectrum mt-2 block bg-clip-text text-transparent">
                  software portfolio.
                </span>
              </h1>
            </div>
            <p className="relative max-w-xl text-sm font-medium leading-7 text-slate-600 sm:text-lg lg:pb-2">
              Browse <span className="font-bold text-brand-blue">{SOFTWARE_SUITE.length} connected projects</span> built for real operations, then open any project for its full details.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="core-services-track -mx-4 mb-8 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-12 sm:flex-wrap sm:justify-end sm:overflow-visible sm:px-0 sm:pb-0">
            {FILTER_DEFS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:px-4 sm:py-2 sm:text-sm ${
                    active
                      ? "brand-button-gradient text-brand-primary-ink shadow-md"
                      : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200/80"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Project Dossier Cards Grid with 60fps 3D spring tilt */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
            {visible.map((product, idx) => {
              const bentoOffset = idx % 2 === 1 ? "md:translate-y-24" : "";
              const projectImage = PROJECT_IMAGES[idx % PROJECT_IMAGES.length];

              return (
              <motion.div
                key={`${filter}-${product.id}`}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.48,
                  delay: (idx % 2) * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={bentoOffset}
              >
                <CinematicCard3D
                  intensity={7}
                  glareColor={`${product.color}22`}
                  borderRadius="2%"
                  className="group transform-gpu overflow-hidden rounded-[2%] bg-[#f8fbff] shadow-[0_22px_60px_-30px_rgba(6,26,58,0.22)] transition-all duration-500 ease-out hover:scale-[1.025] hover:shadow-[0_30px_70px_-28px_rgba(6,26,58,0.28)]"
                >
                <div className="grid min-h-0 grid-cols-1 md:min-h-[700px]">
                  <div
                    role="img"
                    aria-label={`${product.name} project preview`}
                    className="relative min-h-[200px] bg-cover bg-center sm:min-h-[430px]"
                    style={{ backgroundImage: `url(${projectImage})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-white/10" />
                    <div className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-blue shadow-sm sm:bottom-5 sm:left-5 sm:px-3 sm:py-1.5">
                      {product.saasStatus}
                    </div>
                    <span className="absolute right-3 top-3 rounded-md bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-slate-500 sm:right-5 sm:top-5 sm:px-3 sm:py-1.5">
                      CASE ID // {product.id.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex flex-col justify-center p-5 sm:pb-12 sm:pl-8 sm:pr-8 sm:pt-10">
                    <h2 className="text-xl font-semibold leading-tight tracking-[-0.04em] text-brand-navy sm:mt-5 sm:text-3xl">{product.name}</h2>
                    <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                      {product.modules.slice(0, 3).map((module) => (
                        <li key={module} className="flex items-start gap-2 text-xs font-medium leading-5 text-slate-800 sm:text-sm">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: product.color }} />
                          <span>{module}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                      <Link href={`/projects/${product.id}`} className="brand-button-gradient inline-flex items-center gap-2 rounded-md px-3.5 py-2.5 text-xs font-bold text-brand-primary-ink shadow-sm">
                        Project overview <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {product.liveUrls[0] ? (
                        <a href={product.liveUrls[0].url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-white/80 bg-white/45 px-3 py-2.5 text-xs font-bold text-brand-blue">
                          Live <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
                </CinematicCard3D>
              </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      <ExecutiveFooter onOpenContact={openContact} />
      <FloatingDeskButton onClick={() => openContact("Portfolio Inquiry")} />
      <ContactModal
        open={contactOpen}
        presetSubject={contactPreset}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
