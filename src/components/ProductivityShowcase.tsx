"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  GraduationCap,
  Play,
  Send,
  ShoppingBag,
  Sparkles,
  Zap,
} from "lucide-react";
import { AI_PROMPTS } from "@/data/focusData";
import { HighlightBrush } from "./BrandAssets";
import { CinematicCard3D } from "./CinematicCard3D";

const ACTIVITY_ROWS = [
  {
    title: "QualityLens AI",
    meta: "14,930+ Videos · 100% Audited",
    right: "Dual-Cluster",
    color: "var(--brand-pink)",
    Icon: Eye,
  },
  {
    title: "AutoAudit AI",
    meta: "Voice + OCR Invoice Checks",
    right: "Multi-Tenant",
    color: "var(--brand-yellow)",
    Icon: ClipboardCheck,
  },
  {
    title: "OPS Honda (EQMS)",
    meta: "14 Languages · Live Translate",
    right: "HMSI Plant",
    color: "var(--brand-pink)",
    Icon: CheckCircle2,
  },
  {
    title: "PAS – Parts Audit",
    meta: "Rack QR Scan vs DMS Stock",
    right: "Live",
    color: "var(--brand-cyan)",
    Icon: GraduationCap,
  },
  {
    title: "Multi-Brand E-Com",
    meta: "TVS Genuine Parts Live",
    right: "White-Label",
    color: "var(--brand-green)",
    Icon: ShoppingBag,
  },
];

const AI_MODULES = [
  {
    id: "qlens",
    title: "QualityLens Multimodal",
    desc: "Gemini Vision, OpenCV, Librosa, Whisper ASR, NLLB-200 (14+ languages) & BART summaries.",
    stat: "14,930+ Inspected Records",
    color: "var(--brand-pink)",
  },
  {
    id: "autoaudit",
    title: "AutoAudit Voice & OCR",
    desc: "Transcribes customer voice feedback and cross-checks complaints against service invoices.",
    stat: "Automated Discrepancy Alerts",
    color: "var(--brand-yellow)",
  },
  {
    id: "yolo",
    title: "Edge YOLO CCTV QC",
    desc: "On-premise MediaMTX streams with Brush Box defect models returning ACCEPT / REJECT / REVIEW.",
    stat: "Industrial Plant Ready",
    color: "var(--brand-cyan)",
  },
  {
    id: "hrmsai",
    title: "AI Proctored HRMS",
    desc: "Camera-based face verification, remote proctoring & Expo mobile GPS tracking on AWS Cloud.",
    stat: "Web · Desktop · Mobile",
    color: "var(--brand-blue)",
  },
];

