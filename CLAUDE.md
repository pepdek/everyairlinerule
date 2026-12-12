# EveryAirlineRule.com — Engineering & Content Rules

## Mission
Build `EveryAirlineRule.com`, a fast, static-first, agent-readable passenger rights database and disruption checker modeled on EveryTaxBreak.com and built with Marc Lou's 31 viral product principles.

## Tech Stack & Design Constraints
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS (or Astro if static-first preferred—Next.js App Router handles dynamic `.md` route handlers cleanly).
- **Design:** `DESIGN.md` governs the look and copy style. Cool palette only: white, ink `#0D1C2B`, one signal colour `#00607A` for the main action and the pen strike.
- **Typography & Copy Rules:**
  - Fifth-grade reading level. Numbers over adjectives ("7 business days", "3+ hours domestic / 6+ hours international", "$19 once").
  - Zero fluff, zero stock photos, zero popups, zero subscription pricing for travellers (the B2B data license at /license is monthly).
  - Educational consumer rights information, not legal advice.

## Mandatory Agent-First Architecture (EveryTaxBreak Mirror)
1. **Canonical Data (`data/rules.json`):** Single source of truth for all 14 Topics, 18 Special Cases, 7 Clocks/Deadlines, and individual rule playbooks.
2. **Markdown Twins (`[route].md`):** Every `/rules/[slug]`, `/special-cases/[slug]`, and `/topics/[slug]` page MUST have an identical plain-text `text/markdown` route at `/rules/[slug].md`, `/special-cases/[slug].md`, and `/topics/[slug].md` (via Next.js route handlers or middleware rewrite).
3. **Root Agent Endpoints:**
   - `/llms.txt` (`text/plain; charset=utf-8`): Structured index of the entire site, license (CC BY 4.0), and direct `.md` URLs.
   - `/rules.md` (`text/markdown; charset=utf-8`): Complete compiled Markdown dump of all rules and special cases.
   - `/rules.json` (`application/json`): Public machine-readable dataset.

## Regulatory Accuracy Guardrails (2026–2027)
- Ground all U.S. DOT rules in 14 CFR Part 259 / Part 260 (automatic cash refunds when a flight is canceled or significantly changed—over 3 hours domestic, over 6 hours international—and the passenger rejects rebooking/vouchers; due within 7 business days for credit cards, 20 calendar days for other payment methods).
- Checked bag fee refunds (14 CFR 260.2 / 260.5): bag more than 12 hours late (domestic), 15 hours (international, flight 12 hours or less) or 30 hours (international, flight over 12 hours). A Mishandled Baggage Report is required.
- Note upcoming DOT delay-categorization / rule transition dates where applicable (e.g., flights starting Jan 1, 2027 / Feb 1, 2027) without inventing unverified dollar guarantees.
- Ground EU261 (€250 / €400 / €600) strictly in Regulation (EC) No 261/2004 (departing an EU airport on any carrier, or arriving in the EU on an EU carrier). UK flights fall under UK261 (£220 / £350 / £520), a separate law.
- Never fabricate citations, carrier policies, or guaranteed payouts. Include `lastVerified` on every entry.
- See `CORRECTIONS.md` before changing any number.
