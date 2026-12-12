import data from "@/data/rules.json";

export interface AirlineRule {
  slug: string;
  title: string;
  topicSlug: string;
  topicName: string;
  clockSlug: string;
  isSpecialCase: boolean;
  jurisdiction: "US DOT" | "EU261" | "UK261" | "Montreal Convention" | "US & International";
  headlineNumber: string;
  plainEnglishSummary: string;
  whatYouCanClaim: string[];
  whatNotToDo: string[];
  doneByYou: string[];
  doneByAgentPrompt: string;
  sourceCitation: string;
  sourceUrl: string;
  effectiveNote?: string;
  lastVerified: string;
}

export const rules = data as AirlineRule[];
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://everyairlinerule.com";

export const topics: [string, string][] = [
  ["cancellations-changes", "Canceled & significantly changed flights"],
  ["delays-and-tarmac", "Flight delays & tarmac waits"],
  ["involuntary-bumping", "Involuntary bumping & oversales"],
  ["voluntary-bumping", "Voluntary bumping & vouchers"],
  ["baggage-claims", "Delayed, lost & damaged bags"],
  ["ancillary-fees", "Ancillary & add-on fee refunds"],
  ["rebooking-rerouting", "Rebooking & rerouting rights"],
  ["24-hour-rule", "24-hour hold & cancellation rule"],
  ["downgrades", "Cabin & seat downgrades"],
  ["eu261-international", "EU261 & international compensation"],
  ["awards-and-codeshares", "Award tickets & codeshares"],
  ["otas-and-agents", "Online travel agencies (OTAs)"],
  ["escalation-complaints", "Escalation & regulatory complaints"],
  ["special-cases", "Special cases"],
];

export const clocks: [string, string][] = [
  ["24-hour-window", "24-hour booking window"],
  ["before-accepting-voucher", "At the gate / before accepting a voucher"],
  ["at-baggage-office", "At the airport / baggage office"],
  ["refund-clock", "7-day / 20-day refund clock"],
  ["bag-fee-window", "12 / 15 / 30-hour bag fee window"],
  ["carrier-claim-window", "Carrier claim & escalation windows"],
  ["voucher-expiration", "Voucher & travel credit validity"],
];

export const personas: { slug: string; name: string; picks: string[] }[] = [
  ["canceled-flight", "Passenger with a canceled flight", "canceled-flight-cash-refund voucher-instead-of-cash rejected-rebooking-refund rebooking-rights"],
  ["stuck-with-voucher", "Traveler stuck with a travel voucher", "travel-voucher-expiration voucher-instead-of-cash voluntary-bump-vouchers"],
  ["missed-connection", "Delayed flyer missing a connection", "us-delay-meals-hotels separate-tickets-missed-connection eu261-compensation eu261-care-and-rerouting"],
  ["bumped", "Involuntarily bumped passenger", "involuntary-bumping-compensation bumping-vs-cancellation"],
  ["delayed-or-lost-bag", "Traveler with a delayed or lost bag", "delayed-bag-fee-refund delayed-bag-expenses lost-or-damaged-bag delayed-vs-lost-bag bag-expense-receipts"],
  ["us-to-europe", "US-to-Europe / EU261 flyer", "eu261-compensation us-eu-carrier-rule eu261-extraordinary-circumstances uk261-compensation"],
  ["award-flyer", "Award-ticket / miles flyer", "award-ticket-refunds award-ticket-disruptions"],
  ["family", "Family traveling on one reservation", "canceled-flight-cash-refund involuntary-bumping-compensation delayed-bag-expenses eu261-compensation"],
  ["business-traveler", "Business traveler on a tight schedule", "rebooking-rights significant-schedule-change-refund tarmac-delay-limits"],
  ["ota-booker", "Traveler who booked via an OTA", "ota-refunds ota-booking-disputes 24-hour-rule"],
  ["cabin-downgrade", "Flyer hit by a cabin downgrade", "cabin-downgrade cabin-downgrade-refund"],
  ["ancillary-refund", "Passenger owed an ancillary fee refund", "unused-ancillary-fee-refund unused-ancillary-fees delayed-bag-fee-refund"],
  ["codeshare", "Traveler on a codeshare / partner flight", "codeshare-runaround us-eu-carrier-rule"],
  ["filing-complaint", "Flyer filing a carrier or DOT complaint", "dot-complaint regulator-complaint-eu-uk credit-card-chargeback"],
  ["checklist-builder", "Frequent flyer building a disruption checklist", "24-hour-rule canceled-flight-cash-refund delayed-bag-fee-refund involuntary-bumping-compensation travel-voucher-expiration"],
].map(([slug, name, picks]) => ({ slug, name, picks: picks.split(" ") }));

export const getRule = (slug: string) => rules.find((r) => r.slug === slug);
export const hrefFor = (r: AirlineRule) => `/${r.isSpecialCase ? "special-cases" : "rules"}/${r.slug}`;
export const byTopic = (slug: string) =>
  rules.filter((r) => (slug === "special-cases" ? r.isSpecialCase : r.topicSlug === slug));
export const byClock = (slug: string) => rules.filter((r) => r.clockSlug === slug);
export const sorted = () => [...rules].sort((a, b) => a.title.localeCompare(b.title));
