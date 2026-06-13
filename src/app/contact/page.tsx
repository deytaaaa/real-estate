"use client";

import { useId } from "react";
import { motion } from "framer-motion";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  const id = useId();

  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        placeholder={placeholder ?? " "}
        className="peer w-full rounded-none border border-black/10 bg-transparent px-4 py-4 text-sm text-[var(--color-ink)] outline-none placeholder-transparent focus:border-[var(--color-gold)]"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 origin-left -translate-y-0 text-sm text-[var(--color-charcoal)] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:-translate-y-1 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.18em]"
      >
        {label}
      </label>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 pt-24">
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 md:grid-cols-2 md:items-start">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
                  Contact
                </div>
                <h1 className="mt-3 font-[var(--font-display)] text-[54px] leading-[1.02]">
                  Let’s plan your next move
                </h1>
                <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[var(--color-charcoal)]">
                  This form is static UI—built to feel premium and calm.
                </p>

                <motion.form
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="mt-10 space-y-4"
                >
                  <Field label="Full Name" />
                  <Field label="Email" type="email" />
                  <Field label="Phone" type="tel" />
                  <div className="relative">
                    <textarea
                      placeholder=" "
                      className="peer min-h-[140px] w-full resize-none rounded-none border border-black/10 bg-transparent px-4 py-4 text-sm text-[var(--color-ink)] outline-none placeholder-transparent focus:border-[var(--color-gold)]"
                    />
                    <label className="pointer-events-none absolute left-4 top-4 origin-left -translate-y-0 text-sm text-[var(--color-charcoal)] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:-translate-y-1 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.18em]">
                      Message
                    </label>
                  </div>

                  <button
                    type="button"
                    className="inline-flex w-full items-center justify-center bg-[var(--color-gold)] px-6 py-4 text-sm font-semibold tracking-wide text-[var(--color-ink)]"
                  >
                    Request a Tour
                  </button>
                </motion.form>
              </div>

              <div className="rounded-none border border-black/10 bg-[rgba(232,228,223,0.55)] overflow-hidden">
                <div className="p-6">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
                    Studio Address
                  </div>
                  <div className="mt-3 font-[var(--font-display)] text-[34px] leading-[1.06]">
                    88 Atelier Blvd
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-charcoal)]">
                    Lakeside • Open daily 9am–6pm
                  </p>

                  <div className="mt-6 grid gap-3 text-sm text-[var(--color-charcoal)]">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 bg-[var(--color-gold)]" />
                      +1 (555) 014-2030
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 bg-[var(--color-gold)]" />
                      hello@crownandstone.example
                    </div>
                  </div>
                </div>

                <div className="h-[300px] w-full bg-white/30">
                  <div className="h-full w-full bg-[linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px]">
                    <div className="flex h-full items-center justify-center">
                      <div className="rounded-none border border-black/10 bg-white/60 px-6 py-3 text-sm font-semibold tracking-wide text-[var(--color-ink)]">
                        Map placeholder
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

