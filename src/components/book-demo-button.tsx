"use client";

import type { ReactNode } from "react";
import { CornerBrackets } from "@/components/corner-brackets";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";

export const DEMO_ANCHOR = "#book-demo";

const VARIANTS = {
  primary:
    "group relative bg-accent text-accent-foreground hover:bg-accent-hover neu-accent neu-press",
  secondary: "neu-sm neu-press text-foreground hover:text-accent",
} as const;

/** Every "Book a demo" button scrolls to the demo form at the bottom of the page. */
export function BookDemoButton({
  className,
  children = "Book a demo",
  location,
  variant = "primary",
}: {
  className?: string;
  children?: ReactNode;
  location: string;
  variant?: keyof typeof VARIANTS;
}) {
  return (
    <a
      href={DEMO_ANCHOR}
      onClick={() => track("book_demo_click", { location })}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        VARIANTS[variant],
        className
      )}
    >
      {variant === "primary" && <CornerBrackets />}
      {children}
    </a>
  );
}
