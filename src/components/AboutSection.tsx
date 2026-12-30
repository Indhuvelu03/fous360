"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Briefcase, Clock, Globe2, ShieldCheck, Workflow } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/focusData";
import { HighlightBrush } from "./BrandAssets";

function AnimatedCounter({
  value,
  suffix,
  color,
}: {
  value: number;
  suffix: string;
  color: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: "some" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) {
      setDisplay(0);
      return;
    }
    const duration = 1200;
    const start = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="text-4xl font-medium tracking-tight tabular-nums leading-none sm:text-5xl"
      style={{ color }}
    >
      {display}
      {suffix}
    </div>
  );
}

const STAT_ICONS = [Briefcase, Clock, Globe2];

export function AboutSection() {
  const [headlineLead, headlineAccent] = ABOUT_CONTENT.headline.split(" and ");
  const accentWords = headlineAccent.split(" ");
  const finalAccentWord = accentWords.pop();

  return (
    <section id="about" className="section-theme theme-reviews relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <span className="section-kicker section-kicker-pink mb-6">
              <span className="h-2 w-2 rounded-full bg-brand-pink" />
              {ABOUT_CONTENT.heading}
            </span>
            <h2 className="section-title mt-2 text-3xl font-medium leading-[1.1] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              {headlineLead}{" "}
              <span className="text-brand-blue">
                and {accentWords.join(" ")}{" "}
                <span className="relative inline-block">
                  {finalAccentWord}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 z-0 block h-2 w-full"
                  >
                    <HighlightBrush className="h-full w-full" />
                  </span>
                </span>
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700 sm:text-xl">
              {ABOUT_CONTENT.sublead}
            </p>

            <div className="mt-12 border-t border-brand-cyan/20 pt-8 sm:pt-10">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
                {ABOUT_CONTENT.stats.map((stat, index) => {
                  const StatIcon = STAT_ICONS[index % STAT_ICONS.length];
                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col items-center text-center sm:items-start sm:text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border sm:h-11 sm:w-11"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${stat.color} 12%, white)`,
                            borderColor: `color-mix(in srgb, ${stat.color} 28%, white)`,
                            color: stat.color,
                          }}
                        >
                          <StatIcon className="h-5 w-5" strokeWidth={2} />
                        </span>
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />
                      </div>
                      <div className="mt-2.5 text-sm font-medium text-brand-navy sm:text-base">
                        {stat.label}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative mb-7 min-h-[280px] overflow-hidden rounded-[5%] border border-brand-cyan/25 sm:min-h-[320px]">
              <Image
                src="/about-team-unsplash.jpg"
                alt="A team collaborating around a table with laptops"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-brand-navy/20" />
              <div className="relative flex min-h-[280px] flex-col justify-between p-6 sm:min-h-[320px] sm:p-8">
                <div className="flex w-full items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-navy">
                  <span className="rounded-full bg-white/90 px-3 py-2">Focus Hub 360</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-brand-blue">
                    <Globe2 aria-hidden="true" className="h-3.5 w-3.5" />
                    Global delivery
                  </span>
                </div>

                <div className="grid w-full grid-cols-3 gap-2">
                  {[
                    { label: "Engineering", icon: Workflow },
                    { label: "Digital", icon: Globe2 },
                    { label: "Governance", icon: ShieldCheck },
                  ].map((capability) => (
                    <div
                      key={capability.label}
                      className="flex items-center justify-center gap-1.5 rounded-[5%] border border-white/90 bg-white/90 px-2 py-2 text-[10px] font-semibold text-brand-navy sm:text-xs"
                    >
                      <capability.icon
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-brand-blue"
                      />
                      {capability.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
