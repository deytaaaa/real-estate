import { cn } from "@/lib/utils";

export type BadgeTone = "sale" | "rent" | "new";

export function Badge({
  children,
  tone = "new",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  const toneClass =
    tone === "sale"
      ? "bg-[var(--color-ink)] text-[var(--color-mist)]"
      : tone === "rent"
        ? "bg-[var(--color-charcoal)] text-[var(--color-mist)]"
        : "bg-[var(--color-gold)] text-[var(--color-ink)]";

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}

