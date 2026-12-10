import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const MODULES = ["Accounting", "Sales", "Purchasing", "Inventory", "Manufacturing", "CRM", "Projects", "HR & Payroll", "Assets"];

const BENEFITS = [
  { title: "No ERP licence fees", body: "ERPNext is open source." },
  { title: "Room to grow", body: "Broad functionality as your operations get more complex." },
  { title: "Your data in a standard ERP", body: "Proper, structured business records, not locked inside a chatbot." },
];

export function WhyErpnext() {
  return (
    <Section id="why-erpnext">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionIntro id="why-erpnext" index="07" label="Why ERPNext" title="Built on ERPNext, a complete, open-source ERP.">
            We didn&apos;t build another proprietary system to lock you into. simplrun.ai runs on ERPNext, an established open-source ERP
            used by businesses worldwide. It covers what a growing business needs and grows with you.
          </SectionIntro>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-12">
          <ul aria-label="ERPNext modules" className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-3">
            {MODULES.map((m, i) => (
              <li key={m} className="flex flex-col justify-between gap-6 border-b border-r border-border p-4 sm:aspect-[4/3]">
                <span className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium sm:text-base">{m}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-x-8 border-t border-foreground sm:grid-cols-3">
        {BENEFITS.map((b) => (
          <li key={b.title} className="border-b border-border py-6 sm:border-b-0">
            <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
