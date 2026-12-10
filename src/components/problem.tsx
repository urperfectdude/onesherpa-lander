import { ChartNoAxesColumn, FileSpreadsheet, GraduationCap, Wallet } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const PROBLEMS = [
  { icon: Wallet, title: "Costly implementation", body: "Consultants, long timelines and big upfront bills." },
  { icon: GraduationCap, title: "Steep learning curve", body: "Staff need weeks of training to find their way around screens and modules." },
  { icon: FileSpreadsheet, title: "Poor adoption", body: "People fall back on spreadsheets and WhatsApp, and the ERP data goes stale." },
  { icon: ChartNoAxesColumn, title: "Reports need experts", body: "Simple questions wait on the one person who knows the report builder." },
];

export function Problem() {
  return (
    <Section id="problem">
      <SectionIntro
        id="problem"
        index="01"
        label="The problem"
        title="A real ERP shouldn't need a project team and a training manual."
        className="max-w-3xl"
      >
        Growing businesses need proper accounting, inventory and order management. But the usual route to an ERP is slow and costly,
        and adoption often fails.
      </SectionIntro>

      <ul className="mt-16 grid gap-x-8 border-t border-foreground sm:grid-cols-2 lg:grid-cols-4">
        {PROBLEMS.map((p, i) => (
          <li key={p.title} className="border-b border-border py-7 lg:border-b-0">
            <Reveal delay={i * 0.06}>
              <p.icon aria-hidden className="h-5 w-5 text-foreground" strokeWidth={1.6} />
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
