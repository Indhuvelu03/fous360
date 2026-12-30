"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Bespoke animated cinematic hero background unique to every single project.
 * Renders directly behind the hero title, pills, CTA buttons, and Project Snapshot card.
 */
export function ProjectHeroBackdrop({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "autoaudit-ai":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 32%, rgba(245, 158, 11, 0.34), transparent 44%), radial-gradient(circle at 18% 82%, rgba(234, 88, 12, 0.3), transparent 46%), linear-gradient(135deg, #1b1207 0%, #3d2108 48%, #1a1008 100%)",
          }}
          aria-hidden="true"
        >
          {/* Diagnostic radar concentric arcs */}
          <svg className="absolute right-[-8%] top-[-20%] w-[720px] h-[720px] opacity-25" viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="110" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="8 6" />
            <circle cx="300" cy="300" r="190" stroke="#fb923c" strokeWidth="1.2" />
            <circle cx="300" cy="300" r="270" stroke="#fde68a" strokeWidth="1" strokeDasharray="16 10" />
            <path d="M300 20V580M20 300H580" stroke="#fbbf24" strokeWidth="0.7" opacity="0.5" />
          </svg>

          {/* Animated voice feedback waveform bars along bottom */}
          <div className="absolute bottom-0 inset-x-0 h-28 flex items-end justify-between gap-1.5 px-6 opacity-25">
            {Array.from({ length: 36 }).map((_, i) => {
              const h = 18 + ((i * 29) % 68);
              return (
                <motion.div
                  key={i}
                  animate={{ scaleY: [0.45, 1, 0.55] }}
                  transition={{
                    duration: 1.8 + (i % 5) * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.06,
                  }}
                  style={{ height: `${h}%`, transformOrigin: "bottom" }}
                  className="flex-1 rounded-t-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200"
                />
              );
            })}
          </div>

          {/* Sweeping OCR invoice scan beam */}
          <motion.div
            animate={{ y: ["-10%", "110%"] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-amber-400/18 to-transparent border-b border-amber-300/35"
          />

          {/* Subtle invoice wireframe document silhouette on bottom-left */}
          <div className="hidden md:block absolute left-8 bottom-8 w-52 h-36 rounded-2xl border border-amber-300/20 bg-amber-950/25 p-4 backdrop-blur-[2px] -rotate-3 opacity-55">
            <div className="h-2.5 w-20 rounded bg-amber-300/45 mb-3" />
            <div className="space-y-2">
              <div className="h-1.5 w-full rounded bg-amber-200/25" />
              <div className="h-1.5 w-4/5 rounded bg-amber-200/25" />
              <div className="h-1.5 w-3/5 rounded bg-emerald-400/40" />
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[9px] font-mono-tech text-amber-200/80 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AI OCR VERIFIED
            </div>
          </div>
        </div>
      );

    case "school-management":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 20% 25%, rgba(56, 189, 248, 0.35), transparent 46%), radial-gradient(circle at 82% 70%, rgba(251, 191, 36, 0.2), transparent 40%), linear-gradient(135deg, #0b4a6f 0%, #0e7490 52%, #155e75 100%)",
          }}
          aria-hidden="true"
        >
          {/* Ruled campus notebook lines */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(253, 224, 71, 0.5) 1px, transparent 1px), repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(255,255,255,0.28) 36px)",
              backgroundSize: "100% 100%, 100% 36px",
              backgroundPosition: "88px 0, 0 0",
            }}
          />
          {/* Floating campus timetable card silhouette */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:grid grid-cols-3 gap-1.5 absolute left-10 bottom-7 w-48 p-3 rounded-2xl border border-cyan-200/25 bg-white/10 backdrop-blur-xs opacity-55 -rotate-3"
          >
            {["MON", "TUE", "WED", "96%", "A+", "PAID"].map((t) => (
              <div
                key={t}
                className="rounded-lg bg-white/15 py-1.5 text-center text-[9px] font-mono-tech font-bold text-cyan-100"
              >
                {t}
              </div>
            ))}
          </motion.div>
          {/* Subtle campus arch circles */}
          <svg className="absolute right-0 bottom-0 w-[520px] h-[340px] opacity-20" viewBox="0 0 500 340" fill="none">
            <path d="M40 340V190C40 120 96 64 166 64C236 64 292 120 292 190V340" stroke="#ffffff" strokeWidth="2" />
            <path d="M180 340V220C180 175 216 140 260 140C304 140 340 175 340 220V340" stroke="#fde047" strokeWidth="2" strokeDasharray="8 6" />
          </svg>
        </div>
      );

    case "pawn-billing":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 78% 35%, rgba(251, 191, 36, 0.25), transparent 44%), radial-gradient(circle at 18% 75%, rgba(16, 185, 129, 0.35), transparent 46%), linear-gradient(135deg, #042419 0%, #064e3b 52%, #052e23 100%)",
          }}
          aria-hidden="true"
        >
          {/* Luxury diamond lattice */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(45deg, rgba(253, 224, 71, 0.24) 1px, transparent 1px), linear-gradient(-45deg, rgba(253, 224, 71, 0.18) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
          {/* Vault dial concentric circles */}
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="absolute right-[-6%] top-[-18%] w-[620px] h-[620px] opacity-25"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="240" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="10 12" />
            <circle cx="300" cy="300" r="180" stroke="#34d399" strokeWidth="2" strokeDasharray="4 8" />
            <circle cx="300" cy="300" r="120" stroke="#fbbf24" strokeWidth="1" />
          </motion.svg>
          {/* Shimmering diagonal gold gleam */}
          <motion.div
            animate={{ x: ["-40%", "140%"] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-y-0 w-44 -skew-x-12 bg-gradient-to-r from-transparent via-amber-200/12 to-transparent"
          />
        </div>
      );

    case "revelo":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 78% 30%, rgba(251, 146, 60, 0.34), transparent 44%), radial-gradient(circle at 18% 85%, rgba(244, 63, 94, 0.32), transparent 48%), linear-gradient(135deg, #1b0d0a 0%, #431407 50%, #1c0f16 100%)",
          }}
          aria-hidden="true"
        >
          {/* Diagonal tarmac speed streaks */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "repeating-linear-gradient(-28deg, rgba(251,146,60,0.22) 0px, rgba(251,146,60,0.22) 2px, transparent 2px, transparent 36px)",
            }}
          />
          {/* Animated horizontal speed trails */}
          {[22, 54, 78].map((top, i) => (
            <motion.div
              key={top}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3.4 + i * 0.9, repeat: Infinity, ease: "linear", delay: i * 0.7 }}
              style={{ top: `${top}%` }}
              className="absolute h-[2px] w-72 bg-gradient-to-r from-transparent via-orange-300/60 to-transparent"
            />
          ))}
          {/* Speedometer arc */}
          <svg className="absolute right-6 bottom-[-40px] w-[420px] h-[260px] opacity-25" viewBox="0 0 400 220" fill="none">
            <path d="M40 200 A 160 160 0 0 1 360 200" stroke="#fb923c" strokeWidth="6" strokeDasharray="10 8" />
            <path d="M75 200 A 125 125 0 0 1 325 200" stroke="#fda4af" strokeWidth="2" />
          </svg>
        </div>
      );

    case "pas-parts-audit":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 72% 30%, rgba(56, 189, 248, 0.34), transparent 45%), linear-gradient(135deg, #06182c 0%, #0c4a6e 54%, #082036 100%)",
          }}
          aria-hidden="true"
        >
          {/* Blueprint rack coordinate grid */}
          <div
            className="absolute inset-0 opacity-28"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(125,211,252,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.22) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          {/* Animated red/cyan barcode laser sweep */}
          <motion.div
            animate={{ y: ["-5%", "105%"] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-[2px] bg-sky-300/75 shadow-[0_0_24px_6px_rgba(56,189,248,0.45)]"
          />
          {/* Subtle barcode vertical stripes watermark */}
          <div className="hidden md:flex items-end gap-1.5 absolute left-10 bottom-6 opacity-20 h-16">
            {[4, 2, 6, 3, 2, 5, 3, 7, 2, 4, 2, 6, 3, 2, 5].map((w, i) => (
              <div key={i} style={{ width: `${w * 2}px` }} className="h-full bg-sky-200 rounded-xs" />
            ))}
          </div>
        </div>
      );

    case "qualitylens":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 30%, rgba(167, 139, 250, 0.36), transparent 44%), radial-gradient(circle at 18% 78%, rgba(236, 72, 153, 0.2), transparent 45%), linear-gradient(135deg, #160c2b 0%, #3b0764 52%, #1e1b4b 100%)",
          }}
          aria-hidden="true"
        >
          {/* Animated multimodal audio spectrogram */}
          <div className="absolute bottom-0 inset-x-0 h-32 flex items-end justify-between gap-2 px-5 opacity-25">
            {Array.from({ length: 32 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ scaleY: [0.3, 1, 0.4] }}
                transition={{
                  duration: 1.5 + (i % 6) * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.05,
                }}
                style={{ height: `${25 + ((i * 37) % 70)}%`, transformOrigin: "bottom" }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-violet-500 via-fuchsia-400 to-amber-200"
              />
            ))}
          </div>
          {/* Viewfinder corner brackets */}
          <div className="absolute left-6 top-6 w-10 h-10 border-l-2 border-t-2 border-violet-300/40" />
          <div className="absolute right-6 top-6 w-10 h-10 border-r-2 border-t-2 border-violet-300/40" />
          <div className="absolute left-6 bottom-6 w-10 h-10 border-l-2 border-b-2 border-violet-300/40" />
          <div className="absolute right-6 bottom-6 w-10 h-10 border-r-2 border-b-2 border-violet-300/40" />
        </div>
      );

    case "3rdeye":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 40%, rgba(129, 140, 248, 0.34), transparent 44%), linear-gradient(135deg, #090e26 0%, #1e1b4b 54%, #0d1634 100%)",
          }}
          aria-hidden="true"
        >
          {/* Sweeping radar conic beam */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="absolute right-[2%] top-[-15%] w-[640px] h-[640px] rounded-full opacity-25"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, rgba(129,140,248,0.55) 40deg, transparent 85deg)",
            }}
          />
          <svg className="absolute right-[2%] top-[-15%] w-[640px] h-[640px] opacity-25" viewBox="0 0 600 600" fill="none">
            <circle cx="300" cy="300" r="95" stroke="#a5b4fc" strokeWidth="1.2" />
            <circle cx="300" cy="300" r="185" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="300" cy="300" r="275" stroke="#818cf8" strokeWidth="1" />
          </svg>
        </div>
      );

    case "ops-honda-eqms":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 32%, rgba(248, 113, 113, 0.32), transparent 44%), linear-gradient(135deg, #1a0909 0%, #7f1d1d 52%, #1f1215 100%)",
          }}
          aria-hidden="true"
        >
          {/* Industrial precision chevron lines */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(254,202,202,0.22) 0px, rgba(254,202,202,0.22) 2px, transparent 2px, transparent 28px)",
            }}
          />
          <div className="hidden md:flex items-center gap-2 absolute left-10 bottom-8 text-[10px] font-mono-tech text-red-100/75 tracking-widest opacity-70">
            <span className="px-2.5 py-1 rounded-full border border-red-300/35 bg-red-950/50">14 LANGUAGES</span>
            <span className="px-2.5 py-1 rounded-full border border-red-300/35 bg-red-950/50">HMSI EQMS</span>
            <span className="px-2.5 py-1 rounded-full border border-red-300/35 bg-red-950/50">EXACT PDF</span>
          </div>
        </div>
      );

    case "quality-inspection-portal":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 76% 35%, rgba(56, 189, 248, 0.25), transparent 45%), linear-gradient(135deg, #050b16 0%, #0f172a 55%, #071928 100%)",
          }}
          aria-hidden="true"
        >
          {/* Tactical CCTV matrix grid */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(56,189,248,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.2) 1px, transparent 1px)",
              backgroundSize: "38px 38px",
            }}
          />
          {/* Animated YOLO detection box */}
          <motion.div
            animate={{ x: [0, 26, 0], y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:block absolute left-10 bottom-10 w-44 h-28 border-2 border-emerald-400/65 rounded-sm bg-emerald-400/5"
          >
            <div className="absolute -top-5 left-0 px-2 py-0.5 bg-emerald-400 text-slate-950 font-mono-tech text-[9px] font-bold">
              ACCEPT · 98.6%
            </div>
          </motion.div>
          <motion.div
            animate={{ y: ["-10%", "110%"] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-[2px] bg-sky-400/55 shadow-[0_0_20px_rgba(56,189,248,0.5)]"
          />
        </div>
      );

    case "multi-brand-ecommerce":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 30%, rgba(244, 114, 182, 0.35), transparent 44%), radial-gradient(circle at 18% 82%, rgba(251, 113, 133, 0.28), transparent 46%), linear-gradient(135deg, #2d071c 0%, #831843 52%, #4c0519 100%)",
          }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-22"
            style={{
              backgroundImage: "radial-gradient(rgba(251,207,232,0.55) 1.4px, transparent 1.4px)",
              backgroundSize: "30px 30px",
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-22" viewBox="0 0 1200 500" fill="none" preserveAspectRatio="none">
            <path d="M120 420 Q 420 120 760 280 T 1120 140" stroke="#fbcfe8" strokeWidth="2" strokeDasharray="8 8" />
            <circle cx="420" cy="215" r="7" fill="#fbcfe8" />
            <circle cx="760" cy="280" r="9" fill="#fde047" />
          </svg>
        </div>
      );

    case "grove-ecommerce":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 32%, rgba(74, 222, 128, 0.3), transparent 44%), radial-gradient(circle at 20% 80%, rgba(251, 191, 36, 0.22), transparent 44%), linear-gradient(135deg, #052e16 0%, #14532d 52%, #064e3b 100%)",
          }}
          aria-hidden="true"
        >
          <div className="absolute right-12 bottom-6 hidden md:grid grid-cols-3 gap-2 opacity-22">
            {["Agri", "Auto", "Tech", "Food", "Wear", "Med"].map((v) => (
              <div
                key={v}
                className="w-16 h-12 rounded-xl border border-emerald-200/40 bg-white/10 flex items-center justify-center text-[10px] font-mono-tech font-bold text-emerald-100"
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      );

    case "focus-hrms-ai":
    case "focus-hrm-core":
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 30%, rgba(192, 132, 252, 0.34), transparent 45%), linear-gradient(135deg, #1b0a33 0%, #4c1d95 52%, #2e1065 100%)",
          }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 opacity-22"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(216,180,254,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,180,254,0.18) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          {projectId === "focus-hrms-ai" && (
            <motion.div
              animate={{ y: ["-5%", "105%"] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-[2px] bg-fuchsia-300/70 shadow-[0_0_20px_rgba(232,121,249,0.55)]"
            />
          )}
        </div>
      );

    case "ib-survey":
    default:
      return (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 75% 30%, rgba(96, 165, 250, 0.34), transparent 44%), linear-gradient(135deg, #0b1e47 0%, #1d4ed8 54%, #0f2957 100%)",
          }}
          aria-hidden="true"
        >
          <div className="absolute bottom-0 right-12 flex items-end gap-3 h-40 opacity-22">
            {[38, 62, 48, 84, 70, 96].map((h, i) => (
              <motion.div
                key={i}
                animate={{ scaleY: [0.85, 1, 0.85] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                style={{ height: `${h}%`, transformOrigin: "bottom" }}
                className="w-8 rounded-t-xl bg-gradient-to-t from-sky-400 to-white"
              />
            ))}
          </div>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(191,219,254,0.28) 1px, transparent 1px)",
              backgroundSize: "100% 42px",
            }}
          />
        </div>
      );
  }
}
