import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

/** One heading + one supporting line: the skimmable top of every section. */
export function SectionHeader({
  eyebrow,
  title,
  children,
  className,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <p className="neu-inset mb-4 inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-accent">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {children && (
        <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">{children}</p>
      )}
    </Reveal>
  );
}
