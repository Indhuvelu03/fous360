"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Globe2,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const BENTO_CARDS = [
  {
    id: "modular",
    title: "Modular architecture",
    body: "Start with the software you need today — AutoAudit AI, ReVelo, PAS, QualityLens, 3rd Eye, Multi-Brand E-Commerce, School ERP, or Pawn Billing SaaS — and expand seamlessly.",
    bullets: [
      "Core Suite: Rapid cloud deployment with zero disruption.",
      "Enterprise: Tailored workflows, integrations & dedicated engineering support.",
    ],
    cta: "Explore Modules",
    href: "#software",
    icon: Layers,
    accent: "var(--brand-green)",
  },
  {
    id: "ownership",
    title: "No vendor lock-in",
    body: "Clean, transparent engineering foundations mean you always own your operational records, audit evidence, and workflows — hosted on cloud or your preferred infrastructure.",
    bullets: [
      "Structured exports, clean REST APIs & role-based governance.",
      "Flexible deployment across UAE, India, Australia & hybrid environments.",
    ],
    cta: "Talk to Architects",
    href: "#contact",
    icon: Lock,
    accent: "var(--brand-cyan)",
  },
  {
    id: "governance",
    title: "Security & governance",
    body: "Built by auditing and engineering specialists — every checklist, approval chain, and checkpoint inside Focus software maintains full traceability.",
    bullets: [
      "Role-scoped dashboards & immutable audit logs.",
      "Aligned with automotive OEM & institutional standards.",
    ],
    cta: "See 3D Stage",
    href: "#stage-3d",
    icon: ShieldCheck,
    accent: "var(--brand-pink)",
  },
  {
    id: "regions",
    title: "Multi-country ready",
    body: "Engineered across Dubai, India, and Australia to support diverse teams, regional compliance practices, and distributed field operations seamlessly.",
    bullets: [
      "Active presence across UAE, India, Australia, GCC & ASEAN.",
      "Responsive mobile-first UI for both field & executive desks.",
    ],
    cta: "View Global Hubs",
    href: "#global",
    icon: Globe2,
    accent: "var(--brand-yellow)",
  },
];

const MODULE_NAMES = [
  "AutoAudit AI",
  "ReVelo",
  "PAS",
  "QualityLens",
  "3rd Eye",
  "Multi-Brand E-Commerce",
  "School ERP",
  "Pawn Billing SaaS",
];

const MODULE_COLORS = [
  "var(--brand-yellow)",
  "var(--brand-cyan)",
  "var(--brand-pink)",
  "var(--brand-blue)",
  "var(--brand-green)",
  "var(--brand-cyan)",
  "var(--brand-pink)",
  "var(--brand-yellow)",
];

