import { BookDemoLink, SecondaryLink } from "@/components/cta";
import { HeroMock } from "@/components/hero-mock";

const SUPPORTING = [
  "Standard onboarding at little or no cost",
  "Simple per-user monthly pricing",
  "Built on open-source ERPNext",
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="swiss-columns pointer-events-none absolute inset-x-0 top-0 mx-auto hidden h-[560px] max-w-[1200px] lg:block" />
      <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            ERPNext, set up and run by AI
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up mt-6 text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            style={{ animationDelay: "60ms" }}
          >
            ERP, simply run<span className="text-accent">.</span>
          </h1>
          <p
            className="animate-fade-up mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={{ animationDelay: "120ms" }}
          >
            We set up ERPNext for your business. Your team runs it by simply asking, with no ERP training needed.
          </p>
          <div
            className="animate-fade-up mt-9 flex flex-col justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "180ms" }}
          >
            <BookDemoLink location="hero" />
            <SecondaryLink href="#how-it-works">See how it works</SecondaryLink>
          </div>
          <ul
            className="animate-fade-up mt-7 flex flex-col items-center justify-center gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            {SUPPORTING.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden className="h-1 w-1 bg-accent" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up mt-14 sm:mt-20" style={{ animationDelay: "320ms" }}>
          <HeroMock />
        </div>
      </div>
    </section>
  );
}
