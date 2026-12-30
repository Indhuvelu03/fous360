"use client";

import React from "react";
import type { SoftwareProduct } from "@/data/focusData";

/**
 * Crisp Focus Hub 360 infinity/mobius loop mark matching the official brand badge
 * seen on fe-3-d.vercel.app (cyan → sky → teal → indigo → violet → magenta).
 */
export function FocusLogoMark({
  className = "w-10 h-10",
  showBadge = false,
}: {
  className?: string;
  showBadge?: boolean;
}) {
  const suppliedLogo = (
    <img
      src="/focus-engineering-logo.png"
      alt="Focus Hub 360"
      className={showBadge ? "w-full h-full object-contain" : `${className} object-contain`}
    />
  );

  if (!showBadge) return suppliedLogo;

  return (
    <div className={`${className} rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200/80 flex items-center justify-center`}>
      {suppliedLogo}
    </div>
  );

}

/**
 * Odoo-style multi-color layered geometric software app icons for all 14 real Focus products.
 */
export function AppIcon({
  iconKey,
  className = "w-11 h-11",
}: {
  iconKey: SoftwareProduct["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "autoaudit":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="9" y="12" width="46" height="40" rx="12" fill="#e8fbfd" />
          <path d="M18 35L21 25C21.8 22.5 24.1 21 26.7 21H37.3C39.9 21 42.2 22.5 43 25L46 35V42H18V35Z" fill="#14b8c9" />
          <path d="M23 32L25.2 26H38.8L41 32H23Z" fill="#dffcff" />
          <circle cx="24.5" cy="39" r="3.2" fill="#123b65" />
          <circle cx="39.5" cy="39" r="3.2" fill="#123b65" />
          <path d="M29 38H35" stroke="#dffcff" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="47" cy="17" r="8" fill="#2d78c8" />
          <path d="M43.5 17L46 19.5L50.5 14.5" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "revelo":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <path d="M12 34L17 21C18.2 18 21 16 24.3 16H39.7C43 16 45.8 18 47 21L52 34V46C52 48.2 50.2 50 48 50H16C13.8 50 12 48.2 12 46V34Z" fill="#f97316" />
          <path d="M19 31L22.5 22H41.5L45 31H19Z" fill="#ffedd5" />
          <circle cx="21" cy="41" r="4.5" fill="#0f172a" />
          <circle cx="43" cy="41" r="4.5" fill="#0f172a" />
          <circle cx="21" cy="41" r="2" fill="#fdba74" />
          <circle cx="43" cy="41" r="2" fill="#fdba74" />
          <path d="M28 41H36" stroke="#fed7aa" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "pas":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="10" y="10" width="44" height="44" rx="10" fill="#e0f2fe" />
          <path d="M18 21H23M18 27H23M18 33H23M18 39H23" stroke="#0284c7" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="28" y="18" width="4" height="24" rx="1" fill="#0f172a" />
          <rect x="35" y="18" width="2.5" height="24" rx="1" fill="#0ea5e9" />
          <rect x="40" y="18" width="5" height="24" rx="1" fill="#0f172a" />
          <path d="M14 31H50" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="46" cy="46" r="10" fill="#0284c7" />
          <path d="M42 46L45 49L50.5 43" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "opshonda":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="13" y="10" width="38" height="44" rx="7" fill="#dc2626" />
          <rect x="22" y="7" width="20" height="8" rx="4" fill="#7f1d1d" />
          <rect x="20" y="21" width="24" height="25" rx="4" fill="#fef2f2" />
          <path d="M25 28L28 31L33.5 25.5" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 29H41" stroke="#f87171" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M25 38H39" stroke="#fca5a5" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="46" cy="47" r="9" fill="#0f172a" />
          <text x="46" y="50" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800" fontFamily="var(--font-geist-sans), system-ui, sans-serif">14</text>
        </svg>
      );

    case "ibsurvey":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="10" y="12" width="44" height="40" rx="8" fill="#dbeafe" />
          <rect x="17" y="31" width="7" height="14" rx="2.5" fill="#2563eb" />
          <rect x="28.5" y="23" width="7" height="22" rx="2.5" fill="#0ea5e9" />
          <rect x="40" y="18" width="7" height="27" rx="2.5" fill="#0d9488" />
          <path d="M18 26L32 19L46 15" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="46" cy="15" r="3" fill="#f59e0b" />
        </svg>
      );

    case "qualityportal":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="10" y="14" width="44" height="36" rx="8" fill="#0f172a" />
          <path d="M16 24V20H21M48 24V20H43M16 40V44H21M48 40V44H43" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="23" y="25" width="18" height="14" rx="3" stroke="#22c55e" strokeWidth="2.6" fill="#14532d" opacity="0.7" />
          <circle cx="32" cy="32" r="3.5" fill="#38bdf8" />
        </svg>
      );

    case "multibrand":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <path d="M10 22L15 12H49L54 22H10Z" fill="#ec4899" />
          <path d="M12 22H52V49C52 51.2 50.2 53 48 53H16C13.8 53 12 51.2 12 49V22Z" fill="#fce7f3" />
          <path d="M12 22H25C25 27.5 21 31 16 31C13 31 12 28 12 22Z" fill="#db2777" />
          <path d="M25 22H39C39 27.5 36 31 32 31C28 31 25 27.5 25 22Z" fill="#f472b6" />
          <path d="M39 22H52C52 28 51 31 48 31C43 31 39 27.5 39 22Z" fill="#db2777" />
          <rect x="25" y="38" width="14" height="15" rx="3" fill="#be185d" />
          <circle cx="35.5" cy="45.5" r="1.8" fill="#fbcfe8" />
        </svg>
      );

    case "hrmsai":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <path d="M14 22V14H22M42 14H50V22M50 42V50H42M22 50H14V42" stroke="#a855f7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="26" r="8" fill="#9333ea" />
          <path d="M20 45C20 39 25.4 35 32 35C38.6 35 44 39 44 45" fill="#d8b4fe" />
          <path d="M19 29H45" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "hrmcore":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <circle cx="32" cy="20" r="8" fill="#7c3aed" />
          <path d="M18 48C18 40 24 34 32 34C40 34 46 40 46 48V51H18V48Z" fill="#6366f1" />
          <circle cx="15" cy="27" r="5.5" fill="#f59e0b" />
          <circle cx="49" cy="27" r="5.5" fill="#14b8a6" />
          <path d="M8 49C8 43 11.5 38.5 17 38.5" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <path d="M56 49C56 43 52.5 38.5 47 38.5" stroke="#14b8a6" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case "grove":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="10" y="10" width="20" height="20" rx="6" fill="#16a34a" />
          <rect x="34" y="10" width="20" height="20" rx="6" fill="#f59e0b" />
          <rect x="10" y="34" width="20" height="20" rx="6" fill="#0ea5e9" />
          <rect x="34" y="34" width="20" height="20" rx="6" fill="#10b981" />
          <circle cx="32" cy="32" r="9" fill="#ffffff" />
          <path d="M28 32L31 35L36.5 29" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "qualitylens":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <circle cx="29" cy="29" r="17" fill="#8b5cf6" />
          <circle cx="29" cy="29" r="11" fill="#ede9fe" />
          <polygon points="26,22 38,29 26,36" fill="#5b21b6" />
          <path d="M41 41L53 53" stroke="#4c1d95" strokeWidth="6" strokeLinecap="round" />
          <circle cx="48" cy="16" r="6" fill="#fbbf24" />
        </svg>
      );

    case "thirdeye":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <path
            d="M8 32C14.5 20.5 23 15 32 15C41 15 49.5 20.5 56 32C49.5 43.5 41 49 32 49C23 49 14.5 43.5 8 32Z"
            fill="#6366f1"
          />
          <circle cx="32" cy="32" r="12" fill="#e0e7ff" />
          <circle cx="32" cy="32" r="7" fill="#0ea5e9" />
          <circle cx="32" cy="32" r="3" fill="#0f172a" />
          <circle cx="35.5" cy="28.5" r="2.2" fill="#ffffff" />
          <path d="M23 11L32 7L41 11" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case "school":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <path d="M10 26L32 14L54 26L32 38L10 26Z" fill="#06b6d4" />
          <path d="M18 31V44C18 47.5 24.3 51 32 51C39.7 51 46 47.5 46 44V31L32 38.5L18 31Z" fill="#0284c7" />
          <path d="M51 28V43" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="51" cy="44" r="3.5" fill="#fbbf24" />
          <path d="M22 25.5L32 20L42 25.5L32 31L22 25.5Z" fill="#cffafe" opacity="0.65" />
        </svg>
      );

    case "pawn":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
          <rect x="10" y="14" width="44" height="36" rx="9" fill="#10b981" />
          <path d="M22 26L32 18L42 26L38 35H26L22 26Z" fill="#fde68a" />
          <path d="M26 35L32 18L38 35" stroke="#f59e0b" strokeWidth="2.2" fill="none" />
          <rect x="18" y="40" width="28" height="5" rx="2.5" fill="#ecfdf5" />
          <circle cx="48" cy="18" r="7" fill="#065f46" />
          <text x="48" y="21.5" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="800" fontFamily="var(--font-geist-sans), system-ui, sans-serif">₹</text>
        </svg>
      );
  }
}

