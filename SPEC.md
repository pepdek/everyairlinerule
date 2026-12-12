# EveryAirlineRule.com — Master Sitemap & Schema Specification

## Top Navigation (5 Links)
1. `All rules` (`/all`)
2. `A to Z` (`/a-to-z`)
3. `Check my flight` (`/check`)
4. `For your agent` (`/agent`)
5. `My claim` (`/my-claim`)

## Core Routes
- `/` — Hero + Interactive 30-Second Flight Disruption Checker + Filterable Rule Database + $19 Single Offer Card
- `/check` — Dedicated Flight Disruption & Cash Entitlement Checker (Try Before You Pay)
- `/all` — Complete A–Z Master List
- `/a-to-z` — Alphabetical Index by Rule, Trigger, or Statute
- `/rules/[slug]` (+ `/rules/[slug].md`) — Individual Rule Playbook
- `/special-cases/[slug]` (+ `/special-cases/[slug].md`) — 18 Edge-Case Playbooks
- `/topics/[slug]` (+ `/topics/[slug].md`) — 14 Topic Hubs
- `/when/[slug]` — 7 Clocks & Deadlines Hubs
- `/agent` — Copy-paste AI Agent Claim Prompt + `/llms.txt`, `/rules.md`, `/rules.json` links
- `/my-claim` — LocalStorage-backed Disruption Checklist, Timeline & Exportable Claim Brief
- `/how-we-list` — Trust Charter (Primary Sources, Verification Dates, Zero Airline Pay-to-Play)

## 4-Column Footer (46 Links — Mirrors EveryTaxBreak Link Volume)

### Column 1: Topics (14 Links)
1. Canceled & significantly changed flights (`/topics/cancellations-changes`)
2. Flight delays & tarmac waits (`/topics/delays-and-tarmac`)
3. Involuntary bumping & oversales (`/topics/involuntary-bumping`)
4. Voluntary bumping & vouchers (`/topics/voluntary-bumping`)
5. Delayed, lost & damaged bags (`/topics/baggage-claims`)
6. Ancillary & add-on fee refunds (`/topics/ancillary-fees`)
7. Rebooking & rerouting rights (`/topics/rebooking-rerouting`)
8. 24-hour hold & cancellation rule (`/topics/24-hour-rule`)
9. Cabin & seat downgrades (`/topics/downgrades`)
10. EU261 & international compensation (`/topics/eu261-international`)
11. Award tickets & codeshares (`/topics/awards-and-codeshares`)
12. Online travel agencies (OTAs) (`/topics/otas-and-agents`)
13. Escalation & regulatory complaints (`/topics/escalation-complaints`)
14. Special cases (`/topics/special-cases`)

### Column 2: Who It's For (15 Links)
1. Passenger with a canceled flight
2. Traveler stuck with a travel voucher
3. Delayed flyer missing a connection
4. Involuntarily bumped passenger
5. Traveler with a delayed or lost bag
6. US-to-Europe / EU261 flyer
7. Award-ticket / miles flyer
8. Family traveling on one reservation
9. Business traveler on a tight schedule
10. Traveler who booked via an OTA
11. Flyer hit by a cabin downgrade
12. Passenger owed an ancillary fee refund
13. Traveler on a codeshare / partner flight
14. Flyer filing a carrier or DOT complaint
15. Frequent flyer building a disruption checklist

### Column 3: Deadlines & Clocks (7 Links)
1. 24-hour booking window (`/when/24-hour-window`)
2. At the gate / before accepting a voucher (`/when/before-accepting-voucher`)
3. At the airport / baggage office (`/when/at-baggage-office`)
4. 7-day / 20-day refund clock (`/when/refund-clock`)
5. 12 / 15 / 30-hour bag fee window (`/when/bag-fee-window`)
6. Carrier claim & escalation windows (`/when/carrier-claim-window`)
7. Voucher & travel credit validity (`/when/voucher-expiration`)

### Column 4: Every Page & Trust Docs (10 Links)
1. All rules, A to Z (`/all`)
2. The list, with filters (`/`)
3. Check my flight (`/check`)
4. My claim (`/my-claim`)
5. For your agent (`/agent`)
6. How we verify & list (`/how-we-list`)
7. Rule & regulation sources (`/sources`)
8. Legal & consumer disclaimer (`/disclaimer`)
9. The data (JSON) (`/rules.json`)
10. `llms.txt` (`/llms.txt`)

## 18 Special Cases (`/special-cases/[slug]`)
1. `voucher-instead-of-cash` — Airline offers a voucher instead of a cash refund
2. `rejected-rebooking-refund` — Airline rebooks you, then you decide not to fly
3. `schedule-change-threshold` — Schedule change vs. full cancellation (3h domestic / 6h international)
4. `weather-delay-vs-refund` — Weather or ATC delay vs. cash refund right
5. `eu261-extraordinary-circumstances` — EU261 "extraordinary circumstances" pushback
6. `us-eu-carrier-rule` — US-to-EU vs. EU-to-US carrier eligibility
7. `bumping-vs-cancellation` — Involuntary bumping vs. flight cancellation
8. `voluntary-bump-vouchers` — Voluntary bump voucher traps & expiration
9. `delayed-vs-lost-bag` — Delayed bag vs. permanently lost bag
10. `bag-expense-receipts` — Missing receipts for delayed-bag essentials
11. `damaged-bag-wear-and-tear` — Damaged bag vs. normal wear and tear
12. `codeshare-runaround` — Codeshare & partner airline runaround
13. `ota-booking-disputes` — Booking through an OTA or third party
14. `award-ticket-disruptions` — Award / frequent-flyer tickets
15. `separate-tickets-missed-connection` — Separate tickets / self-transfers
16. `cabin-downgrade-refund` — Cabin downgrade with partial refund
17. `unused-ancillary-fees` — Unused seat or bag add-on fees
18. `24-hour-rule-under-7-days` — 24-hour rule missed because of under-7-day booking

## `data/rules.json` TypeScript Schema
```ts
export interface AirlineRule {
  slug: string;
  title: string;
  topicSlug: string;
  topicName: string;
  clockSlug: string;
  isSpecialCase: boolean;
  jurisdiction: "US DOT" | "EU261" | "UK261" | "Montreal Convention" | "US & International";
  headlineNumber: string; // e.g. "7 business days", "3h+ domestic / 6h+ intl", "Up to €600"
  plainEnglishSummary: string;
  whatYouCanClaim: string[];
  whatNotToDo: string[];
  doneByYou: string[];
  doneByAgentPrompt: string;
  sourceCitation: string;
  sourceUrl: string;
  effectiveNote?: string;
  lastVerified: string; // ISO date e.g. "2026-12-12"
}

---

##
```
