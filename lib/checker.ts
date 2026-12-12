import { AirlineRule, getRule } from "./rules";

export type EventKind = "canceled" | "delayed" | "bumped" | "bag" | "downgrade";
export type Region = "us-domestic" | "us-intl" | "eu-uk";
export type EuLeg = "eu-from" | "eu-to" | "uk-from" | "uk-to";

export interface Situation {
  event: EventKind;
  region: Region;
  leg: EuLeg;
  localCarrier: boolean;
  usLeg: boolean;
  notAccepted: boolean;
}

export const defaultSituation: Situation = {
  event: "canceled", region: "us-domestic", leg: "eu-from", localCarrier: true, usLeg: false, notAccepted: true,
};

export const events: [EventKind, string][] = [
  ["canceled", "Flight canceled"],
  ["delayed", "Delayed / changed 3+ hrs (US) or 6+ hrs (Intl)"],
  ["bumped", "Bumped from oversold flight"],
  ["bag", "Checked bag delayed 12+ hrs (US) / 15–30+ hrs (Intl) or lost"],
  ["downgrade", "Downgraded seat or unused bag/seat fee"],
];

export interface Result { rule: AirlineRule; clock: string; dont: string[]; note: string }

const REFUND = "7 business days by card / 20 calendar days by cash, check or debit";

function make(slug: string, clock: string, note: string): Result {
  const rule = getRule(slug)!;
  return { rule, clock, note, dont: rule.whatNotToDo };
}

function usResult(s: Situation, intl: boolean): Result {
  switch (s.event) {
    case "canceled":
      return make("canceled-flight-cash-refund", REFUND,
        "Cash refund applies if you do not fly the replacement and do not accept a voucher or other compensation.");
    case "delayed":
      return make("significant-schedule-change-refund", REFUND,
        `Needs a departure ${intl ? "6" : "3"}+ hours earlier or arrival ${intl ? "6" : "3"}+ hours later (or new airport, extra connection, lower cabin). Refund only if you do not fly. There is no U.S. cash payment for delay.`);
    case "bumped":
      return make("involuntary-bumping-compensation", "Pay is due at the airport on the day, or within 24 hours if you leave first",
        "Only for involuntary bumping from an oversold flight leaving a U.S. airport. If you volunteered, your deal applies instead.");
    case "bag":
      return make("delayed-bag-fee-refund", `${intl ? "15 hours (flight 12h or less) or 30 hours (longer)" : "12 hours"} late triggers the fee refund`,
        "File a Mishandled Baggage Report first. Keep receipts: reasonable expenses are a separate claim.");
    case "downgrade":
      return make("cabin-downgrade", REFUND,
        "Full refund if you do not fly. Fare difference if you do. For an unused seat or bag fee, see the add-on fee rule.");
  }
}

function euResults(s: Situation): Result[] {
  const uk = s.leg.startsWith("uk");
  const covered = s.leg.endsWith("from") || s.localCarrier;
  const name = uk ? "UK261" : "EU261";
  if (s.event === "bag")
    return [make("delayed-bag-expenses", "Written claim within 21 days of getting the bag back (7 days for damage)",
      "Bags on international trips fall under the Montreal Convention, not EU261/UK261.")];
  if (!covered) return [];
  const comp = uk ? "uk261-compensation" : "eu261-compensation";
  if (s.event === "downgrade")
    return [make("cabin-downgrade-refund", "Within 7 days", `${name} pays back 30%, 50% or 75% of the ticket price by distance.`)];
  const note = {
    canceled: `Choose a refund or rerouting. Cash compensation also applies if you were told less than 14 days ahead and no exception applies.`,
    delayed: `Compensation needs arrival 3+ hours late. Refund option from 5 hours. Extraordinary circumstances are a defense.`,
    bumped: `Involuntary denied boarding: compensation is due immediately, plus refund or rerouting and care.`,
  }[s.event];
  return [make(comp, s.event === "bumped" ? "Compensation due immediately" : "Refunds within 7 days; compensation claim limits vary by country", note)];
}

export function check(s: Situation): { results: Result[]; warnings: string[] } {
  const warnings: string[] = [];
  if (!s.notAccepted)
    warnings.push("You said you already accepted a voucher or rebooking. That can end your right to a cash refund for this flight. Fee refunds, bag claims and EU/UK compensation may still apply. Ask the airline in writing what you agreed to.");
  if (s.region !== "eu-uk") return { results: [usResult(s, s.region === "us-intl")], warnings };
  const results = euResults(s);
  if (!results.length)
    warnings.push(`${s.leg.startsWith("uk") ? "UK261" : "EU261"} does not cover arrivals on an airline from outside the ${s.leg.startsWith("uk") ? "UK or EU" : "EU"}.`);
  if (s.usLeg && s.event !== "bag") results.push(usResult(s, true));
  return { results, warnings };
}
