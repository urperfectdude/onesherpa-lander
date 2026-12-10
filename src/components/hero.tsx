import { ArrowDown, Check } from "lucide-react";
import { BookDemoButton } from "@/components/book-demo-button";
import { HeroDemo } from "@/components/hero-demo";

const SUPPORTING = ["Standard onboarding at little or no cost", "Simple per-user monthly pricing"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-up neu-inset inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
            Built on open-source ERPNext
          </p>

          <h1
            className="animate-fade-up mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            ERP, <span className="text-accent">simply run.</span>
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            We set up ERPNext for your business. Your team runs it by simply asking, with no ERP
            training needed.
          </p>

          <div
            className="animate-fade-up mx-auto mt-10 flex max-w-xs flex-col items-stretch gap-4 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
            style={{ animationDelay: "240ms" }}
          >
            <BookDemoButton location="hero" className="w-full px-7 py-3.5 text-base sm:w-auto" />
            <a
              href="#how-it-works"
              className="neu-sm neu-press group inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 sm:w-auto py-3.5 text-base font-medium text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              See how it works
              <ArrowDown
                aria-hidden
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </div>

          <ul
            className="animate-fade-up mt-7 flex flex-col items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground sm:flex-row"
            style={{ animationDelay: "320ms" }}
          >
            {SUPPORTING.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" aria-hidden strokeWidth={2.5} />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up mt-16 sm:mt-20" style={{ animationDelay: "420ms" }}>
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}
