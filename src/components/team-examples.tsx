import { Briefcase, Calculator, Check, Handshake, Warehouse } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const ROLES = [
  {
    icon: Briefcase,
    role: "Founder / Owner",
    ask: "How did revenue and gross margin compare over the last six months?",
    outcome: "Gets a table and a chart, no report builder.",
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
    ask: "Which customers have payments overdue by more than 30 days?",
    outcome: "A sortable list, with follow-up actions.",
  },
  {
    icon: Warehouse,
    role: "Stores / Warehouse",
    ask: "How much stock of item FG-220 do we have across all warehouses?",
    outcome: "Stock by location, instantly.",
  },
];

export function TeamExamples() {
  return (
    <Section id="team" tone="subtle">
      <SectionIntro id="team" index="04" label="What your team can do" title="Everyone just asks." className="max-w-3xl">
        Whatever their role, people ask in their own words. No menus, no report builder.
      </SectionIntro>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
        {ROLES.map((r, i) => (
          <li key={r.role} className="bg-card">
            <Reveal delay={i * 0.05} className="flex h-full flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <r.icon aria-hidden className="h-4 w-4 text-muted-foreground" strokeWidth={1.8} />
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{r.role}</h3>
              </div>
              <p className="mt-6 self-start rounded-lg rounded-bl-sm bg-foreground px-4 py-3 text-[0.95rem] leading-relaxed text-background">
                &ldquo;{r.ask}&rdquo;
              </p>
              <p className="mt-auto flex items-start gap-2.5 pt-6 text-sm text-foreground">
                <span aria-hidden className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm bg-accent text-accent-foreground">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {r.outcome}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-muted-foreground">Names, numbers and codes are fictional sample data.</p>
    </Section>
  );
}
