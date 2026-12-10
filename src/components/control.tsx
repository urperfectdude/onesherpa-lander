import { FileCheck2, UserLock, History, Sparkles, TriangleAlert } from "lucide-react";
import { IconTile } from "@/components/icon-tile";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const POINTS = [
  { icon: FileCheck2, title: "Review before posting", body: "simplrun.ai prepares transactions as drafts and shows you exactly what it will create." },
  { icon: UserLock, title: "Role-based access", body: "People can only do what their role in ERPNext allows." },
  { icon: History, title: "Everything is on record", body: "All entries live in ERPNext with its standard history, so you can always see what was done." },
];

/** Shows simplrun.ai stopping to ask when the numbers don't match. Fictional data. */
function MismatchMock() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Example: asked to record a purchase invoice for 200 units, simplrun.ai notices only 150 were received and asks whether to post for 150 or hold the invoice."
        className="neu space-y-4 rounded-3xl p-5"
      >
        <p className="neu-accent ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-sm text-accent-foreground">
          Record the purchase invoice from Mehta Steel against PO 1042.
        </p>

        <div className="flex gap-2.5">
          <span className="neu-sm mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-accent">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="neu-sm min-w-0 flex-1 overflow-hidden rounded-xl">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <TriangleAlert className="h-4 w-4 text-accent" />
              <span className="text-sm font-semibold text-foreground">Something doesn&apos;t match</span>
            </div>
            <dl className="grid grid-cols-3 gap-2 px-4 py-3 text-xs">
              <div>
                <dt className="text-muted-foreground">Ordered</dt>
                <dd className="font-medium text-foreground">200 units</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Received</dt>
                <dd className="font-semibold text-accent">150 units</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Invoiced</dt>
                <dd className="font-medium text-foreground">200 units</dd>
              </div>
            </dl>
            <p className="border-t border-border px-4 py-3 text-sm text-foreground">
              Only 150 have arrived. Should I record the invoice for 150 or hold it for you to check?
            </p>
            <div className="flex gap-3 border-t border-border px-4 py-3">
              <span className="neu-sm inline-flex flex-1 items-center justify-center rounded-lg px-3 py-2 text-xs font-medium text-foreground">
                Hold for now
              </span>
              <span className="neu-accent inline-flex flex-1 items-center justify-center rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground">
                Record for 150
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">Illustrative example.</figcaption>
    </figure>
  );
}

export function Control() {
  return (
    <section aria-labelledby="control-title">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="control-title" eyebrow="You stay in control" title="Nothing posts without the right person's say-so.">
          And when something doesn&apos;t add up, simplrun.ai stops and asks instead of guessing.
        </SectionHeader>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <MismatchMock />
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="space-y-8">
              {POINTS.map((p) => (
                <li key={p.title} className="group flex gap-4">
                  <IconTile icon={p.icon} />
                  <div>
                    <h3 className="font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
