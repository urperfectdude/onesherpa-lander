# simplrun.ai — Landing Page

> Marketing site for **simplrun.ai**: ERPNext, set up for your business and run by simply asking.
> Source of truth: the founder's (Rajesh) **Landing Page Design Brief v1.0, 10 Dec 2026**. When this
> file and the brief disagree, the brief wins; update this file.

## What the product is

simplrun.ai sets up **ERPNext** (the open-source ERP) for a business, then lets the team run daily
work on it by describing what they need in plain language.

1. **Getting set up.** AI agents configure ERPNext, bring in existing data, and build the
   adjustments the business needs. Standard onboarding costs little or nothing.
2. **Running every day.** Staff create transactions and get reports by asking. simplrun.ai does the
   work in ERPNext, shows it for review, and records it properly.

Pricing: a simple **per-user monthly subscription** that covers the platform and ongoing support.

**Headline:** *ERP, simply run.* · **Core message:** ERP without the ERP learning curve.

What a visitor should walk away believing: *"I can get a real ERP running without hiring
consultants or training my team on complicated software. My people can just ask."*

## Who it's for

- **Primary:** founders, owners and business heads of **SMEs and startups**, any industry, that
  need accounting, inventory, sales, purchasing and reporting. Typically outgrowing spreadsheets,
  put off by implementation cost, or burned by poor ERP adoption.
- **Secondary:** finance, operations and admin heads evaluating it for their teams.
- Don't narrow to one industry. Examples may span trading, distribution, manufacturing, services, D2C.

Write for a business owner, not an IT person. (This is **not** a page for ERP implementers or
Frappe Partners.)

## Message pillars

1. **Set up without the usual cost and effort:** configuration, data migration, customization.
2. **Use it by asking:** chat-to-transaction; near-zero screen learning.
3. **A real ERP underneath, with you in control:** everything lands in ERPNext; people review and
   approve before anything is posted.

## Page structure (current, top to bottom)

Nav → Hero (chat-to-invoice mock) → 01 Problem → 02 What it is (Your team → simplrun.ai → ERPNext)
→ 03 How it works (**Get set up → Run every day**, two phases) → 04 What your team can do (4 role
cards) → 05 Chat-first, not chat-only → 06 You stay in control → 07 Why ERPNext → 08 Pricing (no
numbers) → 09 FAQ → 10 Book-a-demo form → Footer.

**Primary conversion is "Book a demo".** Every Book-a-demo button scrolls to the on-page form
(`#book-demo`). There is no Sign up path.

## Copy guardrails (hard rules)

| Say | Never say |
|---|---|
| "No ERP training needed for everyday tasks" / "near-zero learning curve" | "Zero learning curve" |
| "Standard onboarding at little or no cost" | "Completely free implementation" |
| "Chat-first: ask in plain language, review in clear forms and tables" | "Chat-only" / "No screens ever" |
| "You review and approve before anything is posted" | "Autopilot", "fully autonomous" |
| "Runs on ERPNext, an established open-source ERP" | "Our own ERP" |

- Avoid *magic*, *revolutionary*, *100%*. "AI agents" may be used lightly.
- Keep out of main copy: **DocTypes, Frappe, MCP, LLM, agent orchestration**, architecture talk.
  (Frappe appears only in the footer disclaimer.)
- Copy in the brief is a starting draft: improve wording, but don't change meaning, add claims, or
  add numbers.

## Must NOT appear on the page

Customer/partner logos or "trusted by" strips · testimonials, ratings, case studies · statistics or
performance claims · user counts · price figures, tiers, discounts · certification badges ·
ERPNext/Frappe logos (text mention only) · technical internals · business-model internals ·
lorem ipsum or placeholders.

## Product mocks

- Pattern: user request → short assistant reply → structured result (preview card, table, chart)
  → clear actions (Review / Approve / Edit).
- **Fictional, generic sample data only**, Indian-market flavour: ₹ with Indian digit grouping
  (₹1,36,644), names like Sharma Distributors, Mehta Steel, item codes like FG-220.
- Caption mocks "Illustrative example."

## Design direction

Swiss / International Typographic Style with a restrained tech edge: calm, clear, trustworthy.

1. **Light canvas, one decisive blue accent** for action and focus; small tint pairs
   (`--tint-*`) only inside product mocks.
2. **Grid and hairlines:** 12-column grid, `max-w-[1200px]`, hairline rules (`border-border`,
   `border-foreground` for section rules), generous whitespace.
3. **Typography:** Geist sans; large tight headlines vs. quiet body; mono uppercase index labels
   (`01 — The problem`).
4. **Motion:** short fades/reveals only; always honour `prefers-reduced-motion`.
5. **Avoid:** robots, brains, glowing orbs, purple AI gradients, stock photos, dense icon grids,
   fake dashboards with meaningless charts.
6. **Mobile-first:** many visitors arrive from WhatsApp or LinkedIn on a phone; test at 375px.

## Tech stack

- **Next.js 16** (App Router, static export for GitHub Pages: `output: "export"`) + **TypeScript**
- **Tailwind CSS v4**: tokens as CSS variables in `src/app/globals.css`, mapped via `@theme inline`
- **Framer Motion** for reveals/accordion, **lucide-react** for line icons
- Hosted on **GitHub Pages** at simplrun.ai (`dev` branch previews at `/dev/`)

## Conventions

- **Never hardcode hex colours in components.** All colour lives in `globals.css` tokens.
- Shared primitives: `Section` / `SectionIntro` / `SectionLabel` (`src/components/section.tsx`),
  `BookDemoLink` / `SecondaryLink` (`src/components/cta.tsx`), `Reveal` for scroll fades.
- Components are server-first; add `"use client"` only where interaction needs it.
- Analytics: `track()` in `src/lib/track.ts` (`book_demo_click`, `demo_form_submit`); tool TBD.
- Brand renders lowercase: `simplrun.ai` in copy and metadata, never `Simplrun`.
- Accessibility and responsive behaviour are not optional: semantics, contrast, focus states,
  keyboard-operable accordion and form, alt text / `aria-label` on mocks.

## Open items (Rajesh to confirm)

1. Logo, colours, brand guidelines.
2. Contact email, and where demo-form submissions go (`NEXT_PUBLIC_DEMO_FORM_ENDPOINT`; falls back
   to Calendly today).
3. Final wording for data ownership (FAQ) and the ERPNext/Frappe footer disclaimer.
4. Whether hosting is included in the subscription.
5. Exact scope wording for standard onboarding.
6. That review-and-approve and role-based access match the product at launch.
7. Privacy Policy and Terms pages (footer links to add once they exist).

## Subagents (in `.claude/agents/`)

- **design-system-architect**: tokens, theme, visual language.
- **landing-copywriter**: headlines, section copy, CTAs. Owns the words, within the guardrails above.
- **section-builder**: implements sections as Next + Tailwind components.
- **ui-polish-reviewer**: responsive, accessibility, motion and consistency QA.
- **erp-domain-advisor**: keeps ERPNext references accurate and jargon-free for SME owners.

## Definition of done for a section

Copy within the guardrails · nothing from the must-not list · responsive (375px → desktop) · tokens,
not hex · accessible (semantics, contrast, focus, reduced motion) · Swiss-level restraint.
