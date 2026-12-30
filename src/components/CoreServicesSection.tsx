"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Layers,
  Monitor,
  Sparkles,
  Smartphone,
} from "lucide-react";
import { HighlightBrush } from "./BrandAssets";

const CORE_SERVICES = [
  {
    title: "Mobile & Field Operations",
    description:
      "Give teams practical mobile workflows for audits, inspections, and day-to-day field execution.",
    features: [
      "Mobile QR audits",
      "Digital inspections",
      "14-language checksheets",
    ],
    icon: Smartphone,
    href: "#software",
    gradient: "from-cyan-50 via-brand-cyan/25 to-cyan-400/65",
    border: "border-brand-cyan/45",
    accent: "text-brand-blue",
    bullet: "bg-brand-cyan",
  },
  {
    title: "AI & Computer Vision",
    description:
      "Turn operational data into clear actions with AI-assisted audits and visual inspection systems.",
    features: [
      "AI video quality checks",
      "Invoice verification",
      "Edge YOLO inspection",
    ],
    icon: Bot,
    href: "#productivity",
    gradient: "from-pink-50 via-brand-pink/20 to-pink-300/55",
    border: "border-brand-pink/35",
    accent: "text-brand-pink",
    bullet: "bg-brand-pink",
  },
  {
    title: "Enterprise SaaS",
    description:
      "Connect workforce, education, billing, and enterprise workflows through purpose-built platforms.",
    features: [
      "HRMS & School ERP",
      "Pawn Billing SaaS",
      "Multi-tenant systems",
    ],
    icon: Layers,
    href: "/projects",
    gradient: "from-emerald-50 via-brand-green/25 to-emerald-300/55",
    border: "border-brand-green/55",
    accent: "text-emerald-700",
    bullet: "bg-brand-green",
  },
  {
    title: "Web & Commerce",
    description:
      "Build dependable digital storefronts, dealer networks, and marketplace experiences around real operations.",
    features: [
      "Multi-brand storefronts",
      "Dealer order routing",
      "Marketplace operations",
    ],
    icon: Monitor,
    href: "#software",
    gradient: "from-amber-50 via-brand-yellow/25 to-amber-300/65",
    border: "border-brand-yellow/45",
    accent: "text-amber-700",
    bullet: "bg-brand-yellow",
  },
];

export function CoreServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const manualOverrideUntilRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const markManualScroll = (durationMs = 1800) => {
    manualOverrideUntilRef.current = performance.now() + durationMs;
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;
    if (performance.now() < manualOverrideUntilRef.current) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    // Map the comfortable mid-viewport scroll window [0.18, 0.78] to [0, maxScroll]
    const normalized = Math.min(Math.max((latest - 0.18) / 0.6, 0), 1);
    track.scrollLeft = normalized * maxScroll;
  });

  const scrollServices = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".core-service-card");
    if (!track || !firstCard) return;

    markManualScroll(2200);
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="core-services-section section-theme theme-services relative overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker section-kicker-pink">
            <Sparkles className="h-3.5 w-3.5 text-brand-pink" aria-hidden="true" />
            Our expertise
          </p>
          <h2 className="section-title mt-5 whitespace-nowrap text-[1.75rem] font-semibold leading-tight tracking-[-0.045em] min-[380px]:text-3xl sm:text-5xl">
            Four core{" "}
            <span className="text-brand-blue">
              <span className="relative inline-block">
                <span className="relative z-10">services.</span>
                <motion.span
                  aria-hidden
                  className="absolute -bottom-1 left-0 z-0 block h-2.5 w-full origin-left"
                  initial={reducedMotion ? false : { opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  <HighlightBrush className="h-full w-full" />
                </motion.span>
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Software, AI, and engineering capabilities designed around how your teams work and
            where your business is headed.
          </p>
        </div>

        <div className="mt-5 flex justify-end gap-1.5 sm:mt-8 sm:gap-2">
          <button
            type="button"
            onClick={() => scrollServices(-1)}
            aria-label="Show previous services"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white/90 text-brand-navy shadow-xs transition-[filter,colors] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 sm:h-11 sm:w-11 sm:rounded-xl sm:border-transparent sm:bg-gradient-to-r sm:from-brand-cyan sm:to-brand-blue sm:text-brand-primary-ink sm:shadow-sm sm:hover:brightness-95"
          >
            <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollServices(1)}
            aria-label="Show next services"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white/90 text-brand-navy shadow-xs transition-[filter,colors] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 sm:h-11 sm:w-11 sm:rounded-xl sm:border-transparent sm:bg-gradient-to-r sm:from-brand-cyan sm:to-brand-blue sm:text-brand-primary-ink sm:shadow-sm sm:hover:brightness-95"
          >
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-label="Core services"
          tabIndex={0}
          onTouchStart={() => markManualScroll(2500)}
          onPointerDown={() => markManualScroll(2500)}
          onWheel={(e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
              markManualScroll(2500);
            }
          }}
          className="core-services-track -mx-4 mt-2 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50 sm:mx-0 sm:mt-4 sm:gap-5 sm:px-0 sm:py-6 xl:gap-6"
        >
          {CORE_SERVICES.map((service) => (
            <motion.article
              key={service.title}
              initial={reducedMotion ? false : { opacity: 1, y: 20, scale: 0.985 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : 0.1 * CORE_SERVICES.indexOf(service),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`core-service-card group relative flex min-h-[260px] flex-col overflow-hidden rounded-[5%] border ${service.border} bg-gradient-to-br ${service.gradient} p-4 shadow-[0_12px_34px_-22px_rgba(6,26,58,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(6,26,58,0.35)] sm:min-h-[430px] sm:p-7 lg:min-h-[450px]`}
            >
              <div className="flex items-start">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/80 bg-white/85 shadow-sm sm:h-14 sm:w-14">
                  <service.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${service.accent}`} />
                </div>
              </div>

              <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-brand-navy sm:mt-8 sm:text-[1.65rem]">
                <Link
                  href={service.href}
                  className="rounded-sm transition-colors hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-brand-navy/70 sm:mt-3 sm:min-h-[3.5rem] sm:text-base sm:leading-6">
                {service.description}
              </p>

              <ul className="mt-3 space-y-1.5 sm:mt-6 sm:space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex min-h-9 items-center gap-2 rounded-lg border border-white/80 bg-white/55 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm sm:min-h-13 sm:gap-3 sm:px-4 sm:py-3 sm:text-sm"
                  >
                    <span className={`h-2 w-2 shrink-0 rounded-full ${service.bullet}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div
                aria-hidden="true"
                className="mt-auto flex items-center gap-1.5 pt-3.5 text-brand-primary-ink/40 sm:gap-2.5 sm:pt-7"
              >
                <span className="h-2.5 w-2.5 rounded-full border-2 border-current sm:h-4 sm:w-4" />
                <span className="h-2.5 w-2.5 rounded-full border-2 border-current sm:h-4 sm:w-4" />
                <span className="h-2.5 w-2.5 rounded-full border-2 border-current sm:h-4 sm:w-4" />
                <span className="ml-auto h-2.5 w-2.5 rounded-full border-2 border-current sm:h-4 sm:w-4" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
