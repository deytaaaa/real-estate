"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { properties } from "@/data/properties";

type Filter = "all" | "sale" | "rent";

export default function PropertiesPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return properties;
    return properties.filter((p) => p.type === filter);
  }, [filter]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
                Listings
              </div>
              <h1 className="mt-3 font-[var(--font-display)] text-[54px] leading-[1.02]">
                Properties curated with clarity
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--color-charcoal)]">
                Filter by sale or rent—every card is editorial, detailed, and
                animated.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {(
                [
                  { key: "all", label: "All" },
                  { key: "sale", label: "For Sale" },
                  { key: "rent", label: "For Rent" },
                ] as const
              ).map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFilter(item.key)}
                    className={
                      active
                        ? "rounded-none bg-[var(--color-ink)] text-[var(--color-mist)] px-4 py-2 text-sm font-semibold tracking-[0.12em] uppercase"
                        : "rounded-none border border-black/10 bg-[rgba(232,228,223,0.45)] px-4 py-2 text-sm font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-mist)]/60"
                    }
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              {filtered.map((p, idx) => (
                <motion.div
                  key={p.id}
                  style={{ willChange: "transform" }}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: idx * 0.03 }}
                >
                  <PropertyCard property={p} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