export function ProductivityShowcase() {
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section
      id="productivity"
      className="relative overflow-hidden"
      style={{ backgroundColor: "color-mix(in srgb, var(--brand-green) 8%, white)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-16">
        <div className="text-center max-w-6xl mx-auto mb-12 sm:mb-16">
          <span className="section-kicker section-kicker-pink mb-5">
            <span className="h-2 w-2 rounded-full bg-brand-pink" />
            AI &amp; operational intelligence
          </span>
          <h2 className="section-title text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-[-0.05em]">
            Optimized for{" "}
            <span className="text-brand-blue">
              <span className="relative inline-block">
                <span className="relative z-10">productivity</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 z-0 block h-2.5 w-full"
                >
                  <HighlightBrush className="h-full w-full" />
                </span>
              </span>
            </span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-7">
            Explore connected suite activity, delivery progress, and Ask Focus AI in one view.
            Select a prompt to see how intelligence can work across your platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 lg:pb-20">
            {/* Left Floating Card: Unified Activity Feed */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: "some" }}
              className="lg:col-span-7 rounded-[5%] bg-white border border-brand-pink/20 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.14)] overflow-hidden"
            >
              <div
                className="px-5 py-3.5 border-b border-brand-pink/10 flex items-center justify-between"
                style={{ backgroundColor: "color-mix(in srgb, var(--brand-pink) 8%, white)" }}
              >
                <span className="text-xs font-bold text-slate-700">Live Suite Activity</span>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-[5%] bg-brand-pink/10 text-brand-pink text-[10px] font-bold">
                    5 Active
                  </span>
                  <span className="px-2 py-0.5 rounded-[5%] bg-brand-green/20 text-emerald-800 text-[10px] font-bold">
                    Synced
                  </span>
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {ACTIVITY_ROWS.map((row) => (
                  <div
                    key={row.title}
                    className="px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-[5%] flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${row.color} 14%, white)`,
                          color: row.color,
                        }}
                      >
                        <row.Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {row.title}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">{row.meta}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                      {row.right}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Center Card: Workflow Board / Engineering Blueprint */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ delay: 0.08 }}
              className="lg:col-span-7 lg:col-start-1 lg:row-start-2 rounded-[5%] bg-white border border-brand-cyan/25 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.16)] p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs font-bold text-slate-900">Implementation Pipeline</div>
                  <div className="text-[11px] text-slate-500">Multi-Region Rollout</div>
                </div>
                <span className="text-xs font-mono-tech font-bold text-brand-blue">Q1 2026</span>
              </div>

              <div className="h-2 rounded-[5%] bg-slate-100 overflow-hidden mb-5 flex">
                <div className="w-1/2 bg-brand-green" />
                <div className="w-1/4 bg-brand-yellow" />
                <div className="w-1/4 bg-brand-blue/40" />
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: "QualityLens CitNOW Audit",
                    tags: ["Gemini Vision", "14,930+"],
                    status: "Live SaaS",
                    color: "var(--brand-green)",
                    time: "100%",
                  },
                  {
                    title: "TVS Genuine Parts Store",
                    tags: ["White-Label", "Multi-Brand"],
                    status: "Live",
                    color: "var(--brand-cyan)",
                    time: "Dealer Route",
                  },
                  {
                    title: "School ERP & Pawn Billing",
                    tags: ["SaaS Product", "Cloud"],
                    status: "Ready",
                    color: "var(--brand-yellow)",
                    time: "2 Suites",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[5%] border border-slate-100 bg-slate-50/60 p-3.5 hover:border-brand-cyan/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-bold text-slate-900">{card.title}</div>
                      <span
                        className="px-2 py-0.5 rounded-[5%] text-[10px] font-bold shrink-0"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${card.color} 14%, white)`,
                          color: card.color,
                        }}
                      >
                        {card.status}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        {card.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-[5%] bg-white border border-slate-200/70 text-[10px] font-semibold text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="text-[10px] font-mono-tech text-slate-500">{card.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Card: Interactive Ask Focus AI Assistant */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ delay: 0.14 }}
              className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 rounded-[5%] bg-white border border-brand-green/25 shadow-[0_26px_65px_-20px_rgba(15,23,42,0.14)] overflow-hidden flex flex-col"
            >
              <div className="bg-brand-cyan px-5 py-3.5 text-brand-primary-ink flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4" />
                  <span className="text-xs font-bold tracking-wide">Ask Focus AI</span>
                </div>
                <span className="text-[10px] font-mono-tech bg-white/45 px-2 py-0.5 rounded-[5%]">
                  Simulated UI
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-3 bg-white flex-1">
                {/* User bubble */}
                <div className="ml-auto max-w-[88%] rounded-[5%] bg-brand-green/15 border border-brand-green/40 px-3.5 py-2.5 text-xs font-medium text-slate-800">
                  {AI_PROMPTS[selectedPromptIdx].prompt}
                </div>

                {/* Assistant bubble */}
                <div className="mr-auto max-w-[94%] rounded-[5%] bg-white border border-slate-200/80 px-3.5 py-3 shadow-sm">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-blue mb-1">
                    <Sparkles className="w-3 h-3" />
                    {AI_PROMPTS[selectedPromptIdx].badge}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {AI_PROMPTS[selectedPromptIdx].response}
                  </p>
                </div>

                {/* Clickable prompt chips */}
                <div className="pt-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Try another prompt
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {AI_PROMPTS.map((item, idx) => (
                      <button
                        key={item.prompt}
                        type="button"
                        onClick={() => setSelectedPromptIdx(idx)}
                        className={`px-2.5 py-1.5 rounded-[5%] text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                          selectedPromptIdx === idx
                            ? "bg-brand-pink/15 text-brand-primary-ink border border-brand-pink/30"
                            : "bg-white text-slate-600 border border-slate-200 hover:border-brand-cyan/40 hover:text-brand-blue"
                        }`}
                      >
                        <Send className="w-2.5 h-2.5" />
                        {item.prompt.split(" ").slice(0, 3).join(" ")}…
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
        </div>
      </div>

      {/* Experience True Speed Banner (Exact Odoo screenshot 5) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="rounded-[5%] bg-white/70 border border-brand-green/20 px-6 sm:px-12 py-12 sm:py-16 text-center relative overflow-hidden">
          <p className="text-lg sm:text-2xl text-slate-700 font-medium max-w-2xl mx-auto leading-relaxed">
            <span className="font-extrabold text-slate-950">Experience true speed</span>, reduced
            data entry, smart automation, and a crisp responsive UI. Engineered for field teams and
            boardrooms alike.
          </p>

          <button
            type="button"
            onClick={() => setShowCompare((v) => !v)}
            className="mt-6 inline-flex items-center gap-2 text-base font-bold text-brand-blue hover:text-brand-primary-ink transition-colors cursor-pointer"
          >
            <span className="w-8 h-6 rounded-[5%] border-2 border-brand-pink flex items-center justify-center">
              <Play className="w-3.5 h-3.5 fill-current" />
            </span>
            {showCompare ? "Hide comparison" : "Compare Focus vs. Legacy Tools"}
          </button>

          {showCompare && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-3xl mx-auto"
            >
              {[
                { label: "Walkaround QA", legacy: "< 3% Spot Check", focus: "100% AI Audited" },
                { label: "Parts Inventory", legacy: "Manual Excel / DMS", focus: "QR Scan vs DMS" },
                { label: "Shop-Floor Forms", legacy: "Paper Checksheets", focus: "14-Lang Digital" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[5%] bg-white p-4 border border-slate-200 shadow-sm"
                >
                  <div className="text-xs font-bold text-slate-900 mb-2">{item.label}</div>
                  <div className="text-[11px] text-rose-500 line-through">{item.legacy}</div>
                  <div className="text-sm font-extrabold text-brand-blue mt-1 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    {item.focus}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Native AI across all your business (Exact Odoo screenshot 5-6) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="text-center mb-12">
          <span className="section-kicker section-kicker-pink mb-5">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Cross-suite intelligence
          </span>
          <h2 className="section-title mt-5 text-4xl sm:text-5xl font-semibold tracking-[-0.05em]">
            <span className="text-brand-blue">
              Native AI
            </span>{" "}
            across all your{" "}
            <span className="relative inline-block">
              <span className="relative z-10">business</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 z-0 block h-2.5 w-full"
              >
                <HighlightBrush className="h-full w-full" />
              </span>
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-xl mx-auto">
            Smart signals woven right into your operational platforms — never bolted on as an
            afterthought.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AI_MODULES.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: "some" }}
              transition={{ delay: i * 0.06 }}
            >
              <CinematicCard3D
                intensity={8}
                glareColor={`color-mix(in srgb, ${m.color} 16%, transparent)`}
                borderRadius="5%"
                className="group rounded-[5%] bg-white border border-slate-200/80 p-6 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.12)] hover:shadow-[0_24px_52px_-16px_rgba(15,23,42,0.2)] transition-shadow"
              >
                <div
                  className="w-11 h-11 rounded-[5%] flex items-center justify-center mb-4 font-mono-tech font-bold text-sm"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${m.color} 12%, white)`,
                    color: m.color,
                  }}
                >
                  0{i + 1}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{m.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                <div
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: m.color }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {m.stat}
                </div>
              </CinematicCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
