"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CornerBrackets } from "@/components/corner-brackets";
import { Reveal } from "@/components/reveal";
import { track } from "@/lib/track";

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
  "neu-inset mt-2 block w-full rounded-xl border-0 px-4 py-3 text-sm text-foreground transition-shadow placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring/40";

function Field({ label, htmlFor, required, children, className }: { label: string; htmlFor: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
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
  const reduce = useReducedMotion();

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
        window.Calendly?.initPopupWidget({
          url: CALENDLY_URL,
          prefill: { name: data.name, email: data.email },
        });
      }
      track("demo_form_submit", { team_size: data.team_size, current_tool: data.current_tool });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="book-demo" aria-labelledby="demo-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <Reveal className="neu grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <div>
            <h2 id="demo-title" className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              See your business running on simplrun.ai.
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              In a short demo, we&apos;ll show how simplrun.ai would set up and run ERPNext for a
              business like yours.
            </p>
          </div>

          {status === "done" ? (
            <div role="status" className="neu-inset flex flex-col items-center justify-center rounded-3xl p-10 text-center">
              <span className="neu flex h-16 w-16 items-center justify-center rounded-full">
                <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden>
                  <motion.path
                    d="M5 12.5 l4.5 4.5 L19 7.5"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                  />
                </svg>
              </span>
              <p className="mt-4 text-lg font-medium text-foreground">
                Thanks. We&apos;ll be in touch shortly to schedule your demo.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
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
                  <option value="" disabled>Select</option>
                  {TEAM_SIZES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="What do you use today?" htmlFor="current_tool">
                <select id="current_tool" name="current_tool" defaultValue="" className={inputClass}>
                  <option value="" disabled>Select</option>
                  {CURRENT_TOOLS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Anything specific you want to see?" htmlFor="notes" className="sm:col-span-2">
                <textarea id="notes" name="notes" rows={3} className={inputClass} />
              </Field>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="neu-accent neu-press group relative inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-base font-medium text-accent-foreground hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto"
                >
                  <CornerBrackets />
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    <>
                      Book a demo
                      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p role="alert" className="mt-3 text-sm text-foreground">
                    Something went wrong. Please try again.
                  </p>
                )}
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
