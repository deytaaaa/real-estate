"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useInView } from "@/hooks/useInView";

function formatNumber(value: number, suffix?: string) {
  const rounded = Math.floor(value);
  return `${rounded}${suffix ?? ""}`;
}

export function AnimatedNumber({
  value,
  duration = 1.5,
  suffix = "",
  className,
  prefix = "",
}: {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>({
    threshold: 0.3,
  });

  const target = useMemo(() => value, [value]);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) return;

    let raf = 0;
    const start = performance.now();
    const from = 0;

    const tick = (t: number) => {
      const elapsed = (t - start) / 1000;
      const p = Math.min(1, elapsed / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - p, 3);
      const next = from + (target - from) * eased;
      setDisplay(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, inView, prefersReducedMotion, target]);


  const shownValue = prefersReducedMotion ? target : display;

  return (
    <span
      ref={ref}
      className={className}
      aria-label={`${prefix}${target}${suffix}`}
    >
      <motion.span
        style={{ willChange: "transform" }}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {prefix}
        {formatNumber(shownValue, suffix)}
      </motion.span>
    </span>
  );
}


