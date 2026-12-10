import type { ComponentType } from "react";
import { BookDemoButton } from "@/components/book-demo-button";
import { OnboardingArt, SubscriptionArt } from "@/components/illustrations";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const BLOCKS: { Art: ComponentType; title: string; lead: string; body: string }[] = [
  {
    Art: OnboardingArt,
    title: "Onboarding",
    lead: "Standard setup at little or no cost.",
    body: "Includes standard configuration and migration of your core master data and opening balances. Complex integrations or bespoke development are scoped and quoted separately.",
  },
  {
    Art: SubscriptionArt,
    title: "Subscription",
    lead: "A simple per-user monthly fee.",
    body: "Covers everyday use of simplrun.ai for transactions and reporting, plus ongoing support.",
  },
];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24">
      <div className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
        <SectionHeader id="pricing-title" eyebrow="Pricing" title="Simple, predictable pricing." />

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} className="neu neu-hover flex flex-col rounded-3xl p-6 sm:p-8">
              <div className="neu-inset rounded-2xl px-8 py-5">
                <b.Art />
              </div>
              <h3 className="mt-7 text-xl font-semibold text-foreground">{b.title}</h3>
              <p className="mt-1 font-medium text-accent">{b.lead}</p>
              <p className="mt-3 text-sm text-muted-foreground">{b.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <BookDemoButton location="pricing" className="px-7 py-3.5 text-base">
            Book a demo to get pricing for your team
          </BookDemoButton>
        </div>
      </div>
    </section>
  );
}
