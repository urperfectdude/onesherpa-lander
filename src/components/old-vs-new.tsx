"use client";

import { ChevronRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const USUAL = [
  "Open Accounting, then Sales Invoice, then New",
  "Search for the customer",
  "Find yesterday's delivery note and link it",
  "Check every item, quantity and rate",
  "Pick the right tax template",
  "Save, then submit",
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function OldVsNew() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.4, ease: EASE, delay },
        };

  return (
    <section aria-labelledby="compare-title">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="compare-title" title="Same invoice. One sentence.">
          Here&apos;s what raising one sales invoice looks like the usual way, and with simplrun.ai.
        </SectionHeader>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* the usual way: sunk into the surface, a slog of steps */}
          <Reveal className="neu-inset rounded-3xl p-6 sm:p-8">
            <p className="text-sm font-medium text-muted-foreground">The usual way</p>
            <p className="mt-1 text-lg font-semibold text-foreground">Learn the screens, then click through them</p>
            <ol className="mt-6 space-y-2.5">
              {USUAL.map((step, i) => (
                <motion.li
                  key={step}
                  {...fade(0.1 + i * 0.08)}
                  className="neu-sm flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-muted-foreground"
                >
                  <span className="neu-inset flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-medium text-foreground">
                    {i + 1}
                  </span>
                  {step}
                  <ChevronRight aria-hidden className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/50" />
                </motion.li>
              ))}
            </ol>
          </Reveal>

          {/* with simplrun.ai: raised, calm, one exchange */}
          <Reveal delay={0.08} className="neu flex flex-col rounded-3xl p-6 ring-2 ring-accent/15 sm:p-8">
            <p className="text-sm font-medium text-accent">With simplrun.ai</p>
            <p className="mt-1 text-lg font-semibold text-foreground">Say what you need, then check it</p>

            <div className="mt-6 flex flex-1 flex-col justify-center gap-5">
              <motion.p
                {...fade(0.3)}
                className="neu-accent self-end rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-sm text-accent-foreground sm:max-w-[90%]"
              >
                Invoice Sharma Distributors for yesterday&apos;s delivery.
              </motion.p>
              <motion.div {...fade(0.8)} className="flex gap-2.5 text-sm text-foreground">
                <span className="neu-sm flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                </span>
                <p className="pt-1">
                  Draft ready: customer, items, rates and GST filled in from the delivery note.
                  Review and approve when you&apos;re happy.
                </p>
              </motion.div>
            </div>

            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
              The invoice still lands in ERPNext, exactly as if someone had typed it in.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
