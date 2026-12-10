import { Wallet, GraduationCap, FileSpreadsheet, ChartNoAxesColumn } from "lucide-react";
import { IconTile } from "@/components/icon-tile";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const PROBLEMS = [
  { icon: Wallet, title: "Costly implementation", body: "Consultants, long timelines and big upfront bills." },
  { icon: GraduationCap, title: "Steep learning curve", body: "Staff need weeks of training to find their way around screens and modules." },
  { icon: FileSpreadsheet, title: "Poor adoption", body: "People fall back on spreadsheets and WhatsApp, and the ERP data goes stale." },
  { icon: ChartNoAxesColumn, title: "Reports need experts", body: "Simple questions, like who owes you money, wait on the one person who knows the report builder." },
];

export function Problem() {
  return (
    <section aria-labelledby="problem-title">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="problem-title" title="A real ERP shouldn't need a project team and a training manual.">
          Growing businesses need proper accounting, inventory and order management. But the
          usual route to an ERP is slow and costly, and adoption often fails.
        </SectionHeader>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="neu neu-hover group rounded-2xl p-6">
              <IconTile icon={p.icon} />
              <h3 className="mt-5 font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
