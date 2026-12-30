"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/focusData";
import { FocusLogoMark } from "./BrandAssets";

export function GrowthCTA({
  onOpenContact,
}: {
  onOpenContact: (preset?: string) => void;
}) {
  return (
    <section className="section-theme theme-faq relative overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-none border border-emerald-300/20 bg-[#063d37] px-6 py-8 shadow-[0_28px_80px_-34px_rgba(6,61,55,0.55)] sm:px-10 sm:py-10 lg:px-12 lg:py-11"
        >
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-brand-cyan/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-[-9rem] left-[38%] h-80 w-80 rounded-full bg-brand-green/15 blur-3xl" />
          <svg className="pointer-events-none absolute right-[-3%] top-[18%] hidden h-[78%] w-[58%] lg:block" viewBox="0 0 650 300" fill="none" aria-hidden="true">
            <path d="M40 235C155 105 245 105 350 175C450 240 525 190 625 52" stroke="url(#cta-wave-cyan)" strokeWidth="2" opacity=".65" />
            <path d="M12 188C130 65 235 85 330 145C425 205 515 150 640 30" stroke="url(#cta-wave-mint)" strokeWidth="1.5" opacity=".3" />
            <path d="M75 90H560" stroke="#9ee8dc" strokeOpacity=".12" />
            <path d="M210 145H520" stroke="#9ee8dc" strokeOpacity=".1" />
            <defs>
              <linearGradient id="cta-wave-cyan" x1="40" y1="235" x2="625" y2="52" gradientUnits="userSpaceOnUse">
                <stop stopColor="#20c8e2" stopOpacity=".1" />
                <stop offset=".5" stopColor="#20c8e2" />
                <stop offset="1" stopColor="#98c894" stopOpacity=".35" />
              </linearGradient>
              <linearGradient id="cta-wave-mint" x1="12" y1="188" x2="640" y2="30" gradientUnits="userSpaceOnUse">
                <stop stopColor="#98c894" stopOpacity=".05" />
                <stop offset=".55" stopColor="#8be8d2" />
                <stop offset="1" stopColor="#2370ba" stopOpacity=".25" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div>
              <div className="enterprise-eyebrow mb-5 !border-emerald-300/30 !bg-emerald-300/10 !text-emerald-200">
                Work with Focus Hub 360
              </div>
              <h2 className="relative z-10 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                Need a team that can think and build with you?
                <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-brand-cyan to-sky-200 bg-clip-text text-transparent">
                  Build with the right team.
                </span>
              </h2>
              <p className="relative z-10 mt-5 max-w-xl text-base leading-7 text-cyan-50/80">
                If you want a partner who can shape the idea, design the experience, build the product, and support growth after launch, we are ready.
              </p>
            </div>

            <div className="relative flex flex-col gap-3 lg:pl-4">
              <button
                type="button"
                onClick={() => onOpenContact("Start Software Transformation")}
                className="group relative z-10 inline-flex min-h-14 items-center justify-between gap-4 rounded-md border border-white/90 bg-white px-5 py-3 text-left text-brand-navy shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#063d37]"
              >
                <span className="text-sm font-bold sm:text-base">Talk to our team</span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-cyan text-brand-primary-ink transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </button>

              <Link
                href="/projects"
                className="group relative z-10 inline-flex min-h-14 items-center justify-between gap-4 rounded-md border border-white/15 bg-white/[0.08] px-5 py-3 text-left text-white transition-colors hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#063d37]"
              >
                <span className="text-sm font-bold sm:text-base">Browse our projects</span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-brand-cyan transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Light executive contact footer */
export function ExecutiveFooter({
  onOpenContact,
}: {
  onOpenContact: (preset?: string) => void;
}) {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-slate-200/80 bg-[#f5fbfc] text-slate-700">
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-brand-pink/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-7 lg:grid-cols-[1.35fr_0.7fr_0.7fr_0.95fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <FocusLogoMark showBadge className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" />
              <span className="text-lg font-bold tracking-[-0.04em] text-brand-navy sm:text-xl">Focus Hub 360</span>
            </div>
            <p className="mt-3.5 max-w-sm text-sm leading-6 text-slate-500 sm:mt-6 sm:text-base sm:leading-7">{CONTACT_INFO.footerTagline}</p>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
              <a href={CONTACT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 sm:h-10 sm:w-10" aria-label="WhatsApp">
                <MessageCircle className="h-4 w-4" />
              </a>
              <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-lg border border-blue-200 bg-blue-50 text-brand-blue hover:bg-blue-100 sm:h-10 sm:w-10" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="grid h-9 w-9 place-items-center rounded-lg border border-cyan-200 bg-cyan-50 text-brand-blue hover:bg-cyan-100 sm:h-10 sm:w-10" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:contents">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy">Platform</p>
              <div className="mt-3.5 space-y-2.5 text-sm text-slate-500 sm:mt-5 sm:space-y-4">
                <Link href="/#expertise" className="block hover:text-brand-blue">Expertise</Link>
                <Link href="/#software" className="block hover:text-brand-blue">Product suite</Link>
                <Link href="/projects" className="block hover:text-brand-blue">Projects</Link>
                <Link href="/#about" className="block hover:text-brand-blue">About Focus</Link>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy">Support</p>
              <div className="mt-3.5 space-y-2.5 text-sm text-slate-500 sm:mt-5 sm:space-y-4">
                <a href={`mailto:${CONTACT_INFO.email}`} className="block hover:text-brand-blue">Direct Executive Desk</a>
                <button type="button" onClick={() => onOpenContact("Quick Executive Inquiry")} className="block text-left hover:text-brand-blue">Send a brief</button>
                <span className="block text-xs leading-5 sm:text-sm">{CONTACT_INFO.phoneSummary}</span>
                <span className="block text-xs leading-5 sm:text-sm">UAE · India · Australia · GCC · ASEAN</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-200/70 bg-cyan-50/80 p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy">Start a project</p>
            <p className="mt-2.5 text-sm leading-6 text-slate-500 sm:mt-4">Let&apos;s shape your next platform, product, or transformation.</p>
            <button type="button" onClick={() => onOpenContact("Start Software Transformation")} className="brand-button-gradient mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold text-brand-primary-ink shadow-sm hover:brightness-95 sm:mt-6 sm:py-3">
              Contact us <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/80 pt-6 sm:mt-12 sm:pt-7">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-navy">Regional presence</p>
          <div className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
            {CONTACT_INFO.offices.map((office, index) => (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="min-h-0 rounded-xl border p-3.5 sm:min-h-[150px] sm:p-4"
                style={{
                  backgroundColor: [
                    "color-mix(in srgb, var(--brand-yellow) 15%, transparent)",
                    "color-mix(in srgb, var(--brand-cyan) 13%, transparent)",
                    "color-mix(in srgb, var(--brand-pink) 10%, transparent)",
                    "color-mix(in srgb, var(--brand-green) 15%, transparent)",
                  ][index],
                  borderColor: [
                    "color-mix(in srgb, var(--brand-yellow) 28%, white)",
                    "color-mix(in srgb, var(--brand-cyan) 26%, white)",
                    "color-mix(in srgb, var(--brand-pink) 23%, white)",
                    "color-mix(in srgb, var(--brand-green) 28%, white)",
                  ][index],
                }}
              >
                <div className="flex items-start gap-1.5 text-[10px] font-bold uppercase leading-4 tracking-[0.08em] text-brand-blue">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{office.label}</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600 sm:mt-3">{office.addressLine1}<br />{office.addressLine2}</p>
                {office.icon === "phone" && <a href={`tel:${office.meta.replace(/\s+/g, "")}`} className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-blue sm:mt-2"><Phone className="h-3 w-3 text-brand-cyan" />{office.meta}</a>}
              </motion.div>
            ))}
          </div>
          <div className="mt-5 flex flex-col items-center justify-between gap-2.5 text-xs text-slate-500 sm:mt-7 sm:flex-row sm:gap-3">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              {CONTACT_INFO.sisterDomains.map((domain) => (
                <a
                  key={domain}
                  href={`https://${domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-blue underline decoration-brand-cyan/50 underline-offset-4 transition-colors hover:text-brand-pink"
                >
                  {domain}
                </a>
              ))}
            </div>
            <span>© 2026 Focus Hub 360. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Floating Executive Chat Bubble (echoing Odoo bottom-right widget) */
export function FloatingDeskButton({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="brand-button-gradient fixed bottom-5 right-5 z-40 w-14 h-14 rounded-2xl text-brand-primary-ink shadow-[0_14px_34px_-8px_rgba(15,23,42,0.35)] flex items-center justify-center transition-all hover:scale-105 hover:brightness-95 active:scale-95 cursor-pointer"
      aria-label="Open Direct Executive Desk"
      title="Talk to Focus Hub 360"
    >
      <MessageSquare className="w-6 h-6" />
    </button>
  );
}

/** 100% Frontend Inquiry / Demo Request Modal */
export function ContactModal({
  open,
  presetSubject,
  onClose,
}: {
  open: boolean;
  presetSubject: string;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [software, setSoftware] = useState("AutoAudit AI");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[5%] bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 relative"
          >
            <button
              type="button"
              onClick={resetAndClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              aria-label="Close inquiry modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Inquiry Captured (Frontend Demo)
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                  Thank you{name ? `, ${name}` : ""}! This build is currently frontend-only. To reach
                  us right away, email{" "}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-semibold text-brand-blue underline"
                  >
                    {CONTACT_INFO.email}
                  </a>{" "}
                  or chat on WhatsApp.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="text-xs font-bold uppercase tracking-widest text-brand-blue mb-1">
                  Direct Executive Desk
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  {presetSubject || "Talk to Focus Hub 360"}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Preview our software suite or share your operational goals.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Software Interest
                    </label>
                    <select
                      value={software}
                      onChange={(e) => setSoftware(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white"
                    >
                      <option>AutoAudit AI</option>
                      <option>ReVelo (Marketplace &amp; Ops)</option>
                      <option>PAS – Parts Auditing System</option>
                      <option>QualityLens (AI Video QA)</option>
                      <option>3rd Eye (Monitoring Portal)</option>
                      <option>Multi-Brand E-Commerce</option>
                      <option>GROVE Multi-Category E-Commerce</option>
                      <option>Focus HRMS (AI Camera Edition)</option>
                      <option>Focus HRM (Multi-Tenant SaaS)</option>
                      <option>School Management Software (SaaS)</option>
                      <option>Pawn Billing Software (SaaS)</option>
                      <option>OPS Honda (EQMS)</option>
                      <option>IB Survey Data Platform</option>
                      <option>Quality Inspection Portal (Edge YOLO)</option>
                      <option>Complete Focus Hub 360 Suite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your team size or requirements..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="brand-button-gradient w-full py-3.5 rounded-xl text-brand-primary-ink font-semibold text-sm flex items-center justify-center gap-2 transition-[filter] hover:brightness-95 cursor-pointer"
                  >
                    Submit Demo Request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
