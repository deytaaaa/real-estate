"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Button } from "@/components/ui/Button";
import Image from "next/image";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) return;
  }, [open]);

  return (
    <header>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
        <Link href="/" className="flex items-center gap-0">
          <span className="relative h-50 w-50 overflow-hidden">
            <Image
              src="/images/logo.png"
              alt="Crown & Stone"
              fill
              className="object-contain"
              priority
            />
          </span>
          <span className="font-[var(--font-display)] text-2xl leading-none" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold tracking-[0.12em] text-[var(--color-charcoal)] uppercase hover:text-[var(--color-ink)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              onClick={() => {
                const el = document.getElementById("book-tour");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Book a Tour
            </Button>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center border border-black/10 bg-white/70"
              aria-label="Open menu"
            >
              <span className="block h-[2px] w-5 bg-[var(--color-ink)]" />
              <span className="block h-[2px] w-5 bg-[var(--color-ink)] mt-1" />
              <span className="block h-[2px] w-5 bg-[var(--color-ink)] mt-1" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden"
            >
              <div className="mx-auto max-w-7xl px-6 pb-5">
                <div className="grid gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="text-sm font-semibold tracking-[0.12em] text-[var(--color-charcoal)] uppercase hover:text-[var(--color-ink)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button
                    className="w-full"
                    onClick={() => {
                      setOpen(false);
                      const el = document.getElementById("book-tour");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Book a Tour
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      
    </header>
  );
}

