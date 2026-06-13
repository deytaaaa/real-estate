"use client";

import Image from "next/image";
import { BedDouble, Bath, Ruler } from "lucide-react";
import { motion } from "framer-motion";

import type { Property } from "@/types/property";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

export function PropertyCard({
  property,
  className,
}: {
  property: Property;
  className?: string;
}) {
  const badgeTone =
    property.type === "sale" ? ("sale" as const) : ("rent" as const);

  return (
    <motion.article
      layout
      className={cn(
        "group relative flex flex-col border border-[rgba(0,0,0,0.08)]/0 bg-[rgba(232,228,223,0.45)]",
        "transition-shadow duration-300",
        className,
      )}
      initial={false}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 26px 70px rgba(0,0,0,0.10)",
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="relative w-full overflow-hidden">
        <motion.div
          style={{ willChange: "transform" }}
          className="aspect-[4/3] w-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={false}
          />
        </motion.div>

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge tone={badgeTone}>{property.type === "sale" ? "For Sale" : "For Rent"}</Badge>
          {property.tags.includes("New Listing") ? (
            <Badge tone="new">New</Badge>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-[var(--font-display)] text-2xl leading-[1.05] text-[var(--color-ink)]">
              {property.title}
            </h3>
            <p className="mt-1 text-sm leading-5 text-[var(--color-charcoal)]">
              {property.address}, {property.city}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-charcoal)]">
              Price
            </div>
            <div className="mt-1 text-xl font-semibold text-[var(--color-gold)]">
              {property.priceLabel}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="flex items-center gap-2">
            <BedDouble size={16} className="text-[var(--color-charcoal)]" />
            <span className="text-sm text-[var(--color-ink)]">
              {property.bedrooms} bd
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Bath size={16} className="text-[var(--color-charcoal)]" />
            <span className="text-sm text-[var(--color-ink)]">
              {property.bathrooms} ba
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Ruler size={16} className="text-[var(--color-charcoal)]" />
            <span className="text-sm text-[var(--color-ink)]">
              {property.sqft} sqft
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {property.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-none border border-[rgba(0,0,0,0.08)] bg-[rgba(245,242,238,0.5)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-charcoal)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "pointer-events-none h-[1px] w-full origin-left scale-x-0 bg-[var(--color-gold)] transition-transform duration-300",
          "group-hover:scale-x-100",
        )}
      />
    </motion.article>
  );
}

