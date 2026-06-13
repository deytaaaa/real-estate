"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

export function CTABanner() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="book-tour" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-none border border-black/10">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1600&q=80"
              alt="Dream home"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-[rgba(245,242,238,0.72)]" />

          <motion.div
            style={{ willChange: "transform" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative p-10 md:p-14"
          >
            <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
              Find Your Dream Home
            </div>
            <h2 className="mt-3 font-[var(--font-display)] text-[48px] leading-[1.02]">
              A curated path to keys
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--color-charcoal)]">
              Tell us what you want. We’ll shortlist the best matches and book a
              tour—calmly, clearly, and quickly.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-[var(--color-gold)] px-8 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)]"
              >
                Book a Tour
              </a>
              <a
                href="/properties"
                className="inline-flex items-center justify-center border border-black/10 bg-transparent px-8 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)] hover:bg-white/50"
              >
                Explore Listings
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

