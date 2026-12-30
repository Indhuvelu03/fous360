"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Eye,
  FileSearch,
  Layers,
  ShoppingCart,
  Video,
  type LucideIcon,
} from "lucide-react";
import {
  SOFTWARE_SUITE,
  type SoftwareProduct,
} from "@/data/focusData";
import { HighlightBrush } from "./BrandAssets";

const FEATURED_PROJECTS = SOFTWARE_SUITE
  .filter((product) => product.id !== "revelo")
  .slice(0, 5);

const FEATURED_PALETTE = [
  {
    color: "var(--brand-yellow)",
    secondaryColor: "var(--brand-cyan)",
    textColor: "var(--brand-primary-ink)",
    surface: "color-mix(in srgb, var(--brand-yellow) 18%, white)",
    border: "color-mix(in srgb, var(--brand-yellow) 42%, white)",
  },
  {
    color: "var(--brand-cyan)",
    secondaryColor: "var(--brand-pink)",
    textColor: "var(--brand-primary-ink)",
    surface: "color-mix(in srgb, var(--brand-cyan) 18%, white)",
    border: "color-mix(in srgb, var(--brand-cyan) 38%, white)",
  },
  {
    color: "var(--brand-pink)",
    secondaryColor: "var(--brand-blue)",
    textColor: "var(--brand-primary-ink)",
    surface: "color-mix(in srgb, var(--brand-pink) 14%, white)",
    border: "color-mix(in srgb, var(--brand-pink) 30%, white)",
  },
  {
    color: "var(--brand-blue)",
    secondaryColor: "var(--brand-green)",
    textColor: "#ffffff",
    surface: "color-mix(in srgb, var(--brand-blue) 14%, white)",
    border: "color-mix(in srgb, var(--brand-blue) 30%, white)",
  },
  {
    color: "var(--brand-green)",
    secondaryColor: "var(--brand-yellow)",
    textColor: "var(--brand-primary-ink)",
    surface: "color-mix(in srgb, var(--brand-green) 24%, white)",
    border: "color-mix(in srgb, var(--brand-green) 45%, white)",
  },
] as const;

const PREVIEW_IMAGES: Record<string, string> = {
  "autoaudit-ai":
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85",
  "pas-parts-audit":
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85",
  qualitylens:
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
  "3rdeye":
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=85",
  "multi-brand-ecommerce":
    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=85",
};

const PREVIEW_ICONS: Partial<Record<SoftwareProduct["iconKey"], LucideIcon>> = {
  autoaudit: FileSearch,
  pas: ClipboardCheck,
  qualitylens: Video,
  thirdeye: Eye,
  multibrand: ShoppingCart,
};

function ProjectPreviewIcon({
  product,
  className,
  color,
}: {
  product: SoftwareProduct;
  className: string;
  color: string;
}) {
  const Icon = PREVIEW_ICONS[product.iconKey] ?? Layers;
  return <Icon aria-hidden="true" className={className} color={color} strokeWidth={1.8} />;
}

function getAccentGradient(accent: (typeof FEATURED_PALETTE)[number]) {
  return `linear-gradient(135deg, color-mix(in srgb, ${accent.color} 24%, white), color-mix(in srgb, ${accent.secondaryColor} 24%, white))`;
}

function ProjectShowcaseSlide({
  product,
  reducedMotion,
  reverse,
  accent,
}: {
  product: SoftwareProduct;
  reducedMotion: boolean | null;
  reverse: boolean;
  accent: (typeof FEATURED_PALETTE)[number];
}) {
  const previewImage =
    PREVIEW_IMAGES[product.id] ??
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85";

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 78, damping: 18, mass: 0.8 }
      }
      className={`grid overflow-hidden rounded-[5%] border border-slate-200/80 bg-white shadow-[0_24px_70px_-38px_rgba(6,26,58,0.3)] ${
        reverse ? "lg:grid-cols-[0.95fr_1.05fr]" : "lg:grid-cols-[1.05fr_0.95fr]"
      }`}
      style={{
        backgroundColor: `color-mix(in srgb, ${accent.color} 6%, white)`,
        borderColor: accent.border,
      }}
    >
      <div
        className={`relative h-[220px] w-full overflow-hidden bg-slate-100 sm:h-[300px] lg:h-auto lg:min-h-[340px] ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={previewImage}
          alt={`${product.name} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-transparent"
        />
      </div>

      <div
        className={`flex flex-col justify-center p-5 sm:p-8 lg:p-10 ${reverse ? "lg:order-1" : ""}`}
        style={{
          backgroundColor: `color-mix(in srgb, ${accent.secondaryColor} 16%, white)`,
        }}
      >
        <div className="flex items-center gap-2.5">
          <ProjectPreviewIcon
            product={product}
            className="h-5 w-5 shrink-0"
            color={accent.color}
          />
          <span
            className="w-fit rounded-[5%] border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em]"
            style={{
              backgroundImage: getAccentGradient(accent),
              borderColor: accent.border,
            }}
          >
            {product.badge}
          </span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em] text-brand-navy sm:text-3xl lg:text-4xl">
          {product.name}
        </h3>
        <ul className="mt-3.5 max-w-xl space-y-2">
          {product.modules.slice(0, 3).map((module) => (
            <li key={module} className="flex items-start gap-2.5 text-sm leading-5 text-slate-600 sm:text-[15px] sm:leading-6">
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
                color={accent.color}
                strokeWidth={2.5}
              />
              <span>{module}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Link
            href={`/projects/${product.id}`}
            className="inline-flex items-center gap-2 rounded-[5%] px-5 py-2.5 text-sm font-bold transition-[filter] hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: accent.color,
              color: accent.textColor,
              outlineColor: accent.color,
            }}
          >
            Project overview
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function SoftwareSuiteSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="software"
      className="software-suite-section section-theme theme-services relative overflow-hidden py-16 font-sans sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-32 top-28 h-80 w-80 rounded-full bg-brand-violet/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-36 bottom-24 h-80 w-80 rounded-full bg-brand-cyan/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker section-kicker-pink">
            <Layers className="h-3.5 w-3.5" />
            The Focus product suite
          </p>
          <h2 className="section-title mt-5 text-3xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
            One connected suite.
            <span className="block text-brand-blue">
              Built for{" "}
              <span className="relative inline-block">
                <span className="relative z-10">real work.</span>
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
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-brand-navy/75 sm:text-base sm:leading-7">
            A closer look at five products built for real teams and real workflows.
          </p>
        </div>

        <div className="mt-10 space-y-8 sm:space-y-10">
          {FEATURED_PROJECTS.map((product, index) => (
            <ProjectShowcaseSlide
              key={product.id}
              product={product}
              reducedMotion={reducedMotion}
              reverse={index % 2 === 1}
              accent={FEATURED_PALETTE[index]}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center border-t border-slate-200/80 pt-8">
          <Link
            href="/projects"
            className="brand-button-gradient inline-flex items-center gap-2 rounded-[5%] px-6 py-3.5 text-sm font-bold text-brand-primary-ink shadow-sm transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
          >
            Explore all projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
