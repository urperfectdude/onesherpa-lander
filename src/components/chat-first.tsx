import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Section, SectionIntro } from "@/components/section";

const ROWS = [
  ["RM-104", "MS sheet, 2 mm", "150", "₹4,850"],
  ["RM-117", "MS pipe, 25 mm", "320", "₹1,240"],
  ["RM-121", "Hinges, heavy duty", "1,200", "₹38"],
  ["RM-130", "Powder coat, grey", "60", "₹2,300"],
];

export function ChatFirst() {
  return (
    <Section id="chat-first">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <SectionIntro
          id="chat-first"
          index="05"
          label="Chat-first, not chat-only"
          title="Ask in plain language. Review in clear screens."
          className="lg:col-span-6"
        />
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8 lg:pt-12">
          Simple tasks are fastest in conversation. When there&apos;s more to look at, like a 40-line order, a reconciliation or a
          report, simplrun.ai brings up the right form or table. You can still open the standard ERPNext screens whenever you want.
        </p>
      </div>

      <Reveal className="mt-16">
        <figure>
          <div
            role="img"
            aria-label="Example: a chat request to raise a purchase order turns into an editable order table with Edit, Open in ERPNext and Approve buttons."
            className="grid items-center gap-4 lg:grid-cols-[5fr_auto_7fr]"
          >
            <div className="rounded-lg border border-border bg-card p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">1 · Ask</p>
              <p className="mt-4 rounded-lg rounded-br-sm bg-foreground px-4 py-3 text-sm leading-relaxed text-background">
                Raise a purchase order to Mehta Steel for everything below reorder level.
              </p>
              <div className="mt-4 flex gap-2.5 text-sm">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <Sparkles aria-hidden className="h-3 w-3" />
                </span>
                <p>40 items are below reorder level. I&apos;ve opened the order so you can check it.</p>
              </div>
            </div>

            <div aria-hidden className="flex justify-center text-accent">
              <ArrowRight className="hidden h-5 w-5 lg:block" />
              <ArrowDown className="h-5 w-5 lg:hidden" />
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">2 · Review</p>
                  <p className="mt-1 text-sm font-semibold">Purchase order · Mehta Steel</p>
                </div>
                <span className="rounded-full bg-tint-amber-soft px-2 py-0.5 text-[11px] font-medium text-tint-amber">Draft</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[380px] text-xs">
                  <thead>
                    <tr className="text-left font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                      <th className="px-5 py-2 font-normal">Code</th>
                      <th className="px-2 py-2 font-normal">Item</th>
                      <th className="px-2 py-2 text-right font-normal">Qty</th>
                      <th className="px-5 py-2 text-right font-normal">Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((r) => (
                      <tr key={r[0]} className="border-t border-border">
                        <td className="px-5 py-2.5 font-mono text-muted-foreground">{r[0]}</td>
                        <td className="px-2 py-2.5">{r[1]}</td>
                        <td className="px-2 py-2.5 text-right">
                          <span className="inline-block min-w-12 rounded border border-border px-2 py-0.5 text-right tabular-nums">{r[2]}</span>
                        </td>
                        <td className="px-5 py-2.5 text-right tabular-nums">{r[3]}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-border">
                      <td colSpan={4} className="px-5 py-2.5 text-muted-foreground">
                        + 36 more lines
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-border px-5 py-3">
                <span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-medium">Edit</span>
                <span className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-medium">Open in ERPNext</span>
                <span className="ml-auto inline-flex h-8 items-center rounded-md bg-accent px-3 text-xs font-medium text-accent-foreground">
                  Approve
                </span>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-xs text-muted-foreground">Illustrative example.</figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}
