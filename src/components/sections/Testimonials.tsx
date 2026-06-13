"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";

const testimonials = [
  {
    quote:
      "The experience felt curated—every detail was intentional. We found the right home without the usual chaos.",
    name: "Elena R.",
    role: "Homeowner",
  },
  {
    quote:
      "Clear, calm, and genuinely premium. The site’s walkthrough style mirrored the agent’s professionalism.",
    name: "Marcus T.",
    role: "First-time Buyer",
  },
  {
    quote:
      "From search to closing, everything was organized. The visuals were beautiful and the process was effortless.",
    name: "Sofia K.",
    role: "Relocation",
  },
];

export function Testimonials() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div ref={ref} className="flex items-end justify-between gap-6">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
              Testimonials
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-[44px] leading-[1.04]">
              Quiet confidence from clients
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {testimonials.slice(0, 3).map((t, idx) => (
            <motion.figure
              key={t.name}
              style={{ willChange: "transform" }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.15 }}
              className="rounded-none border border-black/10 bg-[var(--color-mist)]/45 p-7"
            >
              <blockquote className="text-[15px] leading-7 text-[var(--color-charcoal)]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <div className="font-semibold text-[var(--color-ink)]">{t.name}</div>
                <div className="text-sm text-[var(--color-charcoal)]">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

