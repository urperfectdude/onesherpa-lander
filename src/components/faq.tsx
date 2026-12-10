"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Section, SectionIntro } from "@/components/section";
import { cn } from "@/lib/cn";

const FAQS = [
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
  { q: "Can we still use the normal ERPNext screens?", a: "Yes. simplrun.ai is chat-first, not chat-only." },
  {
    q: "What does onboarding include?",
    a: "Standard configuration and migration of your core master data and opening balances. Complex integrations or bespoke development are quoted separately.",
  },
  { q: "How is pricing structured?", a: "A per-user monthly subscription that includes support. Book a demo for pricing for your team size." },
  {
    q: "What kind of businesses is simplrun.ai for?",
    a: "SMEs and startups that need to manage accounting, inventory, sales, purchasing and reporting in one place.",
  },
  // TODO(Rajesh): confirm final data-ownership wording (brief §11.3).
  { q: "Who owns our data?", a: "You do. Your records live in ERPNext as standard, structured business data." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const reduce = useReducedMotion();

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <SectionIntro id="faq" index="09" label="FAQ" title="Questions, answered." className="lg:col-span-4" />

        <div className="border-t border-foreground lg:col-span-8">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-button-${i}`;
            return (
              <div key={item.q} className="border-b border-border">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <span className="w-6 shrink-0 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className={cn("flex-1 text-base font-medium transition-colors sm:text-lg", isOpen ? "text-accent" : "group-hover:text-accent")}>
                      {item.q}
                    </span>
                    <Plus
                      aria-hidden
                      className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300", isOpen && "rotate-45 text-accent")}
                    />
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
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pl-11 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
