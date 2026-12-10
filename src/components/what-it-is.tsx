import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const REQUESTS = ["Raise a PO to Mehta Steel for low stock", "Who owes us more than 30 days?", "Invoice yesterday's delivery"];
const STEPS = ["Understands the request", "Prepares the transaction or report", "Asks for approval"];
const MODULES = ["Accounting", "Inventory", "Sales", "Purchasing", "Manufacturing", "HR and more"];

function ColumnHead({ tag, title, accent = false }: { tag: string; title: string; accent?: boolean }) {
  return (
    <div>
      <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${accent ? "text-accent" : "text-muted-foreground"}`}>{tag}</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight">{title}</p>
    </div>
  );
}

/** Arrow node that sits on the hairline between two columns. */
function Connector() {
  return (
    <span
      aria-hidden
      className="absolute z-10 flex h-8 w-8 items-center justify-center rounded-full border border-foreground/20 bg-card text-accent max-md:-top-4 max-md:left-1/2 max-md:-translate-x-1/2 md:-left-4 md:top-[2.15rem]"
    >
      <ArrowRight className="hidden h-3.5 w-3.5 md:block" />
      <ArrowDown className="h-3.5 w-3.5 md:hidden" />
    </span>
  );
}

export function WhatItIs() {
  return (
    <Section id="what" tone="subtle">
      <SectionIntro id="what" index="02" label="What it is" title="Your business talks. ERPNext does the work." split>
        An AI layer on top of ERPNext. It sets up your ERP, then your team works by asking. Every record lands in ERPNext: proper,
        structured and yours.
      </SectionIntro>

      <Reveal className="mt-16">
        <div
          role="img"
          aria-label="Your team sends plain-language requests to simplrun.ai, which understands them, prepares the work in ERPNext and asks for approval. Answers, reports and documents flow back to your team."
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          <div className="grid md:grid-cols-3">
            {/* team */}
            <div className="p-6 sm:p-8">
              <ColumnHead tag="You ask" title="Your team" />
              <ul className="mt-8 space-y-2.5">
                {REQUESTS.map((r) => (
                  <li key={r} className="w-fit max-w-full rounded-lg rounded-bl-sm bg-background-subtle px-3.5 py-2 text-[13px] text-foreground">
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* simplrun.ai */}
            <div className="relative border-t border-border bg-accent-soft/40 p-6 sm:p-8 md:border-l md:border-t-0">
              <Connector />
              <ColumnHead tag="It prepares" title="simplrun.ai" accent />
              <ol className="relative mt-8 space-y-5">
                <span aria-hidden className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-accent/30" />
                {STEPS.map((s, i) => (
                  <li key={s} className="relative flex items-center gap-4 text-[13px]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-[11px] text-accent-foreground">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            {/* ERPNext */}
            <div className="relative border-t border-border p-6 sm:p-8 md:border-l md:border-t-0">
              <Connector />
              <ColumnHead tag="It's recorded" title="ERPNext" />
              <ul className="mt-8 grid grid-cols-2 border-t border-border">
                {MODULES.map((m) => (
                  <li key={m} className="border-b border-border py-2 text-[13px] text-muted-foreground">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* return path */}
          <div className="flex items-center gap-3 border-t border-border px-6 py-5 sm:px-8">
            <ArrowLeft aria-hidden className="h-4 w-4 shrink-0 text-accent" />
            <span aria-hidden className="h-px flex-1 bg-foreground/20" />
            <span className="min-w-0 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
              Answers, reports and documents come back
            </span>
            <span aria-hidden className="h-px flex-1 bg-foreground/20" />
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-foreground/40" />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
