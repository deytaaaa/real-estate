"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Button } from "@/components/ui/Button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      <div
        className={
          "mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 bg-[#F5F2EE]" 
        }
      >
        <Link href="/" className="flex items-center gap-0">
          <span className="relative h-20 w-50 overflow-hidden">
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

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px]"
          aria-label="Open menu"
        >
          <span className="block h-[2px] w-6 bg-[var(--color-ink)] rounded-full transition-all" />
          <span className="block h-[2px] w-6 bg-[var(--color-ink)] rounded-full transition-all" />
          <span className="block h-[2px] w-6 bg-[var(--color-ink)] rounded-full transition-all" />
        </button>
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

