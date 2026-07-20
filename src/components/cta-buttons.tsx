import { ArrowRight } from "lucide-react";
import { BookDemoButton } from "@/components/book-demo-button";
import { CornerBrackets } from "@/components/corner-brackets";
import { cn } from "@/lib/cn";

const SIGNUP_URL = "https://onesherpa.yecc.tech/signup";

/**
 * Primary "Sign Up" + secondary "Book Demo" CTA pair, shared by the hero
 * and the closing CTA band.
 */
export function CTAButtons({ className, size = "lg" }: { className?: string; size?: "lg" | "md" }) {
  const sizeClasses = size === "lg" ? "px-6 py-3.5 text-base" : "px-5 py-3 text-[0.95rem]";

  return (
    <div className={cn("flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center", className)}>
      <BookDemoButton
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card font-medium text-foreground shadow-sm transition-colors hover:bg-accent-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto",
          sizeClasses
        )}
      >
        Book Demo
      </BookDemoButton>
      <a
        href={SIGNUP_URL}
        className={cn(
          "group relative inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent font-medium text-accent-foreground shadow-sm transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto",
          sizeClasses
        )}
      >
        <CornerBrackets />
        Sign Up
        <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}
