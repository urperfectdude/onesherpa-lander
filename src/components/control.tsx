import { FileCheck2, History, Sparkles, TriangleAlert, UserLock } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const POINTS = [
  { icon: FileCheck2, title: "Review before posting", body: "simplrun.ai prepares transactions as drafts and shows you exactly what it will create." },
  { icon: UserLock, title: "Role-based access", body: "People can only do what their role in ERPNext allows." },
  { icon: History, title: "Everything is on record", body: "All entries live in ERPNext with its standard history, so you can always see what was done." },
];

/** simplrun.ai stopping to ask when the numbers don't match. Fictional data. */
function MismatchMock() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Example: asked to record a purchase invoice for 200 units, simplrun.ai notices only 150 were received and asks whether to record it for 150 or hold it."
        className="space-y-4 rounded-lg border border-border bg-background-subtle/70 p-5"
      >
        <p className="ml-auto max-w-[88%] rounded-lg rounded-br-sm bg-foreground px-4 py-3 text-sm leading-relaxed text-background">
          Record the purchase invoice from Mehta Steel against PO 1042.
        </p>
        <div className="flex gap-3">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Sparkles aria-hidden className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <TriangleAlert aria-hidden className="h-4 w-4 text-tint-amber" />
              <span className="text-sm font-semibold">Something doesn&apos;t match</span>
            </div>
            <dl className="grid grid-cols-3 gap-2 px-4 py-3 text-xs">
              <div>
                <dt className="text-muted-foreground">Ordered</dt>
                <dd className="mt-0.5 font-medium">200 units</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Received</dt>
                <dd className="mt-0.5 font-semibold text-tint-amber">150 units</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Invoiced</dt>
                <dd className="mt-0.5 font-medium">200 units</dd>
              </div>
            </dl>
            <p className="border-t border-border px-4 py-3 text-sm">
              Only 150 have arrived. Should I record the invoice for 150 or hold it for you to check?
            </p>
            <div className="flex gap-2 border-t border-border px-4 py-3">
              <span className="inline-flex h-8 flex-1 items-center justify-center rounded-md border border-border text-xs font-medium">Hold for now</span>
              <span className="inline-flex h-8 flex-1 items-center justify-center rounded-md bg-accent text-xs font-medium text-accent-foreground">
                Record for 150
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">Illustrative example.</figcaption>
    </figure>
  );
}

export function Control() {
  return (
    <Section id="control" tone="subtle">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionIntro id="control" index="06" label="You stay in control" title="Nothing posts without the right person's say-so.">
            And when something doesn&apos;t add up, simplrun.ai stops and asks instead of guessing.
          </SectionIntro>
          <ul className="mt-12 border-t border-foreground">
            {POINTS.map((p) => (
              <li key={p.title} className="flex gap-4 border-b border-border py-5">
                <p.icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.7} />
                <div>
                  <h3 className="font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <MismatchMock />
        </Reveal>
      </div>
    </Section>
  );
}
