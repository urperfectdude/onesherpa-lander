import { HeroPrompt } from "@/components/swiss/hero-prompt";

const STEPS = [
  { n: "01", t: "Implement", d: "Describe your business. Get a working ERPNext setup." },
  { n: "02", t: "Customize", d: "Change fields, rules and roles in plain language." },
  { n: "03", t: "Run", d: "Manage everything from one calm cockpit." },
];

export function SwissHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div aria-hidden className="swiss-columns pointer-events-none absolute inset-0 mx-auto hidden max-w-[1200px] lg:block" />
      <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          The AI control panel for ERPNext
        </p>
        <h1
          id="hero-title"
          className="animate-fade-up mt-6 text-[clamp(2.75rem,7.4vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          style={{ animationDelay: "60ms" }}
        >
          ERPNext,
          <br />
          without the complexity<span className="text-accent">.</span>
        </h1>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="animate-fade-up lg:col-span-4" style={{ animationDelay: "120ms" }}>
            <p className="max-w-sm text-pretty text-lg leading-relaxed text-muted-foreground">
              simplrun sits on top of ERPNext. Tell it what you need, and it configures your ERP for you. No menus to learn, no
              developer mode.
            </p>
          </div>
          <div className="animate-fade-up lg:col-span-8" style={{ animationDelay: "180ms" }}>
            <HeroPrompt />
          </div>
        </div>

        <ol className="mt-20 grid gap-x-8 border-t border-foreground sm:mt-28 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="animate-fade-up border-b border-border py-6 sm:border-b-0"
              style={{ animationDelay: `${320 + i * 60}ms` }}
            >
              <p className="font-mono text-xs text-accent">{s.n}</p>
              <p className="mt-3 text-xl font-semibold tracking-tight">{s.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
