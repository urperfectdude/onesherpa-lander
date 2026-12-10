"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Circle, FileText, Link2, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;
const ROTATE_MS = 7000;

/**
 * True for the first panel on first load: it renders already complete, so the
 * window is never empty before scripts run. Animation starts from the first
 * tab change.
 */
const InstantCtx = createContext(false);

/** Fades one beat of a conversation in, once, after `delay` seconds. */
function Beat({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  const instant = useContext(InstantCtx);
  if (reduce || instant) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function UserMsg({ children }: { children: ReactNode }) {
  return (
    <Beat delay={0.1} className="flex justify-end">
      <p className="neu-accent max-w-[85%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-sm text-accent-foreground">
        {children}
      </p>
    </Beat>
  );
}

function Avatar() {
  return (
    <span className="neu-sm mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-accent">
      <Sparkles className="h-3.5 w-3.5" aria-hidden />
    </span>
  );
}

/** Three bouncing dots: the "simplrun.ai is preparing this" beat. */
function Typing() {
  return (
    <div className="flex gap-2.5" aria-hidden>
      <Avatar />
      <div className="neu-inset flex items-center gap-1 rounded-full px-3.5 py-2.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function Reply({ text, children }: { text: ReactNode; children: ReactNode }) {
  const reduce = useReducedMotion();
  const instant = useContext(InstantCtx);
  const [typing, setTyping] = useState(!reduce && !instant);

  useEffect(() => {
    if (reduce || instant) return;
    const t = setTimeout(() => setTyping(false), 1100);
    return () => clearTimeout(t);
  }, [reduce, instant]);

  if (typing) {
    return (
      <Beat delay={0.35}>
        <Typing />
      </Beat>
    );
  }

  return (
    <Beat delay={0} className="flex gap-2.5">
      <Avatar />
      <div className="min-w-0 flex-1 space-y-3">
        <p className="text-sm text-foreground">{text}</p>
        <div className="neu-sm overflow-hidden rounded-xl">{children}</div>
      </div>
    </Beat>
  );
}

function Actions({ secondary, primary }: { secondary: string; primary: string }) {
  const reduce = useReducedMotion();
  const instant = useContext(InstantCtx);
  return (
    <Beat delay={0.35} className="flex gap-3 border-t border-border px-4 py-3">
      <span className="neu-sm inline-flex flex-1 items-center justify-center rounded-lg px-3 py-2 text-xs font-medium text-foreground">
        {secondary}
      </span>
      <motion.span
        className="neu-accent inline-flex flex-1 items-center justify-center rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground"
        animate={reduce || instant ? undefined : { scale: [1, 1.05, 1] }}
        transition={{ duration: 0.6, delay: 1, ease: "easeInOut" }}
      >
        {primary}
      </motion.span>
    </Beat>
  );
}

function CardHead({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-accent" aria-hidden />
        <span className="text-sm font-semibold text-foreground">{title}</span>
      </div>
      {badge && (
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{badge}</span>
      )}
    </div>
  );
}

/* ---------- 1 · Set up ---------- */

const SETUP = [
  { label: "Company and GST details", done: true },
  { label: "Chart of accounts", done: true },
  { label: "Warehouses: Pune Main, Pune East", done: true },
  { label: "Roles: Accounts, Sales, Stores", done: true },
  { label: "Opening balances: waiting for your file", done: false },
];

function SetupPanel() {
  return (
    <>
      <UserMsg>We distribute packaging in Pune. Two warehouses, GST registered, about ten staff.</UserMsg>
      <Reply text="Got it. Here's what I've set up in ERPNext so far.">
        <CardHead title="Your setup" badge="4 of 5 done" />
        <ul className="space-y-2.5 px-4 py-3 text-xs">
          {SETUP.map((s) => (
            <li key={s.label} className="flex items-center gap-2.5">
              {s.done ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
              ) : (
                <Circle className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
              )}
              <span className={s.done ? "text-foreground" : "text-muted-foreground"}>{s.label}</span>
            </li>
          ))}
        </ul>
        <Actions secondary="Review setup" primary="Upload balances" />
      </Reply>
    </>
  );
}

/* ---------- 2 · Run ---------- */

const LINES = [
  { item: "Steel rack, 4-shelf", qty: 20, rate: "₹3,200", amount: "₹64,000" },
  { item: "Plastic crates, 50 L", qty: 120, rate: "₹260", amount: "₹31,200" },
];

function RunPanel() {
  return (
    <>
      <UserMsg>Create a sales invoice for Sharma Distributors against yesterday&apos;s delivery.</UserMsg>
      <Reply text="Here's the draft from delivery note DN-0418. Please review before I post it.">
        <CardHead title="Sales invoice" badge="Draft" />
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 px-4 py-3 text-xs">
          <div>
            <dt className="text-muted-foreground">Customer</dt>
            <dd className="font-medium text-foreground">Sharma Distributors</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Linked delivery</dt>
            <dd className="flex items-center gap-1 font-medium text-foreground">
              <Link2 className="h-3 w-3 text-accent" aria-hidden />
              DN-0418
            </dd>
          </div>
        </dl>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-y border-border bg-muted/40 text-muted-foreground">
              <th className="px-4 py-1.5 text-left font-medium">Item</th>
              <th className="px-2 py-1.5 text-right font-medium">Qty</th>
              <th className="hidden px-2 py-1.5 text-right font-medium sm:table-cell">Rate</th>
              <th className="px-4 py-1.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="text-foreground">
            {LINES.map((l) => (
              <tr key={l.item} className="border-b border-border">
                <td className="px-4 py-2">{l.item}</td>
                <td className="px-2 py-2 text-right">{l.qty}</td>
                <td className="hidden px-2 py-2 text-right sm:table-cell">{l.rate}</td>
                <td className="px-4 py-2 text-right">{l.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-4 py-3 text-xs">
          <span className="text-muted-foreground">Total incl. GST (18%)</span>
          <span className="text-sm font-semibold text-foreground">₹1,12,336</span>
        </div>
        <Actions secondary="Review" primary="Approve" />
      </Reply>
    </>
  );
}

/* ---------- 3 · Ask ---------- */

const OWED = [
  ["Sharma Distributors", "12 days", "₹1,12,400"],
  ["Kapoor Traders", "41 days", "₹48,900"],
  ["Nair Foods", "8 days", "₹27,350"],
];

function AskPanel() {
  return (
    <>
      <UserMsg>Who owes us money right now?</UserMsg>
      <Reply text="₹1,88,650 is due from 3 customers. Kapoor Traders is more than 30 days late.">
        <CardHead title="Money owed to you" />
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-muted-foreground">
              <th className="px-4 py-1.5 text-left font-medium">Customer</th>
              <th className="px-2 py-1.5 text-right font-medium">Waiting</th>
              <th className="px-4 py-1.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="text-foreground">
            {OWED.map(([n, d, v]) => (
              <tr key={n} className="border-b border-border last:border-b-0">
                <td className="px-4 py-2">{n}</td>
                <td className="px-2 py-2 text-right text-muted-foreground">{d}</td>
                <td className="px-4 py-2 text-right font-medium">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Actions secondary="Open full report" primary="Send reminder" />
      </Reply>
    </>
  );
}

/* ---------- frame ---------- */

const TABS = [
  { id: "setup", label: "Set up", caption: "We configure ERPNext", Panel: SetupPanel },
  { id: "run", label: "Run", caption: "Invoices by asking", Panel: RunPanel },
  { id: "ask", label: "Ask", caption: "Answers from live data", Panel: AskPanel },
];

/**
 * Hero product demo: three short conversations covering set up, daily
 * transactions and questions. Rotates on its own until the visitor picks a
 * tab; stays still under prefers-reduced-motion. All data is fictional.
 */
export function HeroDemo() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => {
      setPlayed(true);
      setActive((a) => (a + 1) % TABS.length);
    }, ROTATE_MS);
    return () => clearTimeout(t);
  }, [active, auto, reduce]);

  function select(i: number) {
    setAuto(false);
    setPlayed(true);
    setActive(i);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + TABS.length) % TABS.length;
    select(next);
    document.getElementById(`hero-tab-${TABS[next].id}`)?.focus();
  }

  const { id, Panel } = TABS[active];

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <div
        role="tablist"
        aria-label="simplrun.ai examples"
        onKeyDown={onKeyDown}
        className="neu-inset mx-auto mb-8 grid max-w-xl grid-cols-3 gap-1.5 rounded-2xl p-1.5"
      >
        {TABS.map((t, i) => {
          const isActive = i === active;
          return (
            <button
              key={t.id}
              id={`hero-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls="hero-tabpanel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "relative isolate overflow-hidden rounded-xl px-3 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId={reduce ? undefined : "hero-tab-pill"}
                  aria-hidden
                  className="neu-sm absolute inset-0 -z-10 rounded-xl"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="block text-sm font-semibold">
                <span className={cn("mr-1.5", isActive ? "text-accent" : "text-muted-foreground")}>{i + 1}</span>
                {t.label}
              </span>
              <span className="mt-0.5 hidden text-xs text-muted-foreground sm:block">{t.caption}</span>
              {isActive && auto && !reduce && (
                <motion.span
                  key={`progress-${active}`}
                  aria-hidden
                  className="absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-accent/70"
                  initial={{ width: "0%" }}
                  animate={{ width: "40%" }}
                  transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="neu overflow-hidden rounded-[1.75rem] text-left">
        <div aria-hidden className="flex items-center gap-2 border-b border-border px-5 py-3.5">
          <span className="neu-inset h-3 w-3 rounded-full" />
          <span className="neu-inset h-3 w-3 rounded-full" />
          <span className="neu-inset h-3 w-3 rounded-full" />
          <span className="neu-inset mx-auto rounded-full px-10 py-1 text-[11px] text-muted-foreground">app.simplrun.ai</span>
          <span className="w-[52px]" />
        </div>

        <div
          id="hero-tabpanel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${id}`}
          className="px-4 py-6 sm:px-8 sm:py-8"
        >
          <div className="mx-auto min-h-[400px] max-w-xl space-y-4 sm:min-h-[380px]">
            <InstantCtx.Provider value={!played}>
              <Panel key={id} />
            </InstantCtx.Provider>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-xs text-muted-foreground">Illustrative example.</figcaption>
    </figure>
  );
}
