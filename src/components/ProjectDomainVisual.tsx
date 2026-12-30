"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  Bell,
  Boxes,
  BookOpen,
  CalendarDays,
  Camera,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Coins,
  Cpu,
  CreditCard,
  Eye,
  Factory,
  FileSearch,
  FileSpreadsheet,
  Gauge,
  Gem,
  Globe2,
  GraduationCap,
  Kanban,
  Languages,
  LineChart,
  MapPin,
  Mic,
  PencilRuler,
  Pill,
  QrCode,
  Radar,
  Receipt,
  Scale,
  ScanFace,
  ScanLine,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Sprout,
  Store,
  Tag,
  Truck,
  Users,
  Vault,
  Video,
  Waves,
  Wrench,
} from "lucide-react";
import type { MotifIconName, ProjectTheme } from "@/data/projectThemes";

const ICON_MAP: Record<MotifIconName, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  BookOpen,
  PencilRuler,
  CalendarDays,
  Bell,
  Gem,
  Scale,
  Coins,
  Receipt,
  Vault,
  Mic,
  FileSearch,
  AlertTriangle,
  Wrench,
  Gauge,
  Car,
  MapPin,
  Tag,
  Sparkles,
  QrCode,
  Boxes,
  ClipboardCheck,
  BarChart3,
  Video,
  Waves,
  Languages,
  Award,
  Eye,
  ShieldCheck,
  Activity,
  Radar,
  Store,
  Truck,
  ShoppingBag,
  CreditCard,
  ScanFace,
  Clock,
  Users,
  Kanban,
  Sprout,
  Pill,
  Smartphone,
  Shirt,
  Factory,
  Globe2,
  FileSpreadsheet,
  LineChart,
  Camera,
  ScanLine,
  Cpu,
  CheckCircle2,
};

export function MotifIcon({
  name,
  className = "w-6 h-6",
}: {
  name: MotifIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Sparkles;
  return <Icon className={className} />;
}

/**
 * Floating domain icons along left & right page margins that glide smoothly
 * in opposite 3D parallax directions as you scroll!
 */
export function FloatingThemeMotifs({
  theme,
  color,
}: {
  theme: ProjectTheme;
  color: string;
}) {
  const { scrollYProgress } = useScroll();
  const leftY1 = useTransform(scrollYProgress, [0, 1], [60, -140]);
  const leftRot1 = useTransform(scrollYProgress, [0, 1], [-12, 18]);
  const rightY1 = useTransform(scrollYProgress, [0, 1], [-20, 170]);
  const rightRot1 = useTransform(scrollYProgress, [0, 1], [10, -22]);
  const leftY2 = useTransform(scrollYProgress, [0, 1], [140, -90]);
  const rightY2 = useTransform(scrollYProgress, [0, 1], [-80, 120]);

  return (
    <div
      className="hidden 2xl:block pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ y: leftY1, rotate: leftRot1, color, borderColor: theme.borderTint }}
        className="fixed left-8 top-[30%] w-16 h-16 rounded-3xl bg-white/75 backdrop-blur-md border shadow-lg flex items-center justify-center opacity-75"
      >
        <MotifIcon name={theme.motifs[0]} className="w-8 h-8" />
      </motion.div>

      <motion.div
        style={{ y: rightY1, rotate: rightRot1, color, borderColor: theme.borderTint }}
        className="fixed right-8 top-[34%] w-16 h-16 rounded-3xl bg-white/75 backdrop-blur-md border shadow-lg flex items-center justify-center opacity-75"
      >
        <MotifIcon name={theme.motifs[1]} className="w-8 h-8" />
      </motion.div>

      <motion.div
        style={{ y: leftY2, rotate: rightRot1, color, borderColor: theme.borderTint }}
        className="fixed left-10 top-[68%] w-14 h-14 rounded-2xl bg-white/70 backdrop-blur-md border shadow-md flex items-center justify-center opacity-65"
      >
        <MotifIcon name={theme.motifs[2]} className="w-7 h-7" />
      </motion.div>

      <motion.div
        style={{ y: rightY2, rotate: leftRot1, color, borderColor: theme.borderTint }}
        className="fixed right-10 top-[66%] w-14 h-14 rounded-2xl bg-white/70 backdrop-blur-md border shadow-md flex items-center justify-center opacity-65"
      >
        <MotifIcon name={theme.motifs[3]} className="w-7 h-7" />
      </motion.div>
    </div>
  );
}

/** Compact project workflow grid with a simple progress connector. */
export function ThemedStoryTimeline({
  theme,
  color,
  accent,
}: {
  theme: ProjectTheme;
  color: string;
  accent: string;
}) {
  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-cyan-100/80 bg-white/75 p-5 shadow-[0_20px_60px_-28px_rgba(15,23,42,0.12)] backdrop-blur-sm sm:p-7"
      style={{ borderColor: theme.borderTint }}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-15 blur-3xl" style={{ backgroundColor: accent }} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mb-7 max-w-3xl"
      >
        <span
          className="mb-3 inline-flex items-center gap-2 rounded-md px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em]"
          style={{ backgroundColor: theme.accentBg, color: theme.accentText }}
        >
          <MotifIcon name={theme.motifs[0]} className="w-3.5 h-3.5" />
          Product workflow
        </span>
        <h2 className="text-2xl font-semibold tracking-[-0.04em] text-brand-navy sm:text-3xl">
          {theme.storyTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
          {theme.storySubtitle}
        </p>
      </motion.div>

      <div className="relative z-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {theme.storySteps.map((step, idx) => (
          <motion.article
            key={step.phase}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
            className="relative rounded-xl border border-slate-200/80 bg-slate-50/75 p-4 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ backgroundColor: theme.accentBg, color: theme.accentText }}>
                <MotifIcon name={step.icon} className="h-4 w-4" />
              </span>
              <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.12em]" style={{ color: theme.accentText }}>
                {step.phase}
              </span>
            </div>
            <div className="mb-3 h-1 w-10 rounded-full" style={{ backgroundColor: color }} />
            <h3 className="text-base font-semibold leading-5 text-brand-navy">{step.title}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">{step.detail}</p>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: "some" }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mt-6 rounded-xl border px-5 py-4 text-center font-hand text-xl font-semibold sm:text-2xl"
        style={{
          backgroundColor: theme.accentBg,
          borderColor: theme.borderTint,
          color: theme.accentText,
        }}
      >
        &ldquo;{theme.bannerQuote}&rdquo;
      </motion.div>
    </section>
  );
}
