"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";

export function HowItWorks() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  const steps = [
    {
      title: "Search",
      desc: "Discover listings curated for design, location, and value.",
    },
    {
      title: "Tour",
      desc: "Editorial walkthroughs—light, layout, and neighborhood clarity.",
    },
    {
      title: "Close",
      desc: "Calm guidance from offer to keys, with transparent next steps.",
    },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
              Process
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-[44px] leading-[1.04]">
              Search with intention.
            </h2>
          </div>
        </div>

        <div ref={ref} className="mt-10 grid gap-7 md:grid-cols-3">
          {steps.map((s, idx) => (
            <motion.div
              key={s.title}
              style={{ willChange: "transform" }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
              className="rounded-none border border-black/10 bg-[var(--color-mist)]/50 p-7"
            >
              <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
                Step {idx + 1}
              </div>
              <div className="mt-3 font-[var(--font-display)] text-[30px] leading-[1.1]">
                {s.title}
              </div>
              <p className="mt-3 text-[15px] leading-7 text-[var(--color-charcoal)]">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

