import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Swiss-style index: number, short rule, name. */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="h-px w-8 bg-foreground/25" />
      {children}
    </p>
  );
}

/** Section shell: hairline on top, shared container width and vertical rhythm. */
export function Section({
  id,
  children,
  className,
  tone = "plain",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  tone?: "plain" | "subtle";
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("border-t border-border", tone === "subtle" && "bg-background-subtle", className)}
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">{children}</div>
    </section>
  );
}

/** Heading block every section opens with: index label, title, one supporting line. */
export function SectionIntro({
  id,
  index,
  label,
  title,
  children,
  className,
  split = false,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Full-width intro: title across 7 columns, supporting text in the last 5. */
  split?: boolean;
}) {
  if (split) {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8", className)}>
        <div className="lg:col-span-7">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2
            id={`${id}-title`}
            className="mt-6 text-balance text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
          >
            {title}
          </h2>
        </div>
        {children && (
          <div className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-4 lg:col-start-9">
            {children}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <SectionLabel index={index}>{label}</SectionLabel>
      <h2
        id={`${id}-title`}
        className="mt-6 text-balance text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
      >
        {title}
      </h2>
      {children && (
        <div className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</div>
      )}
    </div>
  );
}
