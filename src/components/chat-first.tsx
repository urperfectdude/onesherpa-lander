import { ArrowRight, ArrowDown, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

const ROWS = [
  ["RM-104", "MS sheet, 2 mm", "150", "₹4,850"],
  ["RM-117", "MS pipe, 25 mm", "320", "₹1,240"],
  ["RM-121", "Hinges, heavy duty", "1,200", "₹38"],
  ["RM-130", "Powder coat, grey", "60", "₹2,300"],
];

export function ChatFirst() {
  return (
    <section aria-labelledby="chatfirst-title" >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeader id="chatfirst-title" eyebrow="Chat-first, not chat-only" title="Ask in plain language. Review in clear screens.">
          Simple tasks are fastest in conversation. When there&apos;s more to look at, like a
          40-line order, a reconciliation or a report, simplrun.ai brings up the right form or
          table. You can still open the standard ERPNext screens whenever you want.
        </SectionHeader>

        <Reveal delay={0.1} className="mt-14">
          <div
            role="img"
            aria-label="Example: a chat request to create a purchase order turns into an editable order table."
            className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1.6fr]"
          >
            <div className="neu rounded-3xl p-5">
              <p className="text-xs font-medium text-muted-foreground">1 · Ask</p>
              <p className="neu-accent mt-3 rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-sm text-accent-foreground">
                Raise a purchase order to Mehta Steel for everything below reorder level.
              </p>
              <div className="mt-3 flex gap-2 text-sm text-foreground">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p>40 items are below reorder level. I&apos;ve opened the order so you can check it.</p>
              </div>
            </div>

            <div className="flex justify-center text-accent">
              <ArrowRight className="hidden h-5 w-5 lg:block" />
              <ArrowDown className="h-5 w-5 lg:hidden" />
            </div>

            <div className="neu overflow-hidden rounded-3xl">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">2 · Review</p>
                  <p className="text-sm font-semibold text-foreground">Purchase order · Mehta Steel</p>
                </div>
                <span className="neu-inset rounded-full px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">Draft</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[380px] text-xs">
                  <thead>
                    <tr className="text-muted-foreground">
                      <th className="px-4 py-2 text-left font-medium">Code</th>
                      <th className="px-2 py-2 text-left font-medium">Item</th>
                      <th className="px-2 py-2 text-right font-medium">Qty</th>
                      <th className="px-4 py-2 text-right font-medium">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground">
                    {ROWS.map((r) => (
                      <tr key={r[0]} className="border-t border-border transition-colors hover:bg-accent-soft/40">
                        <td className="px-4 py-2 font-mono text-muted-foreground">{r[0]}</td>
                        <td className="px-2 py-2">{r[1]}</td>
                        <td className="px-2 py-2 text-right">
                          <span className="neu-inset inline-block min-w-12 rounded-md px-2 py-0.5 text-right">{r[2]}</span>
                        </td>
                        <td className="px-4 py-2 text-right">{r[3]}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-border">
                      <td colSpan={4} className="px-4 py-2 text-muted-foreground">+ 36 more lines</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex gap-3 border-t border-border px-5 py-3.5">
                <span className="neu-sm rounded-lg px-3 py-1.5 text-xs font-medium text-foreground">Edit</span>
                <span className="neu-sm rounded-lg px-3 py-1.5 text-xs font-medium text-foreground">Open in ERPNext</span>
                <span className="neu-accent ml-auto rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">Approve</span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">Illustrative example.</p>
        </Reveal>
      </div>
    </section>
  );
}
