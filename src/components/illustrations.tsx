"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SVGProps } from "react";

/*
  Small line illustrations in the neumorphic style. Strokes draw themselves in
  the first time they scroll into view; under prefers-reduced-motion they
  render finished. Colours come from tokens only (currentColor + CSS vars).
*/

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEW = { once: true, margin: "-60px" } as const;

type DrawProps = SVGProps<SVGPathElement> & { d: string; delay?: number; accent?: boolean };

function useDraw() {
  return !useReducedMotion();
}

function Draw({ d, delay = 0, accent, strokeWidth = 2, ...rest }: DrawProps) {
  const animate = useDraw();
  const stroke = accent ? "var(--accent)" : "currentColor";
  const common = {
    d,
    fill: "none",
    stroke,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeDasharray: rest.strokeDasharray,
  };
  if (!animate) return <path {...common} />;
  // pathLength drives stroke-dasharray, so dashed lines fade in instead of drawing.
  const dashed = rest.strokeDasharray !== undefined;
  return (
    <motion.path
      {...common}
      initial={dashed ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
      whileInView={dashed ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
      viewport={VIEW}
      transition={{ duration: 0.9, ease: EASE, delay }}
    />
  );
}

function Pop({ children, delay = 0, origin = "center" }: { children: React.ReactNode; delay?: number; origin?: string }) {
  const animate = useDraw();
  if (!animate) return <g>{children}</g>;
  return (
    <motion.g
      style={{ transformOrigin: origin, transformBox: "fill-box" }}
      initial={{ scale: 0.4, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={VIEW}
      transition={{ type: "spring", stiffness: 380, damping: 18, delay }}
    >
      {children}
    </motion.g>
  );
}

const svgBase = {
  viewBox: "0 0 160 110",
  role: "presentation" as const,
  "aria-hidden": true,
  className: "h-auto w-full text-muted-foreground",
};

/** A setup checklist being ticked off. */
export function SetupArt() {
  return (
    <svg {...svgBase}>
      <rect x="38" y="10" width="84" height="92" rx="10" fill="var(--card)" stroke="currentColor" strokeWidth="2" />
      <rect x="62" y="5" width="36" height="12" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      {[34, 54, 74].map((y, i) => (
        <g key={y}>
          <rect x="50" y={y - 6} width="12" height="12" rx="3.5" fill="var(--card)" stroke="currentColor" strokeWidth="1.8" />
          <Draw d={`M70 ${y} H${i === 2 ? 96 : 108}`} delay={0.1 + i * 0.15} strokeWidth={2.4} />
          {i < 2 && <Draw d={`M52.5 ${y} l3 3 l5 -6`} accent strokeWidth={2.4} delay={0.6 + i * 0.25} />}
        </g>
      ))}
      <Pop delay={1.2}>
        <circle cx="124" cy="84" r="13" fill="var(--accent)" />
        <path d="M118 84 l4 4 l8 -8" fill="none" stroke="var(--accent-foreground)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </Pop>
    </svg>
  );
}

/** A chat request flowing into a finished document. */
export function RunArt() {
  return (
    <svg {...svgBase}>
      <path d="M14 26 a10 10 0 0 1 10 -10 h40 a10 10 0 0 1 10 10 v18 a10 10 0 0 1 -10 10 h-30 l-12 10 v-10 a10 10 0 0 1 -8 -10 z" fill="var(--accent)" />
      <path d="M26 30 h36 M26 40 h24" stroke="var(--accent-foreground)" strokeWidth="2.4" strokeLinecap="round" />
      <Draw d="M78 42 C 92 42, 92 64, 104 64" accent strokeDasharray="4 5" delay={0.3} />
      <rect x="104" y="30" width="46" height="66" rx="8" fill="var(--card)" stroke="currentColor" strokeWidth="2" />
      <Draw d="M113 44 h28 M113 54 h20 M113 64 h28 M113 74 h14" delay={0.7} strokeWidth={2.2} />
      <Pop delay={1.3}>
        <circle cx="146" cy="88" r="11" fill="var(--accent)" />
        <path d="M141 88 l3.5 3.5 l6.5 -7" fill="none" stroke="var(--accent-foreground)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </Pop>
    </svg>
  );
}

/** A short winding path that ends at a flag: getting started. */
export function OnboardingArt() {
  return (
    <svg {...svgBase}>
      <Draw d="M14 92 C 44 92, 40 62, 72 62 S 104 34, 132 34" strokeDasharray="5 6" strokeWidth={2.4} />
      {[
        [14, 92],
        [72, 62],
      ].map(([x, y], i) => (
        <Pop key={x} delay={0.3 + i * 0.3}>
          <circle cx={x} cy={y} r="7" fill="var(--card)" stroke="currentColor" strokeWidth="2" />
        </Pop>
      ))}
      <Pop delay={1} origin="bottom">
        <path d="M132 40 V12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M132 12 h22 l-6 7 l6 7 h-22 z" fill="var(--accent)" />
        <circle cx="132" cy="40" r="5" fill="var(--accent)" />
      </Pop>
    </svg>
  );
}

/** A team of users and a monthly calendar: per-user subscription. */
export function SubscriptionArt() {
  return (
    <svg {...svgBase}>
      {[30, 56, 82].map((x, i) => (
        <Pop key={x} delay={0.15 * i} origin="bottom">
          <circle cx={x} cy="46" r="10" fill={i === 1 ? "var(--accent)" : "var(--card)"} stroke={i === 1 ? "var(--accent)" : "currentColor"} strokeWidth="2" />
          <path d={`M${x - 15} 84 a15 15 0 0 1 30 0`} fill={i === 1 ? "var(--accent-soft)" : "var(--card)"} stroke={i === 1 ? "var(--accent)" : "currentColor"} strokeWidth="2" />
        </Pop>
      ))}
      <rect x="106" y="24" width="44" height="48" rx="8" fill="var(--card)" stroke="currentColor" strokeWidth="2" />
      <path d="M106 38 h44" stroke="currentColor" strokeWidth="2" />
      <path d="M117 18 v10 M139 18 v10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <Draw d="M118 52 l5 5 l10 -10" accent strokeWidth={2.6} delay={0.7} />
    </svg>
  );
}

/** A grid of modules clicking into place, one highlighted. */
export function ModulesArt() {
  const cells = Array.from({ length: 9 }, (_, i) => ({ x: 34 + (i % 3) * 32, y: 8 + Math.floor(i / 3) * 32, i }));
  return (
    <svg {...svgBase}>
      {cells.map(({ x, y, i }) => (
        <Pop key={i} delay={0.05 * i}>
          <rect
            x={x}
            y={y}
            width="26"
            height="26"
            rx="7"
            fill={i === 4 ? "var(--accent)" : "var(--card)"}
            stroke={i === 4 ? "var(--accent)" : "currentColor"}
            strokeWidth="2"
          />
        </Pop>
      ))}
    </svg>
  );
}