/** Playful hand-drawn amber brush highlight (echoing Odoo's hero "one platform.") */
export function HighlightBrush({
  color = "var(--brand-yellow)",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 68"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden
    >
      <path
        d="M12 26C78 16 196 14 304 20C312 20.5 314 31 304 33C218 39 98 40 16 42C6 42.5 4 27 12 26Z"
        fill={color}
        opacity="0.88"
      />
      <path
        d="M22 44C108 38 214 36 296 42C306 43 305 55 294 56C208 60 112 60 20 57C10 56.5 12 45 22 44Z"
        fill={color}
        opacity="0.72"
      />
    </svg>
  );
}

/** Hand-drawn horizontal underline stroke */
export function HandUnderline({
  color = "var(--brand-blue)",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 24"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden
    >
      <path
        d="M6 15C68 8 158 5 254 11"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M18 19C94 14 176 12 242 15"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/** Hand-drawn curved circle accent (echoing Odoo's "Enterprise software") */
export function HandCircle({
  color = "var(--brand-cyan)",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 84"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden
    >
      <path
        d="M26 22C68 6 196 4 224 28C242 44 218 72 146 76C66 80 12 68 10 46C8 28 32 14 78 12"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn curved arrow */
export function HandArrow({
  color = "var(--brand-blue)",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M10 10C28 16 40 30 42 52"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 45L42 54L50 43"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
