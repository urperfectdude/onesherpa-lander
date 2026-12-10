import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const PHASES = [
  {
    step: "Phase 1",
    title: "Get set up",
    lead: "AI agents handle the implementation work that usually needs consultants.",
    items: [
      { title: "Configuration", body: "Sets up ERPNext to match how your business works: company, accounts, taxes, warehouses, roles and workflows." },
      { title: "Data migration", body: "Brings in your existing customers, suppliers, items and opening balances, and checks them." },
      { title: "Customization", body: "Adds the fields, print formats and adjustments your business needs." },
    ],
    note: "You describe your business. simplrun.ai asks the right questions and gets ERPNext ready for use.",
  },
  {
    step: "Phase 2",
    title: "Run every day",
    lead: "Your team works by asking, not by learning screens.",
    items: [
      { title: "Transactions", body: "Create quotations, orders, invoices, receipts, stock entries and more by describing them." },
      { title: "Reporting", body: "Ask business questions and get answers as clear tables and charts." },
    ],
    note: "And when someone is stuck, support is part of the subscription.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionIntro id="how-it-works" index="03" label="How it works" title="Set up once. Run every day." className="max-w-3xl">
        Two phases: we get ERPNext ready for your business, then your team runs it by asking.
      </SectionIntro>

      <div className="relative mt-16 grid gap-12 border-t border-foreground pt-10 lg:grid-cols-2 lg:gap-16">
        <span
          aria-hidden
          className="absolute left-1/2 top-0 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground bg-background text-accent lg:flex"
        >
          <ArrowRight className="h-4 w-4" />
        </span>
        {PHASES.map((p, pi) => (
          <Reveal key={p.title} delay={pi * 0.08} className="flex flex-col">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{p.step}</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-3 text-muted-foreground">{p.lead}</p>

            <ol className="mt-8 flex-1 border-t border-border">
              {p.items.map((it, i) => (
                <li key={it.title} className="grid grid-cols-[2.5rem_1fr] border-b border-border py-5">
                  <span className="font-mono text-xs text-muted-foreground">
                    {pi + 1}.{i + 1}
                  </span>
                  <div>
                    <p className="font-semibold tracking-tight">{it.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm text-muted-foreground">{p.note}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
