"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, FileSpreadsheet, Sparkles } from "lucide-react";
import { Section, SectionIntro } from "@/components/swiss/section-label";
import { cn } from "@/lib/cn";

type Convo = {
  key: string;
  n: string;
  label: string;
  ask: string;
  file?: string;
  reply: string;
  steps: string[];
  status: string;
};

const CONVOS: Convo[] = [
  {
    key: "implement",
    n: "01",
    label: "Implement",
    ask: "Set up ERPNext for a 12-person trading company. We buy in bulk from suppliers and sell to retailers.",
    reply: "Here's a starting setup for Acme Trading:",
    steps: [
      "Company, currency and fiscal year configured",
      "Buying, Selling and Stock enabled",
      "Standard chart of accounts applied",
      "Roles created for Sales, Purchase and Accounts",
    ],
    status: "Ready to review",
  },
  {
    key: "customize",
    n: "02",
    label: "Customize",
    ask: "Purchase orders over 5,000 should need my approval before they go out.",
    reply: "Added an approval workflow to Purchase Order:",
    steps: [
      "States: Draft → Pending approval → Approved",
      "Condition: grand total above 5,000",
      "Approver role: Owner",
      "Approver is notified when an order is submitted",
    ],
    status: "Published to Acme Trading",
  },
  {
    key: "run",
    n: "03",
    label: "Run",
    ask: "Import last year's customers from this file.",
    file: "customers_2025.xlsx",
    reply: "Mapped your sheet to the Customer DocType:",
    steps: [
      "9 columns matched to Customer fields",
      "1,284 rows checked",
      "6 rows flagged: missing email",
      "1,278 customers ready to import",
    ],
    status: "Waiting for your go-ahead",
  },
];

const TINTS = ["bg-tint-violet-soft text-tint-violet", "bg-tint-amber-soft text-tint-amber", "bg-tint-green-soft text-tint-green"];

export function Workspace() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const c = CONVOS[active];

  return (
    <Section id="workspace">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionIntro id="workspace" index="01" label="Workspace" title="Say it. Watch it get configured.">
            <p>
              The chat is where the work happens. Describe a change the way you&apos;d explain it to a colleague; simplrun turns it
              into ERPNext configuration and shows every step it took.
            </p>
          </SectionIntro>

          <div role="tablist" aria-label="Stage" className="mt-10 flex flex-col border-t border-border">
            {CONVOS.map((cv, i) => (
              <button
                key={cv.key}
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${uid}-panel`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
                    const next = (active + d + CONVOS.length) % CONVOS.length;
                    setActive(next);
                    document.getElementById(`${uid}-tab-${next}`)?.focus();
                  }
                }}
                className={cn(
                  "flex items-baseline gap-4 border-b border-border py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span className={cn("font-mono text-xs", i === active ? "text-accent" : "text-foreground/40")}>{cv.n}</span>
                <span className="text-lg font-medium tracking-tight">{cv.label}</span>
                <span
                  aria-hidden
                  className={cn("ml-auto h-px self-center bg-accent transition-all duration-300", i === active ? "w-10" : "w-0")}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-5 py-3">
              <p className="text-sm font-medium">Chat</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Acme Trading · ERPNext</p>
            </div>

            <div
              id={`${uid}-panel`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${active}`}
              className="min-h-[440px] bg-background-subtle/60 px-5 py-8 sm:px-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={c.key}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {/* user turn */}
                  <div className="ml-auto max-w-[85%] sm:max-w-[70%]">
                    <div className="rounded-lg rounded-br-sm bg-foreground px-4 py-3 text-[0.95rem] leading-relaxed text-background">
                      {c.ask}
                    </div>
                    {c.file && (
                      <div className="mt-2 ml-auto flex w-fit items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs">
                        <FileSpreadsheet aria-hidden className="h-4 w-4 text-tint-green" />
                        {c.file}
                      </div>
                    )}
                  </div>

                  {/* assistant turn */}
                  <div className="flex gap-3">
                    <span aria-hidden className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.95rem] text-foreground">{c.reply}</p>
                      <ol className="mt-4 overflow-hidden rounded-lg border border-border bg-card">
                        {c.steps.map((s, i) => (
                          <motion.li
                            key={s}
                            initial={reduce ? false : { opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: reduce ? 0 : 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-center gap-3 border-b border-border px-4 py-3 text-sm last:border-b-0"
                          >
                            <span aria-hidden className={cn("inline-flex h-5 w-5 shrink-0 items-center justify-center rounded", TINTS[active])}>
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                            <span className="text-foreground/90">{s}</span>
                          </motion.li>
                        ))}
                      </ol>
                      <p className="mt-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {c.status}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
