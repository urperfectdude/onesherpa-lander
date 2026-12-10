"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DEMO_URL, SIGNUP_URL } from "@/components/swiss/links";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const sizes = { sm: "h-9 px-3.5 text-sm", lg: "h-12 px-6 text-[0.95rem]" } as const;

export function SignUpLink({ location, size = "lg", className }: { location: string; size?: keyof typeof sizes; className?: string }) {
  return (
    <a
      href={SIGNUP_URL}
      onClick={() => track("sign_up_click", { location })}
      className={cn(base, sizes[size], "group bg-accent text-accent-foreground hover:bg-accent-hover", className)}
    >
      Sign up
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}

export function DemoLink({ location, size = "lg", className }: { location: string; size?: keyof typeof sizes; className?: string }) {
  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("book_demo_click", { location })}
      className={cn(base, sizes[size], "border border-foreground/15 bg-card text-foreground hover:border-foreground/40", className)}
    >
      Book a demo
      <ArrowUpRight aria-hidden className="h-4 w-4 text-muted-foreground" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
