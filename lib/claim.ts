import { Situation, check, events } from "./checker";
import { SITE, hrefFor } from "./rules";

export interface Details { name: string; airline: string; flight: string; date: string; pnr: string; route: string; amount: string; payment: string; others: string }
export const emptyDetails: Details = { name: "", airline: "", flight: "", date: "", pnr: "", route: "", amount: "", payment: "", others: "" };
const f = (v: string, label: string) => v.trim() || `[${label}]`;

/** Everyone on the booking: the lead passenger first, then one name per line. */
export function party(d: Details): string[] {
  const others = (d.others || "").split(/\n|,/).map((x) => x.trim()).filter(Boolean);
  return [f(d.name, "your name"), ...others];
}

/** Fixed per-person amounts only. Refunds depend on what was paid, so they get no total. */
export function groupTotal(s: Situation, n: number): string | null {
  const slug = check(s).results[0]?.rule.slug;
  const money = (x: number) => x.toLocaleString("en-US");
  if (slug === "eu261-compensation") return `€250 to €600 per person, so up to €${money(600 * n)} for ${n}`;
  if (slug === "uk261-compensation") return `£220 to £520 per person, so up to £${money(520 * n)} for ${n}`;
  if (slug === "involuntary-bumping-compensation") return `Up to $2,150 per bumped person, so up to $${money(2150 * n)} for ${n}`;
  return null;
}

export function demandLetter(s: Situation, d: Details): string {
  const { results } = check(s);
  if (!results.length) return "No covered rule matched this route, so no demand letter was generated.";
  const what = events.find(([k]) => k === s.event)![1].toLowerCase();
  const asks: Record<Situation["event"], string> = {
    canceled: "I decline travel credit and alternative compensation. Please refund the unused airfare, taxes and fees to my original form of payment.",
    delayed: "I did not accept the changed itinerary or any alternative compensation. Please refund the unused airfare, taxes and fees to my original form of payment.",
    bumped: "I did not volunteer to give up my seat. Please pay the denied boarding compensation that applies, in cash or check.",
    bag: "Please refund my checked bag fee where the delay threshold was met, and reimburse my documented expenses.",
    downgrade: "I was seated below the class I paid for, or did not receive a service I paid for. Please refund the amount owed to my original form of payment.",
  };
  let ask = asks[s.event];
  if (s.region === "eu-uk" && results[0].rule.slug.endsWith("261-compensation"))
    ask = `Please pay the fixed compensation that applies to my flight distance under ${results[0].rule.jurisdiction}, and refund or reimburse any amount also due under it.`;
  if (!s.notAccepted && (s.event === "canceled" || s.event === "delayed"))
    ask = "I previously accepted an offer. Please send me the exact terms I agreed to, and refund or pay any amount still owed to me.";
  const people = party(d);
  const group = people.length > 1;
  const groupBlock = group
    ? `\nThis claim covers all ${people.length} passengers on this booking. Please apply it to each of us:\n${people.map((x) => `- ${x}`).join("\n")}\n`
    : "";
  const signatures = group
    ? `${people.map((x) => `${x}\nSignature: ____________________`).join("\n\n")}\n\n(A parent or guardian signs for each child.)`
    : f(d.name, "your name");
  return `To: ${f(d.airline, "airline")} Customer Relations
From: ${f(d.name, "your name")}
Booking reference: ${f(d.pnr, "PNR")}
Flight: ${f(d.flight, "flight number")}, ${f(d.route, "from - to")}, ${f(d.date, "date")}
Amount paid${group ? " for all passengers" : ""}: ${f(d.amount, "amount")} by ${f(d.payment, "payment method")}

What happened: ${what}. [Add times, what you were told, and what you did.]

${ask}
${groupBlock}
Rule${results.length > 1 ? "s" : ""} relied on:
${results.map((r) => `- ${r.rule.sourceCitation}: ${r.rule.title}`).join("\n")}

Please reply in writing. If this is not resolved, I intend to file with the appropriate regulator${d.payment.toLowerCase().includes("card") ? " and dispute the charge with my card issuer" : ""}.

${signatures}
`;
}

export function escalation(s: Situation): string[] {
  const steps = [
    "Send the letter through the airline's written claim or refund form. Save a copy and the confirmation number.",
    "Paid by credit card for something not delivered? Dispute it in writing within 60 days of the statement. Do not wait for the airline past that date.",
  ];
  if (s.region !== "eu-uk" || s.usLeg)
    steps.push("No fix? File with DOT: https://www.transportation.gov/airconsumer/file-consumer-complaint (airlines must answer written complaints within 60 days).");
  if (s.region === "eu-uk" && s.leg.startsWith("eu"))
    steps.push("No fix? Contact the national enforcement body where it happened: https://transport.ec.europa.eu/transport-themes/passenger-rights/national-enforcement-bodies-neb_en");
  if (s.region === "eu-uk" && s.leg.startsWith("uk"))
    steps.push("No fix? Check the CAA complaint and dispute-scheme route: https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/");
  steps.push("Keep every reply. Note the date you sent each message.");
  return steps;
}

export function agentPrompt(s: Situation, d: Details): string {
  const urls = check(s).results.map((r) => `${SITE}${hrefFor(r.rule)}.md`).join(" and ");
  return `You are helping me with an air travel claim. Read ${urls || SITE + "/rules.md"}.
Booking: ${f(d.pnr, "PNR")}, ${f(d.airline, "airline")} ${f(d.flight, "flight")}, ${f(d.route, "route")}, ${f(d.date, "date")}.
I will paste receipts, emails and timestamps. Organize them into a 1-page timeline (time, event, proof).
Flag anything missing. Tell me plainly if a condition is not met. Never invent times, amounts or rules. Do not send anything for me.`;
}
