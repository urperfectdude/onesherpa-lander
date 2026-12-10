"use client";

import { Briefcase, Calculator, Handshake, Warehouse, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { IconTile } from "@/components/icon-tile";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const ROLES = [
  {
    icon: Briefcase,
    role: "Founder / Owner",
    ask: "How did sales and profit compare over the last six months?",
    outcome: "A table and a chart, month by month. No report builder.",
  },
  {
    icon: Calculator,
    role: "Accounts",
    ask: "Record the purchase invoice from Mehta Steel against PO 1042.",
    outcome: "Invoice prepared from the PO, ready to approve.",
  },
  {
    icon: Handshake,
    role: "Sales",
    ask: "Who hasn't paid us in more than 30 days?",
    outcome: "A list by customer, with reminders ready to send.",
  },
  {
    icon: Warehouse,
    role: "Stores / Warehouse",
    ask: "What do we need to reorder this week?",
    outcome: "Items running low, with a purchase order ready to draft.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function TeamExamples() {
  const reduce = useReducedMotion();
  const inView = (delay: number, from: { x?: number; y?: number; scale?: number }) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, ...from },
          whileInView: { opacity: 1, x: 0, y: 0, scale: 1 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.45, ease: EASE, delay },
        };

  return (
    <section id="team" aria-labelledby="team-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="team-title" eyebrow="What your team can do" title="Everyone just asks.">
          Whatever their role, people ask in their own words. No menus, no report builder.
        </SectionHeader>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {ROLES.map((r, i) => (
            <Reveal key={r.role} delay={i * 0.05} className="neu neu-hover group flex flex-col rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <IconTile icon={r.icon} size="sm" />
                <h3 className="font-semibold text-foreground">{r.role}</h3>
              </div>

              <motion.p
                {...inView(0.25 + i * 0.05, { x: 16 })}
                className="neu-accent mt-6 self-end rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-sm text-accent-foreground sm:max-w-[90%]"
              >
                &ldquo;{r.ask}&rdquo;
              </motion.p>

              <motion.p
                {...inView(0.7 + i * 0.05, { y: 6 })}
                className="neu-inset mt-5 flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-sm text-muted-foreground"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden strokeWidth={2.5} />
                {r.outcome}
              </motion.p>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Names, numbers and codes are fictional sample data.
        </p>
      </div>
    </section>
  );
}