function FeatureVisual({
  featureId,
  reducedMotion,
}: {
  featureId: string;
  reducedMotion: boolean;
}) {
  if (featureId === "modular") {
    return (
      <div className="grid w-full grid-cols-2 gap-2 sm:gap-3">
        {MODULE_NAMES.map((name, index) => (
          <motion.div
            key={name}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.32, delay: reducedMotion ? 0 : index * 0.1 }}
            className="flex min-h-10 items-center gap-2 rounded-[5%] border border-white/70 px-3 py-2 text-xs font-semibold leading-snug text-brand-primary-ink shadow-sm sm:min-h-14 sm:gap-2.5 sm:px-3 sm:py-2.5"
            style={{
              backgroundColor: `color-mix(in srgb, ${MODULE_COLORS[index]} 18%, white)`,
            }}
          >
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: MODULE_COLORS[index] }} />
            <span>{name}</span>
          </motion.div>
        ))}
      </div>
    );
  }

  if (featureId === "ownership") {
    return (
      <div className="w-full space-y-2 sm:space-y-3">
        {["Operational records", "Audit evidence", "Workflows"].map((label, index) => (
          <div
            key={label}
            className="relative flex items-center justify-between gap-2.5 overflow-hidden rounded-[5%] border border-slate-200 bg-white/80 px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3.5"
          >
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-brand-cyan/20 to-transparent"
                animate={{ x: ["-130%", "430%"] }}
                transition={{
                  duration: 2.2,
                  delay: index * 0.3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
            <span className="relative z-10 text-sm font-medium text-slate-700">{label}</span>
            <ArrowRight aria-hidden="true" className="relative z-10 h-4 w-4 shrink-0 text-brand-cyan" />
            <span className="relative z-10 text-xs font-semibold text-brand-blue">
              Your infrastructure
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (featureId === "governance") {
    const steps = [
      { label: "Checklist", icon: ClipboardCheck },
      { label: "Approval chain", icon: GitBranch },
      { label: "Checkpoint", icon: ShieldCheck },
    ];

    return (
      <div className="w-full space-y-2 sm:space-y-3">
        {steps.map((step, index) => (
          <motion.div
            key={step.label}
            initial={reducedMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.18 }}
            className="flex items-center gap-3 rounded-[5%] border border-slate-200 bg-white/80 px-3.5 py-2.5 sm:px-4 sm:py-3.5"
          >
            <step.icon aria-hidden="true" className="h-4.5 w-4.5 text-brand-pink sm:h-5 sm:w-5" />
            <span className="flex-1 text-sm font-semibold text-slate-700">{step.label}</span>
            {reducedMotion ? (
              <Check aria-hidden="true" className="h-4 w-4 text-brand-green" />
            ) : (
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.18 + 0.16, duration: 0.18 }}
              >
                <Check aria-hidden="true" className="h-4 w-4 text-brand-green" />
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>
    );
  }

  const regions = [
    { short: "UAE", label: "United Arab Emirates", color: "var(--brand-cyan)" },
    { short: "IN", label: "India", color: "var(--brand-yellow)" },
    { short: "AU", label: "Australia", color: "var(--brand-pink)" },
    { short: "GCC", label: "GCC", color: "var(--brand-blue)" },
    { short: "ASEAN", label: "ASEAN", color: "var(--brand-green)" },
  ];

  return (
    <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
      {regions.map((region, index) => (
        <div key={region.short} className="flex flex-col items-center gap-1.5 text-center sm:gap-2">
          <span className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-[9px] font-bold text-brand-navy sm:h-14 sm:w-14 sm:text-[10px]">
            {!reducedMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border"
                style={{ borderColor: region.color }}
                animate={{ scale: [1, 1.42], opacity: [0.65, 0] }}
                transition={{
                  duration: 1.8,
                  delay: index * 0.2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            )}
            <span style={{ color: region.color }}>{region.short}</span>
          </span>
          <span className="hidden text-[10px] leading-4 text-slate-600 sm:block">{region.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Geometric mosaic tiles echoing Odoo screenshot 8 without external broken photos */
const MOSAIC_TILES = [
  { shape: "rounded-tr-[2.5rem] rounded-bl-[2.5rem]", bg: "bg-brand-cyan/28", label: "UAE", accent: "text-brand-blue" },
  { shape: "rounded-full", bg: "bg-brand-blue", label: "OEM", accent: "text-white" },
  { shape: "rounded-tl-[2.5rem] rounded-br-[2.5rem]", bg: "bg-brand-cyan/30", label: "IN", accent: "text-brand-primary-ink" },
  { shape: "rounded-2xl", bg: "bg-slate-200/85", label: "", accent: "" },
  { shape: "rounded-full", bg: "bg-brand-yellow/38", label: "GCC", accent: "text-amber-900" },
  { shape: "rounded-tr-[2.5rem]", bg: "bg-brand-pink/30", label: "AU", accent: "text-[#9B286F]" },
  { shape: "rounded-full", bg: "bg-brand-green/45", label: "3D", accent: "text-brand-navy" },
  { shape: "rounded-bl-[2.5rem]", bg: "bg-brand-pink/28", label: "IT", accent: "text-[#9B286F]" },
  { shape: "rounded-2xl", bg: "bg-brand-cyan/28", label: "ESG", accent: "text-brand-blue" },
  { shape: "rounded-full", bg: "bg-slate-200/90", label: "", accent: "" },
  { shape: "rounded-tr-[2.5rem] rounded-bl-[2.5rem]", bg: "bg-brand-pink/42", label: "QMS", accent: "text-brand-primary-ink" },
  { shape: "rounded-full", bg: "bg-brand-cyan/32", label: "ERP", accent: "text-brand-primary-ink" },
  { shape: "rounded-tl-[2.5rem]", bg: "bg-slate-200/85", label: "", accent: "" },
  { shape: "rounded-2xl", bg: "bg-brand-yellow/35", label: "API", accent: "text-amber-900" },
  { shape: "rounded-full", bg: "bg-brand-cyan/55", label: "500+", accent: "text-brand-primary-ink" },
  { shape: "rounded-br-[2.5rem]", bg: "bg-brand-blue/22", label: "BI", accent: "text-brand-blue" },
  { shape: "rounded-full", bg: "bg-slate-300/70", label: "", accent: "" },
  { shape: "rounded-tr-[2.5rem]", bg: "bg-brand-blue/48", label: "18Y", accent: "text-brand-navy" },
  { shape: "rounded-2xl", bg: "bg-slate-200/85", label: "", accent: "" },
  { shape: "rounded-tl-[2.5rem] rounded-br-[2.5rem]", bg: "bg-brand-green/42", label: "ASEAN", accent: "text-brand-navy" },
];

export function EnterpriseBento({
  onOpenContact,
}: {
  onOpenContact: (preset?: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const reducedMotion = useReducedMotion() ?? false;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeCard = BENTO_CARDS[activeIndex];

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % BENTO_CARDS.length);
    }, 6000);

    return () => window.clearTimeout(timeoutId);
  }, [activeIndex, timerResetKey]);

  const selectTab = (index: number, focus = false) => {
    setActiveIndex(index);
    setTimerResetKey((key) => key + 1);
    if (focus) tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % BENTO_CARDS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + BENTO_CARDS.length) % BENTO_CARDS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = BENTO_CARDS.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      selectTab(nextIndex, true);
    }
  };

  return (
    <>
      {/* Interactive SaaS foundations showcase */}
      <section
        className="section-theme theme-saas relative overflow-hidden py-14 transition-[background] duration-700 sm:py-20 lg:py-28"
        style={{
          background: `linear-gradient(135deg, color-mix(in srgb, ${activeCard.accent} 3%, #f8fbff), color-mix(in srgb, ${activeCard.accent} 7%, #f8fbff))`,
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:gap-8 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-12 lg:px-8">
          <div>
            <span className="section-kicker section-kicker-pink mb-4 sm:mb-5">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              SaaS foundations
            </span>
            <h2 className="section-title mb-5 text-3xl font-semibold leading-tight tracking-[-0.05em] sm:mb-8 sm:text-5xl">
              Built to grow
              <span className="block text-brand-blue">with you</span>
            </h2>

            <div
              role="tablist"
              aria-label="Enterprise platform advantages"
              aria-orientation="vertical"
              className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-2"
            >
              {BENTO_CARDS.map((card, index) => {
                const isActive = index === activeIndex;
                const Icon = card.icon;

                return (
                  <motion.button
                    key={card.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    id={`enterprise-feature-tab-${card.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="enterprise-feature-panel"
                    tabIndex={isActive ? 0 : -1}
                    initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.42,
                      delay: reducedMotion ? 0 : index * 0.11,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => selectTab(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`relative w-full overflow-hidden rounded-[5%] border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 sm:px-4 sm:py-3.5 lg:px-5 ${
                      isActive
                        ? "border-brand-blue/20 bg-white shadow-sm"
                        : "border-transparent bg-white/45 hover:border-slate-200 hover:bg-white/75"
                    }`}
                  >
                    <span className="flex items-center gap-2 sm:gap-3">
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-[5%] sm:h-10 sm:w-10"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${card.accent} 14%, white)`,
                          color: card.accent,
                        }}
                      >
                        <Icon aria-hidden="true" className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                      </span>
                      <span className="flex-1 text-xs font-semibold leading-tight text-brand-navy sm:text-sm lg:text-base">
                        {card.title}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`hidden h-4 w-4 shrink-0 transition-transform sm:block ${
                          isActive ? "translate-x-0 text-brand-blue" : "-translate-x-1 text-slate-400"
                        }`}
                      />
                    </span>
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-slate-200/70">
                      {isActive &&
                        (reducedMotion ? (
                          <span className="block h-full w-full" style={{ backgroundColor: card.accent }} />
                        ) : (
                          <motion.span
                            key={`${card.id}-${timerResetKey}`}
                            className="block h-full origin-left"
                            style={{ backgroundColor: card.accent }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 6, ease: "linear" }}
                          />
                        ))}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCard.id}
              id="enterprise-feature-panel"
              role="tabpanel"
              aria-labelledby={`enterprise-feature-tab-${activeCard.id}`}
              tabIndex={0}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.24 }}
              className="grid min-h-0 grid-cols-1 gap-5 overflow-hidden rounded-[5%] border p-5 shadow-[0_28px_80px_-28px_rgba(6,26,58,0.18)] sm:gap-8 sm:p-8 lg:min-h-[520px] lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-10 lg:p-10"
              style={{
                background: `linear-gradient(135deg, color-mix(in srgb, ${activeCard.accent} 10%, white), color-mix(in srgb, ${activeCard.accent} 22%, white))`,
                borderColor: `color-mix(in srgb, ${activeCard.accent} 34%, white)`,
              }}
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-9 w-9 place-items-center rounded-[5%] sm:h-11 sm:w-11"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${activeCard.accent} 14%, white)`,
                      color: activeCard.accent,
                    }}
                  >
                    <activeCard.icon aria-hidden="true" className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                    Foundation 0{activeIndex + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-brand-navy sm:mt-7 sm:text-3xl">
                  {activeCard.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 sm:mt-4 sm:text-base sm:leading-7">
                  {activeCard.body}
                </p>

                <ul className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
                  {activeCard.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700 sm:gap-3">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0"
                        style={{ color: activeCard.accent }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 sm:pt-8">
                  {activeCard.href === "#contact" ? (
                    <button
                      type="button"
                      onClick={() => onOpenContact("Architecture Consultation")}
                      className="brand-button-gradient inline-flex w-full items-center justify-center gap-2 rounded-[5%] px-5 py-3 text-sm font-semibold text-brand-primary-ink shadow-sm transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 sm:w-auto"
                    >
                      {activeCard.cta}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  ) : (
                    <a
                      href={activeCard.href}
                      className="brand-button-gradient inline-flex w-full items-center justify-center gap-2 rounded-[5%] px-5 py-3 text-sm font-semibold text-brand-primary-ink shadow-sm transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 sm:w-auto"
                    >
                      {activeCard.cta}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <div
                className="flex min-h-0 items-center rounded-[5%] border p-3.5 sm:min-h-[300px] sm:p-6"
                style={{
                  background: `linear-gradient(145deg, color-mix(in srgb, ${activeCard.accent} 14%, white), color-mix(in srgb, ${activeCard.accent} 28%, white))`,
                  borderColor: `color-mix(in srgb, ${activeCard.accent} 38%, white)`,
                }}
              >
                <FeatureVisual featureId={activeCard.id} reducedMotion={reducedMotion} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Global Presence Geometric Mosaic — Echoing Odoo screenshot 8 */}
      <section id="global" className="section-theme theme-growth relative py-20 sm:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Geometric background grid */}
          <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-3 sm:gap-4 opacity-95">
            {MOSAIC_TILES.map((tile, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ delay: (idx % 10) * 0.065 }}
                className={`aspect-square ${tile.shape} ${tile.bg} flex items-center justify-center font-bold tracking-wider text-xs sm:text-sm ${tile.accent} select-none shadow-xs`}
              >
                {tile.label}
              </motion.div>
            ))}
          </div>

          {/* Floating Centered Pill Banner */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              className="global-presence-card pointer-events-auto relative max-w-2xl overflow-hidden rounded-[5%] border border-cyan-200/60 bg-white/92 px-6 py-6 text-center shadow-[0_30px_90px_-20px_rgba(15,23,42,0.22)] backdrop-blur-xl sm:px-14 sm:py-10"
            >
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-brand-cyan/20 blur-3xl"
                animate={{ x: [0, 34, 0], y: [0, 18, 0], scale: [1, 1.12, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-brand-pink/15 blur-3xl"
                animate={{ x: [0, -28, 0], y: [0, -22, 0], scale: [1, 1.16, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              />
              <motion.span
                aria-hidden="true"
                className="global-presence-node absolute left-[12%] top-[28%] h-2.5 w-2.5 rounded-full bg-brand-cyan shadow-[0_0_0_7px_rgba(32,200,226,0.12)]"
                animate={{ y: [0, -10, 0], opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                aria-hidden="true"
                className="global-presence-node absolute right-[13%] bottom-[24%] h-2.5 w-2.5 rounded-full bg-brand-pink shadow-[0_0_0_7px_rgba(233,64,173,0.1)]"
                animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              <span className="relative z-10 mb-1 block bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-pink bg-clip-text font-hand text-base font-medium text-transparent sm:text-2xl">
                Trusted across regions
              </span>
              <h2 className="relative z-10 font-hand text-3xl font-semibold leading-tight text-brand-navy sm:text-6xl">
                Join 100+ global clients
              </h2>
              <p className="relative z-10 mt-2.5 text-xs font-semibold text-slate-600 sm:mt-3 sm:text-base">
                UAE · India · Australia · GCC · ASEAN
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
