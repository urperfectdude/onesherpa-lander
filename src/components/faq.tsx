"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { SectionHeader } from "@/components/section-header";

export const FAQS = [
  {
    q: "Do my staff need ERP training?",
    a: "Not for everyday work. They describe what they need in plain language. Some business knowledge still helps, like knowing which supplier and which order, and simplrun.ai asks for anything that's missing.",
  },
  {
    q: "Is this just a chatbot on top of an ERP?",
    a: "No. simplrun.ai also sets up ERPNext for your business, migrates your data, prepares real transactions for approval and answers questions from your live data. Support is included.",
  },
  {
    q: "What if the AI makes a mistake?",
    a: "Transactions are prepared for review and approval before they're posted, and people can only act within their ERPNext role permissions.",
  },
  {
    q: "Can we still use the normal ERPNext screens?",
    a: "Yes. simplrun.ai is chat-first, not chat-only.",
  },
  {
    q: "What does onboarding include?",
    a: "Standard configuration and migration of your core master data and opening balances. Complex integrations or bespoke development are quoted separately.",
  },
  {
    q: "How is pricing structured?",
    a: "A per-user monthly subscription that includes support. Book a demo for pricing for your team size.",
  },
  {
    q: "What kind of businesses is simplrun.ai for?",
    a: "SMEs and startups that need to manage accounting, inventory, sales, purchasing and reporting in one place.",
  },
  {
    q: "Who owns our data?",
    a: "You do. Your records live in ERPNext as standard, structured business data.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const reduce = useReducedMotion();

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions, answered." />

        <div className="mt-14 space-y-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-button-${i}`;
            return (
              <div
                key={item.q}
                className={cn(
                  "rounded-2xl transition-shadow duration-300",
                  isOpen ? "neu-inset" : "neu-sm hover:shadow-[6px_6px_14px_var(--neu-dark),-6px_-6px_14px_var(--neu-light)]"
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className={cn("text-base font-medium transition-colors", isOpen ? "text-accent" : "text-foreground")}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-accent transition-all duration-300",
                        isOpen ? "neu-sm rotate-45" : "neu-inset group-hover:rotate-90"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-muted-foreground">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
