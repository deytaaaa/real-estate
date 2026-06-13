"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible((window.scrollY || 0) > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.8,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={
        "fixed bottom-8 right-8 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-gold)] text-[var(--color-ink)] shadow-sm"
      }
    >
      <ArrowUp className="h-5 w-5" />
    </motion.button>
  );
}

