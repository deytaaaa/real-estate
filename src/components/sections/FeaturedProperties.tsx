"use client";

import { motion } from "framer-motion";

import { properties } from "@/data/properties";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { useInView } from "@/hooks/useInView";

export function FeaturedProperties() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const featured = properties.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={ref}
          className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
              Featured
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-[44px] leading-[1.04]">
              Editorial selection of homes
            </h2>
          </div>
        </div>

        <motion.div
          className="mt-10 grid gap-7 md:grid-cols-3"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {featured.map((p, idx) => (
            <motion.div
              key={p.id}
              style={{ willChange: "transform" }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.05 }}
            >
              <PropertyCard property={p} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

