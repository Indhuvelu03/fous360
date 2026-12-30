"use client";

import { motion, useReducedMotion } from "framer-motion";

export function WaveHeroBackdrop() {
  const reducedMotion = useReducedMotion();
  const outerArc = {
    initial: reducedMotion ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: reducedMotion
      ? { duration: 0 }
      : {
          pathLength: { duration: 1.8, ease: "easeInOut" as const },
          opacity: { duration: 0.45 },
        },
  };
  const innerArc = {
    initial: reducedMotion ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: reducedMotion
      ? { duration: 0 }
      : {
          pathLength: { duration: 2.2, delay: 0.2, ease: "easeInOut" as const },
          opacity: { duration: 0.5, delay: 0.2 },
        },
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Mobile-only subtle curves designed for portrait screens */}
      <svg
        className="absolute inset-0 h-full w-full sm:hidden"
        viewBox="0 0 420 820"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="hero-mobile-arc-a" x1="0" y1="540" x2="420" y2="620" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9CCBFF" stopOpacity="0" />
            <stop offset=".5" stopColor="#8EBEFF" stopOpacity=".42" />
            <stop offset="1" stopColor="#9CCBFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-mobile-arc-b" x1="0" y1="600" x2="420" y2="680" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A8D4FF" stopOpacity="0" />
            <stop offset=".5" stopColor="#7CC4FF" stopOpacity=".28" />
            <stop offset="1" stopColor="#A8D4FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d="M-30 610C95 515 325 515 450 610"
          stroke="url(#hero-mobile-arc-a)"
          strokeWidth="2"
          strokeLinecap="round"
          {...outerArc}
        />
        <motion.path
          d="M-20 675C100 585 320 585 440 675"
          stroke="url(#hero-mobile-arc-b)"
          strokeWidth="1.5"
          strokeDasharray="6 10"
          strokeLinecap="round"
          {...innerArc}
        />
      </svg>

      {/* Desktop & tablet arcs */}
      <svg
        className="hidden sm:block absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hero-outer-arc" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9CCBFF" stopOpacity="0" />
            <stop offset=".22" stopColor="#9CCBFF" stopOpacity=".1" />
            <stop offset=".5" stopColor="#8EBEFF" stopOpacity=".5" />
            <stop offset=".78" stopColor="#9CCBFF" stopOpacity=".1" />
            <stop offset="1" stopColor="#9CCBFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-outer-glow" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9CCBFF" stopOpacity="0" />
            <stop offset=".22" stopColor="#9CCBFF" stopOpacity=".02" />
            <stop offset=".5" stopColor="#8EBEFF" stopOpacity=".2" />
            <stop offset=".78" stopColor="#9CCBFF" stopOpacity=".02" />
            <stop offset="1" stopColor="#9CCBFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-inner-arc" x1="160" y1="0" x2="1280" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A8D4FF" stopOpacity="0" />
            <stop offset=".5" stopColor="#9FD0FF" stopOpacity=".38" />
            <stop offset="1" stopColor="#A8D4FF" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-arc-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <motion.path
          d="M180 760A540 510 0 0 1 720 250"
          stroke="url(#hero-outer-glow)"
          strokeWidth="12"
          strokeLinecap="round"
          filter="url(#hero-arc-glow)"
          {...outerArc}
        />
        <motion.path
          d="M1260 760A540 510 0 0 0 720 250"
          stroke="url(#hero-outer-glow)"
          strokeWidth="12"
          strokeLinecap="round"
          filter="url(#hero-arc-glow)"
          {...outerArc}
        />
        <motion.path
          d="M180 760A540 510 0 0 1 720 250"
          stroke="url(#hero-outer-arc)"
          strokeWidth="2"
          strokeLinecap="round"
          {...outerArc}
        />
        <motion.path
          d="M1260 760A540 510 0 0 0 720 250"
          stroke="url(#hero-outer-arc)"
          strokeWidth="2"
          strokeLinecap="round"
          {...outerArc}
        />

        <motion.path
          d="M320 760A400 430 0 0 1 720 330"
          stroke="url(#hero-inner-arc)"
          strokeWidth="1.5"
          strokeDasharray="7 12"
          strokeLinecap="round"
          {...innerArc}
        />
        <motion.path
          d="M1120 760A400 430 0 0 0 720 330"
          stroke="url(#hero-inner-arc)"
          strokeWidth="1.5"
          strokeDasharray="7 12"
          strokeLinecap="round"
          {...innerArc}
        />
      </svg>
      <div className="absolute -left-40 top-[18%] h-[26rem] w-[26rem] rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute -right-32 bottom-[-12%] h-[30rem] w-[30rem] rounded-full bg-blue-200/25 blur-3xl" />
    </div>
  );
}
