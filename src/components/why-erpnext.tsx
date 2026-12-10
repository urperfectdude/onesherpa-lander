import { BadgeIndianRupee, Sprout, FolderLock } from "lucide-react";
import { IconTile } from "@/components/icon-tile";
import { ModulesArt } from "@/components/illustrations";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const MODULES = [
  "Accounting",
  "Sales",
  "Purchasing",
  "Inventory",
  "Manufacturing",
  "CRM",
  "Projects",
  "HR & Payroll",
  "Assets",
];

const BENEFITS = [
  { icon: BadgeIndianRupee, title: "No ERP licence fees", body: "ERPNext is open source." },
  { icon: Sprout, title: "Room to grow", body: "Broad functionality as your operations get more complex." },
  { icon: FolderLock, title: "Your data in a standard ERP", body: "Proper, structured business records, not locked inside a chatbot." },
];

export function WhyErpnext() {
  return (
    <section id="why-erpnext" aria-labelledby="erpnext-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeader
              id="erpnext-title"
              eyebrow="Why ERPNext"
              title="Built on ERPNext, a complete, open-source ERP."
              className="lg:mx-0 lg:text-left"
            >
              We didn&apos;t build another proprietary system to lock you into. simplrun.ai runs on
              ERPNext, an established open-source ERP used by businesses worldwide. It covers what a
              growing business needs and grows with you.
            </SectionHeader>

            <Reveal delay={0.05}>
              <ul aria-label="ERPNext modules" className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                {MODULES.map((m) => (
                  <li
                    key={m}
                    className="neu-sm cursor-default rounded-full px-4 py-1.5 text-sm text-foreground transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-accent"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="neu-inset mx-auto w-full max-w-xs rounded-3xl p-8">
            <ModulesArt />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={0.1 + i * 0.05} className="neu neu-hover group rounded-2xl p-6">
              <IconTile icon={b.icon} />
              <h3 className="mt-5 font-semibold text-foreground">{b.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
