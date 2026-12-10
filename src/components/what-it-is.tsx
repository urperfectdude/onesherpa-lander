import { ArrowDown, ArrowRight, CornerDownLeft } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";
import { cn } from "@/lib/cn";

const BLOCKS = [
  { n: "A", title: "Your team", body: "Plain-language requests" },
  { n: "B", title: "simplrun.ai", body: "Understands, prepares, asks for approval", highlight: true },
  { n: "C", title: "ERPNext", body: "Accounting, inventory, sales, purchasing, manufacturing, HR and more" },
];

export function WhatItIs() {
  return (
    <Section id="what" tone="subtle">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <SectionIntro id="what" index="02" label="What it is" title="Your business talks. ERPNext does the work." className="lg:col-span-5" />
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7 lg:pt-12">
          simplrun.ai is an AI layer that sits on top of ERPNext. It sets the ERP up for your business, then lets everyone in your team
          create transactions and get answers by describing what they need. The work happens in ERPNext, a complete, open-source ERP,
          so your records are proper, structured and yours.
        </p>
      </div>

      <Reveal className="mt-16">
        <div
          role="img"
          aria-label="Your team sends plain-language requests to simplrun.ai, which prepares the work in ERPNext. Answers, reports and documents flow back to your team."
        >
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {BLOCKS.map((b, i) => (
              <div key={b.title} className="contents">
                {i > 0 && (
                  <div aria-hidden className="flex items-center justify-center text-accent">
                    <ArrowRight className="hidden h-5 w-5 md:block" />
                    <ArrowDown className="h-5 w-5 md:hidden" />
                  </div>
                )}
                <div
                  className={cn(
                    "rounded-lg border bg-card p-6",
                    b.highlight ? "border-accent shadow-[0_0_0_3px_var(--accent-soft)]" : "border-border"
                  )}
                >
                  <p className={cn("font-mono text-xs", b.highlight ? "text-accent" : "text-muted-foreground")}>{b.n}</p>
                  <p className="mt-6 text-xl font-semibold tracking-tight">{b.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-lg border border-dashed border-foreground/20 px-5 py-4 text-sm text-muted-foreground">
            <CornerDownLeft aria-hidden className="h-4 w-4 shrink-0 text-accent" />
            Answers, reports and documents come back to your team
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
