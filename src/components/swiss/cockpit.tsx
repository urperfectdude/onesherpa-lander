import { Box, FolderKanban, Home, MessageSquare, Search, Send, Settings, Upload } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/swiss/section-label";
import { cn } from "@/lib/cn";

const SIDEBAR = [
  { icon: Home, label: "Home" },
  { icon: MessageSquare, label: "Chat" },
  { icon: FolderKanban, label: "Projects" },
  { icon: Box, label: "DocTypes", active: true },
  { icon: Upload, label: "Import" },
  { icon: Send, label: "Published" },
  { icon: Settings, label: "Settings" },
];

const TINT = {
  violet: "bg-tint-violet-soft text-tint-violet",
  amber: "bg-tint-amber-soft text-tint-amber",
  green: "bg-tint-green-soft text-tint-green",
  rose: "bg-tint-rose-soft text-tint-rose",
} as const;

const ROWS: { name: string; module: string; fields: number; tint: keyof typeof TINT; published: boolean }[] = [
  { name: "Purchase Order", module: "Buying", fields: 64, tint: "amber", published: true },
  { name: "Customer", module: "Selling", fields: 48, tint: "violet", published: true },
  { name: "Supplier Rating", module: "Buying", fields: 9, tint: "amber", published: false },
  { name: "Delivery Note", module: "Stock", fields: 57, tint: "green", published: true },
  { name: "Return Request", module: "Selling", fields: 12, tint: "rose", published: false },
];

const SURFACES = [
  { n: "A", t: "Projects", d: "Every ERP you set up or manage, each with its own history." },
  { n: "B", t: "DocTypes & objects", d: "Your data models, readable at a glance and editable in place." },
  { n: "C", t: "Imports", d: "Bring spreadsheets in with mapping and checks done for you." },
  { n: "D", t: "Publishing", d: "Review changes first, then push them live when you're ready." },
];

export function Cockpit() {
  return (
    <Section id="cockpit" className="bg-background-subtle">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionIntro id="cockpit" index="02" label="Cockpit" title="One place for everything you run.">
            <p>
              Projects, data models, imports and publishing share one consistent dashboard, instead of being scattered across
              dozens of ERPNext admin screens.
            </p>
          </SectionIntro>
        </div>
      </div>

      <Reveal className="mt-16">
        <div className="overflow-hidden rounded-xl border border-border bg-card" role="img" aria-label="The simplrun cockpit, showing the DocTypes list for the Acme Trading project">
          <div className="grid md:grid-cols-[200px_1fr]">
            <aside className="hidden border-r border-border p-3 md:block">
              <p className="px-2 pb-3 pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Acme Trading</p>
              <ul className="space-y-0.5">
                {SIDEBAR.map(({ icon: Icon, label, active }) => (
                  <li
                    key={label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm",
                      active ? "bg-accent-soft font-medium text-accent" : "text-muted-foreground"
                    )}
                  >
                    <Icon aria-hidden className="h-4 w-4" />
                    {label}
                  </li>
                ))}
              </ul>
            </aside>

            <div className="min-w-0">
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
                <div>
                  <p className="text-base font-semibold tracking-tight">DocTypes</p>
                  <p className="text-xs text-muted-foreground">5 of 214 · filtered to customized</p>
                </div>
                <div className="hidden items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground sm:flex">
                  <Search aria-hidden className="h-3.5 w-3.5" />
                  Search DocTypes
                </div>
              </div>

              <div className="grid grid-cols-[1fr_auto] gap-x-6 border-b border-border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:grid-cols-[1fr_120px_80px_110px]">
                <span>Name</span>
                <span className="hidden sm:block">Module</span>
                <span className="hidden sm:block">Fields</span>
                <span>Status</span>
              </div>
              <ul>
                {ROWS.map((r) => (
                  <li
                    key={r.name}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-6 border-b border-border px-5 py-3 text-sm last:border-b-0 sm:grid-cols-[1fr_120px_80px_110px]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className={cn("inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold", TINT[r.tint])}>
                        {r.name[0]}
                      </span>
                      <span className="truncate font-medium">{r.name}</span>
                    </span>
                    <span className="hidden text-muted-foreground sm:block">{r.module}</span>
                    <span className="hidden font-mono text-xs text-muted-foreground sm:block">{r.fields}</span>
                    <span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs",
                          r.published ? "bg-accent-soft text-accent" : "bg-muted text-muted-foreground"
                        )}
                      >
                        <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", r.published ? "bg-accent" : "bg-muted-foreground/50")} />
                        {r.published ? "Published" : "Draft"}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>

      <ul className="mt-16 grid gap-x-8 border-t border-foreground sm:grid-cols-2 lg:grid-cols-4">
        {SURFACES.map((s, i) => (
          <li key={s.n} className="border-b border-border py-6 lg:border-b-0">
            <Reveal delay={i * 0.06}>
              <p className="font-mono text-xs text-accent">{s.n}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
