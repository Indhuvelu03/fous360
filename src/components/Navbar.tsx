"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FocusLogoMark } from "./BrandAssets";

const NAV_LINKS = [
  { label: "Projects", href: "/projects", sectionId: null },
  { label: "Platform", href: "/#software", sectionId: "software" },
  { label: "Capabilities", href: "/#expertise", sectionId: "expertise" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Global Reach", href: "/#global", sectionId: "global" },
];

export function Navbar({ onOpenContact, fixed = true }: { onOpenContact: (preset?: string) => void; fixed?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (pathname === "/" && window.scrollY < 160) {
        setActiveSection(null);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const sectionIds = ["expertise", "about", "software", "global"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.05, 0.2, 0.4, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isLinkActive = (link: (typeof NAV_LINKS)[number]) => {
    if (link.href === "/projects") {
      return pathname.startsWith("/projects");
    }
    if (pathname === "/" && link.sectionId) {
      return activeSection === link.sectionId;
    }
    return false;
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className={`${fixed ? "fixed top-3 sm:top-4" : "relative"} inset-x-0 z-50 px-3 sm:px-5 lg:px-8`}>
        <motion.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`relative mx-auto w-full max-w-[1600px] rounded-xl border border-slate-200/80 bg-white/90 px-3 shadow-[0_4px_20px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 sm:px-5 lg:px-6 ${
            scrolled ? "py-2" : "py-2.5"
          }`}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              aria-label="Focus Hub 360 Home"
            >
              <FocusLogoMark className="w-12 h-12 transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col leading-none">
                <span className="font-extrabold tracking-tight text-slate-900 text-sm sm:text-[15px]">
                  FOCUS HUB 360
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500 mt-0.5 hidden sm:block">
                  Enterprise technology platform
                </span>
              </div>
            </Link>

            {/* Centered Navigation Links inside Pill */}
            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? (link.sectionId ? "true" : "page") : undefined}
                    onClick={() => {
                      if (link.sectionId) setActiveSection(link.sectionId);
                    }}
                    className={`relative rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1 xl:px-3.5 xl:text-[13px] ${
                      active
                        ? "text-brand-blue"
                        : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-cyan-50/90 ring-1 ring-brand-cyan/30"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact("General Consultation")}
                className="cursor-pointer rounded-lg px-3 py-2 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-blue"
              >
                Client Desk
              </button>
              <button
                type="button"
                onClick={() => onOpenContact("Software Demo Request")}
                className="brand-button-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2.5 text-[13px] font-semibold text-brand-primary-ink shadow-sm transition-[filter] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
              >
                Talk to Experts
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Hamburger inside Floating Pill */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-900/5 hover:bg-slate-900/10 text-slate-900 transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.header>
      </div>

      {/* Mobile Floating Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden bg-slate-950/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="mt-20 mx-4 rounded-3xl bg-white/96 backdrop-blur-xl p-5 shadow-2xl border border-slate-200/80"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(link);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? (link.sectionId ? "true" : "page") : undefined}
                      onClick={() => {
                        if (link.sectionId) setActiveSection(link.sectionId);
                        setMobileOpen(false);
                      }}
                      className={`px-4 py-3 rounded-2xl text-base font-semibold flex items-center justify-between transition-colors ${
                        active
                          ? "bg-cyan-50 text-brand-blue ring-1 ring-brand-cyan/30"
                          : "text-slate-800 hover:bg-slate-50 active:bg-slate-100"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {active && (
                          <span
                            className="h-2 w-2 rounded-full bg-brand-cyan"
                            aria-hidden="true"
                          />
                        )}
                        {link.label}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 ${active ? "text-brand-blue" : "text-slate-400"}`}
                      />
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact("Software Demo Request");
                  }}
                  className="w-full py-3.5 px-4 rounded-full bg-slate-900 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  Talk to Experts
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact("Executive Desk Inquiry");
                  }}
                  className="w-full py-3 px-4 rounded-full bg-slate-100 text-slate-800 font-semibold text-sm"
                >
                  Direct Executive Desk
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
