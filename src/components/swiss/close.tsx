import { DemoLink, SignUpLink } from "@/components/swiss/cta";

const AUDIENCE = [
  { t: "Business owners", d: "Standing up ERPNext without wrestling raw configuration." },
  { t: "Consultants", d: "Configuring client systems fast, without being ERP specialists." },
  { t: "Frappe Partners", d: "Running implementations at scale, consistently." },
];

export function Close() {
  return (
    <section id="start" aria-labelledby="start-title" className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          <span className="text-accent">04</span>
          <span aria-hidden className="h-px w-8 bg-foreground/25" />
          Start
        </p>
        <h2
          id="start-title"
          className="mt-6 max-w-4xl text-balance text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
        >
          Running your ERP can finally be simple<span className="text-accent">.</span>
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <SignUpLink location="close" />
          <DemoLink location="close" />
        </div>

        <ul aria-label="Who simplrun is for" className="mt-20 grid gap-x-8 border-t border-foreground sm:grid-cols-3">
          {AUDIENCE.map((a) => (
            <li key={a.t} className="border-b border-border py-6 sm:border-b-0">
              <p className="text-base font-semibold tracking-tight">{a.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
