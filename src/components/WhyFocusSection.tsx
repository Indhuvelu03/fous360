import { Award, Shield, Target, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { HighlightBrush } from "./BrandAssets";

const VALUE_CARDS = [
  {
    title: "Strategy To Launch",
    eyebrow: "Clear project direction",
    description:
      "We turn rough ideas into clear product scope, user flows, and launch-ready execution.",
    icon: Zap,
    color: "var(--brand-yellow)",
    surface: "color-mix(in srgb, var(--brand-yellow) 32%, white)",
  },
  {
    title: "Design That Converts",
    eyebrow: "Premium product polish",
    description:
      "Every screen is built to look refined, feel intuitive, and guide users toward action.",
    icon: Award,
    color: "var(--brand-cyan)",
    surface: "color-mix(in srgb, var(--brand-cyan) 30%, white)",
  },
  {
    title: "Engineering That Scales",
    eyebrow: "Built for growth",
    description:
      "From MVPs to large-scale systems, we build foundations that stay fast and stable as you grow.",
    icon: Target,
    color: "var(--brand-pink)",
    surface: "color-mix(in srgb, var(--brand-pink) 24%, white)",
  },
  {
    title: "Growth Support Built In",
    eyebrow: "Beyond development",
    description:
      "We support visibility, SEO, automation, and digital growth so your product performs after launch.",
    icon: Shield,
    color: "var(--brand-green)",
    surface: "color-mix(in srgb, var(--brand-green) 34%, white)",
  },
];

export function WhyFocusSection() {
  return (
    <section
      aria-labelledby="why-focus-title"
      className="relative py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: "color-mix(in srgb, var(--brand-green) 8%, white)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <span className="section-kicker section-kicker-pink">
            <span className="h-2 w-2 rounded-full bg-brand-pink" />
            Why Focus
          </span>
          <h2
            id="why-focus-title"
            className="section-title mt-6 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl lg:text-6xl"
          >
            One team for{" "}
            <span className="text-brand-blue">
              build and{" "}
              <span className="relative inline-block">
                <span className="relative z-10">growth.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 z-0 block h-2.5 w-full"
                >
                  <HighlightBrush className="h-full w-full" />
                </span>
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            We combine product thinking, modern design, strong engineering, and digital growth
            support to help brands launch with more confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6 lg:pb-20">
          {VALUE_CARDS.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.52, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
              className={`why-focus-card relative flex min-h-[300px] flex-col overflow-hidden rounded-[5%] p-6 shadow-[0_24px_60px_-38px_rgba(6,26,58,0.3)] sm:min-h-[380px] sm:p-7 lg:min-h-[410px] ${
                index % 2 === 1 ? "lg:translate-y-20" : ""
              }`}
              style={{ backgroundColor: card.surface }}
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/55 text-brand-navy">
                  <card.icon
                    aria-hidden="true"
                    className="h-6 w-6"
                    color={card.color}
                    strokeWidth={1.8}
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: card.color }}
                />
              </div>

              <div className="mt-auto pt-10 sm:pt-14">
                <h3 className="max-w-[14ch] text-2xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-[1.75rem]">
                  {card.title}
                </h3>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500 sm:mt-5">
                  {card.eyebrow}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
