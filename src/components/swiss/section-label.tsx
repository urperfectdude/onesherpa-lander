import type { ReactNode } from "react";

/** Swiss-style section index: number, short rule, name. */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="h-px w-8 bg-foreground/25" />
      {children}
    </p>
  );
}

/** Section shell: hairline on top, shared container width and rhythm. */
export function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-border ${className}`}>
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">{children}</div>
    </section>
  );
}

/** Left-column heading block used by every section (4 of 12 columns on desktop). */
export function SectionIntro({ id, index, label, title, children }: { id: string; index: string; label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div>
      <SectionLabel index={index}>{label}</SectionLabel>
      <h2 id={`${id}-title`} className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {children && <div className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</div>}
    </div>
  );
}
