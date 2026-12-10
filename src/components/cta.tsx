"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";

export const DEMO_ANCHOR = "#book-demo";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const ctaSizes = { sm: "h-9 px-3.5 text-sm", lg: "h-12 px-6 text-[0.95rem]" } as const;

/** Every "Book a demo" button scrolls to the demo form at the bottom of the page. */
export function BookDemoLink({
  location,
  size = "lg",
  className,
  children = "Book a demo",
}: {
  location: string;
  size?: keyof typeof ctaSizes;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={DEMO_ANCHOR}
      onClick={() => track("book_demo_click", { location })}
      className={cn(base, ctaSizes[size], "group bg-accent text-accent-foreground hover:bg-accent-hover", className)}
    >
      {children}
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}

/** Quiet outlined link for secondary actions. */
export function SecondaryLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={cn(base, ctaSizes.lg, "border border-foreground/15 bg-card text-foreground hover:border-foreground/40", className)}
    >
      {children}
    </a>
  );
}
