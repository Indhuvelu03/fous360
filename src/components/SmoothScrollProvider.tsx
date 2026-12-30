"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

/**
 * Global butter-smooth Lenis inertia scrolling + glowing top scroll progress ribbon.
 * Works cleanly on mouse wheel, trackpad, touch, and anchor links.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Ensure smooth in-page hash scrolling plays nicely with Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a[href^='#']") as
        | HTMLAnchorElement
        | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.25 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Cinematic glowing scroll progress ribbon */}
      <motion.div
        style={{ scaleX: smoothScaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 inset-x-0 h-[3px] z-[90] pointer-events-none bg-gradient-to-r from-sky-400 via-indigo-500 to-teal-400 shadow-[0_0_12px_rgba(14,165,233,0.75)]"
        aria-hidden="true"
      />
      {children}
    </MotionConfig>
  );
}
