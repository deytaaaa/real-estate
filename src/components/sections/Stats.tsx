"use client";

import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { useInView } from "@/hooks/useInView";
import { motion } from "framer-motion";

export function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  const stats = [
    { value: 350, suffix: "+", label: "Properties Sold" },
    { value: 12, suffix: " Years", label: "Experience" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div ref={ref} className="grid gap-6 md:grid-cols-3">
          {stats.map((s, idx) => (
            <motion.div
              key={s.label}
              style={{ willChange: "transform" }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.1 }}
              className="rounded-none border border-black/10 bg-[var(--color-mist)]/60 p-7"
            >

              <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
                {s.label}
              </div>
              <div className="mt-3 font-[var(--font-display)] text-[52px] leading-[1.0] text-[var(--color-ink)]">
                <AnimatedNumber value={s.value} suffix={s.suffix} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

