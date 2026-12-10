"use client";

import { useEffect, useState } from "react";
import { ArrowUp, CreditCard, FolderClosed, Lock, Monitor, RotateCw, Sparkles, User } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { asset } from "@/lib/base-path";
import { cn } from "@/lib/cn";

const REQUEST = "Create a sales invoice for Sharma Distributors against yesterday's delivery.";

const ITEMS = [
  { name: "Steel almirah, 4-shelf", qty: "10", rate: "₹8,400", amount: "₹84,000" },
  { name: "Office chair, mesh", qty: "12", rate: "₹2,650", amount: "₹31,800" },
];

// 0 typing · 1 sent · 2 reply · 3 draft ready
type Phase = 0 | 1 | 2 | 3;

const fade = (on: boolean) =>
  cn("transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0");

/**
 * Hero product mock, modelled on the real app: icon rail, chat on the left,
 * live ERPNext preview on the right. The request types itself, then the draft
 * invoice appears in both panes. Fictional data; reduced motion shows the end state.
 */
export function HeroMock() {
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<Phase>(0);
  const shown: Phase = reduce ? 3 : phase;

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === 0) {
      t =
        typed.length < REQUEST.length
          ? setTimeout(() => setTyped(REQUEST.slice(0, typed.length + 1)), typed.length === 0 ? 900 : 30)
          : setTimeout(() => setPhase(1), 450);
    } else if (phase < 3) {
      t = setTimeout(() => setPhase((p) => (p + 1) as Phase), phase === 1 ? 700 : 600);
    }
    return () => clearTimeout(t);
  }, [reduce, phase, typed]);

  return (
    <figure>
      <div
        role="img"
        aria-label="Example of the simplrun.ai app: a user asks for a sales invoice for Sharma Distributors against yesterday's delivery. simplrun.ai prepares a draft for ₹1,36,644 with Review and Approve buttons, and the same draft opens in the ERPNext preview alongside."
        className="overflow-hidden rounded-xl border border-foreground/15 bg-background-subtle text-left shadow-[0_40px_80px_-48px_color-mix(in_oklab,var(--foreground)_50%,transparent)]"
      >
        <div className="flex lg:h-[540px]">
          {/* icon rail */}
          <div aria-hidden className="hidden w-16 shrink-0 flex-col items-center border-r border-border bg-card py-4 sm:flex">
            <img src={asset("/simplrun_logo_favicon.svg")} alt="" className="h-7 w-7" />
            <span className="mt-4 h-px w-8 bg-border" />
            <span className="mt-4 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <FolderClosed className="h-4 w-4" />
            </span>
            <span className="mt-1 text-[9px] font-medium">Projects</span>
            <span className="mt-4 flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground">
              <CreditCard className="h-4 w-4" />
            </span>
            <span className="mt-auto text-muted-foreground">
              <User className="h-4 w-4" />
            </span>
          </div>

          {/* chat pane */}
          <div className="flex min-w-0 flex-1 flex-col border-r border-border bg-card lg:max-w-[400px]">
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-sm font-semibold text-accent">K</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight">Kapoor Traders</p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-tint-green" />
                  ERPNext
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-hidden px-4 py-5 max-lg:min-h-[360px]">
              <p className={cn("ml-auto max-w-[88%] rounded-lg rounded-br-sm bg-accent-soft px-3.5 py-2.5 text-[13px] leading-relaxed", fade(shown >= 1))}>
                {REQUEST}
              </p>

              <div className={cn("space-y-3", fade(shown >= 2))}>
                <p className="flex items-start gap-2 text-[13px] leading-relaxed">
                  <Sparkles aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  Draft ready. I prepared it from delivery DN-00418 and opened it alongside.
                </p>
                <table className={cn("w-full overflow-hidden rounded-md border border-border text-[12px]", fade(shown >= 3))}>
                  <tbody>
                    {[
                      ["Customer", "Sharma Distributors"],
                      ["Items", "2 lines · 22 units"],
                      ["Grand total", "₹1,36,644"],
                    ].map(([k, v]) => (
                      <tr key={k} className="border-b border-border last:border-b-0">
                        <td className="w-[42%] bg-background-subtle px-3 py-2 text-muted-foreground">{k}</td>
                        <td className="px-3 py-2 font-medium tabular-nums">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className={cn("flex gap-2", fade(shown >= 3))}>
                  <span className="inline-flex h-8 flex-1 items-center justify-center rounded-md border border-border text-xs font-medium">Review</span>
                  <span className="inline-flex h-8 flex-1 items-center justify-center rounded-md bg-accent text-xs font-medium text-accent-foreground">
                    Approve
                  </span>
                </div>
              </div>
            </div>

            {/* composer */}
            <div className="m-3 flex items-center gap-2 rounded-lg border border-border px-3 py-2.5">
              <p className="min-w-0 flex-1 truncate text-[13px]">
                {shown === 0 ? (
                  <>
                    {typed}
                    <span aria-hidden className="animate-caret ml-px inline-block h-3.5 w-px translate-y-0.5 bg-accent" />
                  </>
                ) : (
                  <span className="text-muted-foreground/70">Ask anything about your business…</span>
                )}
              </p>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <ArrowUp aria-hidden className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* ERPNext preview pane */}
          <div className="hidden min-w-0 flex-[1.4] flex-col p-3 lg:flex">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-muted-foreground">
              <RotateCw aria-hidden className="h-3.5 w-3.5" />
              <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md bg-background-subtle px-2.5 py-1 font-mono text-[11px]">
                <Lock aria-hidden className="h-3 w-3 shrink-0" />
                /app/sales-invoice/ACC-SINV-2026-00042
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-foreground">
                <Monitor aria-hidden className="h-3 w-3" />
                Preview
              </span>
            </div>

            <div className="mt-3 flex-1 overflow-hidden rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <div>
                  <p className="text-[11px] text-muted-foreground">Sales Invoice</p>
                  <p className="text-sm font-semibold">{shown >= 3 ? "ACC-SINV-2026-00042" : "New Sales Invoice"}</p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors duration-500",
                    shown >= 3 ? "bg-tint-amber-soft text-tint-amber" : "bg-muted text-muted-foreground"
                  )}
                >
                  {shown >= 3 ? "Draft" : "Not saved"}
                </span>
              </div>

              <div className={cn("px-5 py-4", fade(shown >= 3))}>
                <dl className="grid grid-cols-3 gap-4 text-[12px]">
                  {[
                    ["Customer", "Sharma Distributors"],
                    ["Posting date", "10-12-2026"],
                    ["Against delivery", "DN-00418"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="mt-1 rounded-md bg-background-subtle px-2.5 py-1.5 font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>

                <table className="mt-5 w-full text-[12px]">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-2 font-normal">Item</th>
                      <th className="px-2 py-2 text-right font-normal">Qty</th>
                      <th className="px-2 py-2 text-right font-normal">Rate</th>
                      <th className="py-2 pl-2 text-right font-normal">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {ITEMS.map((it) => (
                      <tr key={it.name} className="border-b border-border">
                        <td className="py-2 pr-2">{it.name}</td>
                        <td className="px-2 py-2 text-right">{it.qty}</td>
                        <td className="px-2 py-2 text-right">{it.rate}</td>
                        <td className="py-2 pl-2 text-right">{it.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <dl className="ml-auto mt-4 w-56 space-y-1.5 text-[12px] tabular-nums">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Net total</dt>
                    <dd>₹1,15,800</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">GST 18%</dt>
                    <dd>₹20,844</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-1.5 font-semibold">
                    <dt>Grand total</dt>
                    <dd>₹1,36,644</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
