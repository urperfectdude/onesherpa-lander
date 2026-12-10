"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { SectionLabel } from "@/components/section";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";

/**
 * Where submissions go is still to be confirmed. Set NEXT_PUBLIC_DEMO_FORM_ENDPOINT
 * to any endpoint that accepts a JSON POST (e.g. Formspree, a webhook). Until
 * then, the form hands off to the existing Calendly scheduler, prefilled.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_DEMO_FORM_ENDPOINT;
const CALENDLY_URL = "https://calendly.com/yecc-sales/30min";

const TEAM_SIZES = ["1–5", "6–15", "16–50", "51+"];
const CURRENT_TOOLS = ["Spreadsheets", "Accounting software only", "Another ERP", "ERPNext", "Nothing yet"];

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string; prefill?: Record<string, string> }) => void;
    };
  }
}

function loadCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(css);
    const s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("calendly"));
    document.head.appendChild(s);
  });
}

const inputClass =
  "mt-2 block h-11 w-full rounded-md border border-foreground/15 bg-card px-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 hover:border-foreground/30 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

function Field({
  label,
  htmlFor,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
        {required ? (
          <span aria-hidden className="text-accent"> *</span>
        ) : (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        )}
      </label>
      {children}
    </div>
  );
}

export function DemoForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await loadCalendly();
        window.Calendly?.initPopupWidget({ url: CALENDLY_URL, prefill: { name: data.name, email: data.email } });
      }
      track("demo_form_submit", { team_size: data.team_size, current_tool: data.current_tool });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="book-demo" aria-labelledby="book-demo-title" className="border-t border-border">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel index="10">Book a demo</SectionLabel>
          <h2
            id="book-demo-title"
            className="mt-6 text-balance text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
          >
            See your business running on simplrun.ai<span className="text-accent">.</span>
          </h2>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            In a short demo, we&apos;ll show how simplrun.ai would set up and run ERPNext for a business like yours.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {status === "done" ? (
            <div role="status" className="flex h-full flex-col justify-center rounded-lg border border-border bg-card p-10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Check aria-hidden className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <p className="mt-6 text-xl font-semibold tracking-tight">Thanks, we&apos;ll be in touch shortly to schedule your demo.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 rounded-lg border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
              <Field label="Full name" htmlFor="name" required>
                <input id="name" name="name" required autoComplete="name" className={inputClass} />
              </Field>
              <Field label="Work email" htmlFor="email" required>
                <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
              </Field>
              <Field label="Phone (WhatsApp)" htmlFor="phone" required>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
              </Field>
              <Field label="Company name" htmlFor="company" required>
                <input id="company" name="company" required autoComplete="organization" className={inputClass} />
              </Field>
              <Field label="People who would use the system" htmlFor="team_size">
                <select id="team_size" name="team_size" defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select
                  </option>
                  {TEAM_SIZES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="What do you use today?" htmlFor="current_tool">
                <select id="current_tool" name="current_tool" defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select
                  </option>
                  {CURRENT_TOOLS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Anything specific you want to see?" htmlFor="notes" className="sm:col-span-2">
                <textarea id="notes" name="notes" rows={3} className={cn(inputClass, "h-auto py-3")} />
              </Field>

              <div className="border-t border-border pt-5 sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 text-[0.95rem] font-medium text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Book a demo
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p role="alert" className="mt-3 text-sm">
                    Something went wrong. Please try again.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
