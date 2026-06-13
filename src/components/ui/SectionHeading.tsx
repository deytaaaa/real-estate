import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center" : "text-left",
        "max-w-2xl",
        className,
      )}
    >
      <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-charcoal)]">
        {eyebrow}
      </div>
      <h2
        className={cn(
          "mt-3 font-[var(--font-display)] text-[42px] leading-[1.03] text-[var(--color-ink)]",
          align === "center" && "mx-auto",
          "sm:text-[52px]",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-7 text-[var(--color-charcoal)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

