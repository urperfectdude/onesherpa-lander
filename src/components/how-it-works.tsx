import { Settings2, DatabaseZap, PencilRuler, Receipt, ChartColumn, ArrowRight } from "lucide-react";
import type { ComponentType } from "react";
import { IconTile } from "@/components/icon-tile";
import { RunArt, SetupArt } from "@/components/illustrations";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const PHASES: {
  step: string;
  title: string;
  lead: string;
  Art: ComponentType;
  items: { icon: typeof Settings2; title: string; body: string }[];
  note: string;
}[] = [
  {
    step: "Phase 1",
    title: "Get set up",
    lead: "AI agents handle the implementation work that usually needs consultants.",
    Art: SetupArt,
    items: [
      { icon: Settings2, title: "Configuration", body: "Sets up ERPNext to match how your business works: company, accounts, taxes, warehouses, roles and workflows." },
      { icon: DatabaseZap, title: "Data migration", body: "Brings in your existing customers, suppliers, items and opening balances, and checks them." },
      { icon: PencilRuler, title: "Customization", body: "Adds the fields, print formats and adjustments your business needs." },
    ],
    note: "You describe your business. simplrun.ai asks the right questions and gets ERPNext ready for use.",
  },
  {
    step: "Phase 2",
    title: "Run every day",
    lead: "Your team works by asking, not by learning screens.",
    Art: RunArt,
    items: [
      { icon: Receipt, title: "Transactions", body: "Quotes, orders, invoices, payments received, stock movements and more, created by describing them." },
      { icon: ChartColumn, title: "Reporting", body: "Ask who owes you money, what to reorder or how this month compares, and get answers as clear tables and charts." },
    ],
    note: "And when someone is stuck, support is part of the subscription.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="how-title" eyebrow="How it works" title="Set up once. Run every day.">
          Two phases: we get ERPNext ready for your business, then your team runs it by asking.
        </SectionHeader>

        <div className="relative mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div
            aria-hidden
            className="neu absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-accent lg:flex"
          >
            <ArrowRight className="h-5 w-5" />
          </div>

          {PHASES.map((phase, i) => (
            <Reveal key={phase.title} delay={i * 0.08} className="neu flex flex-col rounded-3xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="neu-inset inline-flex rounded-full px-3 py-1 text-xs font-medium text-accent">{phase.step}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{phase.title}</h3>
                  <p className="mt-2 text-muted-foreground">{phase.lead}</p>
                </div>
                <div className="neu-inset hidden w-36 shrink-0 rounded-2xl p-3 sm:block">
                  <phase.Art />
                </div>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {phase.items.map((item) => (
                  <li key={item.title} className="group flex gap-4 rounded-2xl p-3 transition-shadow duration-300 hover:shadow-[inset_3px_3px_8px_var(--neu-dark),inset_-3px_-3px_8px_var(--neu-light)]">
                    <IconTile icon={item.icon} size="sm" />
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-border pt-5 text-sm italic text-muted-foreground">{phase.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
