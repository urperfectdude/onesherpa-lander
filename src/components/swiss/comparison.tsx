import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/swiss/section-label";

const ROWS = [
  {
    task: "Add a field to a form",
    old: "Open Customize Form, pick the DocType, choose a field type, set options and position, save, reload.",
    next: "“Add a tax ID to customers.”",
  },
  {
    task: "Set up an approval rule",
    old: "Create a Workflow, define states and transitions, map roles, then attach it to the right DocType.",
    next: "“Orders over 5,000 need my approval.”",
  },
  {
    task: "Control who sees what",
    old: "Work through the Role Permission Manager, DocType by DocType, level by level.",
    next: "“Sales can see customers, not cost prices.”",
  },
  {
    task: "Bring in existing data",
    old: "Download a template, reshape your columns to match, upload, fix errors row by row.",
    next: "Drop in the spreadsheet. Columns are mapped and checked for you.",
  },
  {
    task: "Find where something lives",
    old: "Search across settings pages, modules and the desk until you find it.",
    next: "One cockpit, one place for each thing.",
  },
];

export function Comparison() {
  return (
    <Section id="compare">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionIntro id="compare" index="03" label="Compare" title="The old way, and the simple one.">
            <p>
              ERPNext is powerful. Configuring it by hand means knowing where every screen is. Here&apos;s the same work, side by side.
            </p>
          </SectionIntro>
        </div>
      </div>

      <div className="mt-16">
        <div
          aria-hidden
          className="hidden grid-cols-12 gap-8 border-b border-foreground pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground md:grid"
        >
          <span className="col-span-3">Task</span>
          <span className="col-span-5">Configuring ERPNext by hand</span>
          <span className="col-span-4 text-accent">With simplrun</span>
        </div>
        <dl>
          {ROWS.map((r, i) => (
            <Reveal key={r.task} delay={i * 0.05}>
              <div className="grid gap-3 border-b border-border py-7 md:grid-cols-12 md:gap-8">
                <dt className="text-base font-semibold tracking-tight md:col-span-3">{r.task}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground md:col-span-5">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] md:hidden">By hand</span>
                  {r.old}
                </dd>
                <dd className="text-base leading-snug text-foreground md:col-span-4">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-accent md:hidden">With simplrun</span>
                  {r.next}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
