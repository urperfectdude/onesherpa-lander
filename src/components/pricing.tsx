import { BookDemoLink } from "@/components/cta";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const BLOCKS = [
  {
    n: "A",
    title: "Onboarding",
    lead: "Standard setup at little or no cost.",
    body: "Includes standard configuration and migration of your core master data and opening balances. Complex integrations or bespoke development are scoped and quoted separately.",
  },
  {
    n: "B",
    title: "Subscription",
    lead: "A simple per-user monthly fee.",
    body: "Covers everyday use of simplrun.ai for transactions and reporting, plus ongoing support.",
  },
];

export function Pricing() {
  return (
    <Section id="pricing" tone="subtle">
      <SectionIntro id="pricing" index="08" label="Pricing" title="Simple, predictable pricing." className="max-w-3xl" />

      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {BLOCKS.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.06} className="flex flex-col rounded-lg border border-border bg-card p-6 sm:p-8">
            <p className="font-mono text-xs text-accent">{b.n}</p>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">{b.title}</h3>
            <p className="mt-2 text-lg text-foreground">{b.lead}</p>
            <p className="mt-6 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-10">
        <BookDemoLink location="pricing">Book a demo to get pricing for your team</BookDemoLink>
      </div>
    </Section>
  );
}
