"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo } from "react";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const translateY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const headline = useMemo(
    () => [{ word: "Premium" }, { word: "Real" }, { word: "Estate" }, { word: "Listings" }],
    [],
  );

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      {/* Background tint */}
      <div className="absolute inset-0 bg-[var(--color-stone)]" />

      <div className="grid min-h-[100svh] grid-cols-1 md:grid-cols-2">
        {/* Left editorial copy */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-24 md:pl-12 md:pr-10">
          <div className="max-w-xl">
            <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
              Editorial Homes, Modern Experience
            </div>

            <h1 className="mt-4 font-[var(--font-display)] text-[52px] leading-[1.02] text-[var(--color-ink)] sm:text-[62px]">
              {headline.map((w, idx) => (
                <motion.span
                  key={w.word}
                  style={{ willChange: "transform" }}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.12 }}
                  className={idx === 0 ? "block" : "inline-block mr-3"}
                >
                  {w.word}
                </motion.span>
              ))}
            </h1>

            <p className="mt-6 max-w-prose text-[15px] leading-7 text-[var(--color-charcoal)]">
              A premium, static real estate site with disciplined typography, quiet motion,
              and a slow parallax signature hero.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.a
                href="/properties"
                style={{ willChange: "transform" }}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                className="inline-flex items-center justify-center bg-[var(--color-gold)] px-7 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)]"
              >
                Browse Listings
              </motion.a>

              <motion.a
                href="/contact"
                style={{ willChange: "transform" }}
                whileHover={prefersReducedMotion ? undefined : { opacity: 0.9 }}
                className="inline-flex items-center justify-center text-sm font-semibold tracking-wide text-[var(--color-ink)] underline decoration-[var(--color-gold)]/70 underline-offset-4"
              >
                Request a Tour
              </motion.a>
            </div>
          </div>
        </div>

        {/* Right full-bleed parallax image */}
        <div className="relative md:min-h-[100svh]">
          <motion.div
            style={{ willChange: "transform", ...(prefersReducedMotion ? {} : { y: translateY }) }}
            className="absolute inset-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1600&q=80"
              alt="Featured property"
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-stone)]/0 via-[var(--color-stone)]/0 to-[var(--color-stone)]/60" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2">
        <motion.div
          style={{ willChange: "transform" }}
          initial={{ opacity: 0, y: 10 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -8, 0] }
          }
          transition={{ duration: 1.6, repeat: prefersReducedMotion ? 0 : Infinity, repeatType: "loop", ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="h-[36px] w-[1px] bg-black/10" />
            <div className="grid h-10 w-10 place-items-center border border-black/10 bg-white/40">
              <ArrowDown className="h-5 w-5 text-[var(--color-ink)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

