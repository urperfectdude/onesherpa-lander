import { Users, Sparkles, Database, CornerDownLeft } from "lucide-react";
import { IconTile } from "@/components/icon-tile";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/cn";

const BLOCKS = [
  { icon: Users, title: "Your team", body: "Plain-language requests" },
  { icon: Sparkles, title: "simplrun.ai", body: "Understands, prepares, asks for approval", highlight: true },
  { icon: Database, title: "ERPNext", body: "Accounting, inventory, sales, purchasing, manufacturing, HR and more" },
];

/** Dashed connector whose dashes march toward the next block. */
function Flow() {
  return (
    <div aria-hidden className="flex items-center justify-center text-accent">
      <svg viewBox="0 0 56 16" className="hidden h-4 w-14 md:block">
        <path d="M2 8 H46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 8" className="animate-dash" />
        <path d="M44 3 l6 5 l-6 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 16 40" className="h-10 w-4 md:hidden">
        <path d="M8 2 V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 8" className="animate-dash" />
        <path d="M3 28 l5 6 l5 -6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function WhatItIs() {
  return (
    <section aria-labelledby="what-title">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="what-title" title="Your business talks. ERPNext does the work." className="max-w-3xl">
          simplrun.ai is an AI layer that sits on top of ERPNext. It sets the ERP up for your
          business, then lets everyone in your team create transactions and get answers by
          describing what they need. The work happens in ERPNext, a complete, open-source ERP,
          so your records are proper, structured and yours.
        </SectionHeader>

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-4xl">
          <div
            role="img"
            aria-label="Your team sends plain-language requests to simplrun.ai, which prepares the work in ERPNext. Answers, reports and documents flow back to your team."
            className="flex flex-col items-stretch gap-3 md:flex-row md:items-center"
          >
            {BLOCKS.map((b, i) => (
              <div key={b.title} className="contents">
                {i > 0 && <Flow />}
                <div
                  className={cn(
                    "neu neu-hover group flex-1 rounded-2xl p-6 text-center",
                    b.highlight && "ring-2 ring-accent/20"
                  )}
                >
                  <IconTile icon={b.icon} className="mx-auto" />
                  <p className="mt-4 font-semibold text-foreground">{b.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{b.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            aria-hidden
            className="neu-inset mt-8 flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm text-muted-foreground"
          >
            <CornerDownLeft className="h-4 w-4 text-accent" />
            Answers, reports and documents come back to your team
          </div>
        </Reveal>
      </div>
    </section>
  );
}
