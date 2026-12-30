"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

/**
 * Pure 60fps GPU spring-physics 3D tilt wrapper (zero React re-renders on pointer move).
 * Adds smooth inertial rotation, specular glare sheen, and subtle depth elevation.
 */
export function CinematicCard3D({
  children,
  className = "",
  intensity = 10,
  glareColor = "rgba(56, 189, 248, 0.16)",
  borderRadius = "5%",
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glareColor?: string;
  borderRadius?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rawOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRx, springConfig);
  const rotateY = useSpring(rawRy, springConfig);
  const glareOpacity = useSpring(rawOpacity, { stiffness: 200, damping: 26 });
  const gx = useSpring(mouseX, springConfig);
  const gy = useSpring(mouseY, springConfig);

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, ${glareColor}, transparent 68%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px * 100);
    mouseY.set(py * 100);
    rawRx.set((0.5 - py) * intensity * 2);
    rawRy.set((px - 0.5) * intensity * 2);
    rawOpacity.set(1);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawOpacity.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <div style={{ perspective: "1200px" }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          borderRadius,
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Dynamic cursor specular light */}
        <motion.div
          style={{
            background: glareBg,
            opacity: glareOpacity,
            borderRadius,
          }}
          className="pointer-events-none absolute inset-0 z-20 transition-opacity"
          aria-hidden="true"
        />
        {children}
      </motion.div>
    </div>
  );
}
