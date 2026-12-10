"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { SIGNUP_URL } from "@/components/swiss/links";
import { track } from "@/lib/track";

const EXAMPLES = [
  "Set up ERPNext for a 12-person trading company",
  "Add an approval step for purchase orders over 5,000",
  "Import last year's customers from a spreadsheet",
  "Let sales see customers, but not cost prices",
];

const CHIPS = [
  { label: "Approve large POs", prompt: EXAMPLES[1] },
  { label: "Import customers", prompt: EXAMPLES[2] },
  { label: "Hide cost prices", prompt: EXAMPLES[3] },
];

/**
 * The hero's single invitation. Submitting hands the prompt to sign-up
 * as ?prompt=… so the product can pick it up after the account exists.
 */
export function HeroPrompt() {
  const reduce = useReducedMotion();
  const [value, setValue] = useState("");
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce || value) return;
    const t = setInterval(() => setI((n) => (n + 1) % EXAMPLES.length), 3200);
    return () => clearInterval(t);
  }, [reduce, value]);

  return (
    <div>
      <form
        action={SIGNUP_URL}
        method="get"
        onSubmit={() => track("sign_up_click", { location: "hero_prompt" })}
        className="rounded-xl border border-foreground/15 bg-card shadow-[0_20px_40px_-28px_color-mix(in_oklab,var(--foreground)_30%,transparent)] transition-colors focus-within:border-accent"
      >
        <label htmlFor="hero-prompt" className="block px-5 pt-4 text-sm font-medium text-foreground sm:px-6 sm:pt-5">
          Hi there, what do you want to make?
        </label>
        <div className="flex items-end gap-3 px-5 pb-4 pt-1 sm:px-6">
          <textarea
            id="hero-prompt"
            name="prompt"
            rows={2}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder={EXAMPLES[i]}
            className="min-h-[3.25rem] flex-1 resize-none bg-transparent py-1 text-lg leading-snug text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Start building"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowUp aria-hidden className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-center justify-between border-t border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground sm:px-6">
          <span>ERPNext · connected</span>
          <span className="hidden sm:inline">Enter to start</span>
        </div>
      </form>

      <ul aria-label="Example requests" className="mt-4 flex flex-wrap items-center gap-2">
        <li aria-hidden className="mr-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Try</li>
        {CHIPS.map((ex) => (
          <li key={ex.label}>
            <button
              type="button"
              onClick={() => {
                setValue(ex.prompt);
                document.getElementById("hero-prompt")?.focus();
              }}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {ex.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
