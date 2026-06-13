"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";

type Variant = "primary" | "secondary" | "ghost";

type Props = Omit<

  ButtonHTMLAttributes<HTMLButtonElement>,
  | "onDrag"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragLeave"
  | "onDragOver"
  | "onDragStart"
  | "onDrop"
  | "onDragCapture"
> & {
  variant?: Variant;
  href?: string;
};


export function Button({
  className,
  variant = "primary",
  ...props
}: Props) {

  const styles =
    variant === "primary"
      ? "bg-[var(--color-gold)] text-[var(--color-ink)] hover:opacity-95"
      : variant === "secondary"
        ? "border border-[var(--color-ink)]/20 text-[var(--color-ink)] bg-transparent hover:bg-[var(--color-mist)]"
        : "text-[var(--color-ink)] bg-transparent hover:bg-transparent underline underline-offset-4 decoration-[var(--color-gold)]/70";

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        "rounded-none inline-flex items-center justify-center gap-2 border-0 px-6 py-3 text-sm font-semibold tracking-wide transition-colors",
        styles,
        className,
      )}
      {...(props as unknown as Record<string, unknown>)}
    />
  );
}



