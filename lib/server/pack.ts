import "server-only";
import { Situation, check, events } from "../checker";
import { Pack } from "../claim";
import { SITE, hrefFor } from "../rules";

function letter(s: Situation): string {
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
  return `To: {{airline}} Customer Relations
From: {{name}}
Booking reference: {{pnr}}
Flight: {{flight}}, {{route}}, {{date}}
Amount paid{{forAll}}: {{amount}} by {{payment}}

What happened: ${what}. [Add times, what you were told, and what you did.]

${ask}
{{groupBlock}}
Rule${results.length > 1 ? "s" : ""} relied on:
${results.map((r) => `- ${r.rule.sourceCitation}: ${r.rule.title}`).join("\n")}

Please reply in writing. If this is not resolved, I intend to file with the appropriate regulator{{cardNote}}.

{{signatures}}
`;
}

function escalation(s: Situation): string[] {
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

function agentPrompt(s: Situation): string {
  const urls = check(s).results.map((r) => `${SITE}${hrefFor(r.rule)}.md`).join(" and ");
  return `You are helping me with an air travel claim. Read ${urls || SITE + "/rules.md"}.
Booking: {{pnr}}, {{airline}} {{flight}}, {{route}}, {{date}}.
I will paste receipts, emails and timestamps. Organize them into a 1-page timeline (time, event, proof).
Flag anything missing. Tell me plainly if a condition is not met. Never invent times, amounts or rules. Do not send anything for me.`;
}

/** Answers to the usual refusals, matched to the traveller's situation. */
function replies(s: Situation): Pack["replies"] {
  const euUk = s.region === "eu-uk";
  const us = !euUk || s.usLeg;
  const law = s.leg.startsWith("uk") ? "UK261" : "EU261";
  const refundEvent = s.event === "canceled" || s.event === "delayed";
  const out: Pack["replies"] = [];

  if (refundEvent && us) out.push({
    says: "It was weather or air traffic control, so we owe you nothing.",
    reply: "I am asking for a refund of a flight I did not take, not for delay compensation. Under 14 CFR Part 260 the reason for the cancellation or significant change does not remove the refund. Please refund my original form of payment.",
    theyAreRight: "They are right that U.S. law pays no extra cash for a delay. They are also right if you flew the changed flight, or the change was under 3 hours (domestic) or 6 hours (international) with no other significant change.",
  });
  if (refundEvent && euUk) out.push({
    says: "Extraordinary circumstances, so no compensation.",
    reply: `Under ${law} the airline must prove both the extraordinary circumstance and that it took all reasonable measures. Please state the specific event, when it happened, how it affected this flight and what you did to avoid it. Care, and a refund or rerouting, are still owed.`,
    theyAreRight: "Severe weather, air traffic control restrictions and security risks can defeat the cash compensation. A routine technical fault or ordinary crew shortage usually does not.",
  });
  if (refundEvent) out.push({
    says: "You accepted a voucher, so the case is closed.",
    reply: euUk
      ? `Under ${law} a refund paid as a voucher needs my signed agreement. Please send me the signed agreement. If there is none, please pay the refund in money.`
      : "Please show me where I was told, before I accepted, that I could have a refund to my original payment instead, and the exact terms I agreed to. If I was not told, please cancel the voucher and refund me.",
    theyAreRight: "If you knowingly accepted the voucher after being told you could have cash, they are usually right about the refund. Separate claims, such as expenses or a bag fee, can still be open.",
  });
  if (refundEvent) out.push({
    says: "We already rebooked you.",
    reply: "Being rebooked is not the same as accepting it. I did not agree to the new itinerary and will not fly it. Please refund the unused ticket, taxes and fees.",
    theyAreRight: "If you flew the new flight, or confirmed that you accepted it, the refund for that ticket is gone. Other claims may remain.",
  });
  if (refundEvent && us) out.push({
    says: "Your ticket is nonrefundable.",
    reply: "Nonrefundable fare terms do not apply when the airline cancels or significantly changes the flight and I decline the alternative. Please refund under 14 CFR Part 260.",
    theyAreRight: "If you chose not to fly a flight that ran as booked, the fare rules apply.",
  });
  if (s.event === "bumped") out.push({
    says: "Here is a voucher for the inconvenience.",
    reply: "I did not volunteer. Please give me the written statement of my denied boarding rights and pay the compensation in cash or by check.",
    theyAreRight: "If you volunteered for an offer, its terms apply. Some cases carry no compensation, such as a late check-in or, on some flights, a smaller plane used for safety or operational reasons.",
  });
  if (s.event === "bag") out.push(
    {
      says: "We do not reimburse what you bought while waiting.",
      reply: "Please reimburse my reasonable expenses caused by the delayed bag. Receipts are attached. If you refuse any item, state why it was not reasonable.",
      theyAreRight: "Expenses must be reasonable and provable, and liability limits apply. Luxury replacements can be refused.",
    },
    {
      says: "The bag arrived, so there is no fee refund.",
      reply: "My bag arrived after the deadline for my route. I filed a Mishandled Baggage Report. Please refund the checked bag fee.",
      theyAreRight: "If the bag was less than 12 hours late (domestic) or 15 to 30 hours (international), or no report was filed, the fee refund is not owed.",
    },
  );
  if (s.event === "downgrade") out.push({
    says: "Here are some miles for the seat.",
    reply: euUk
      ? `I do not accept miles. Please refund the ${law} percentage of the fare for the downgraded flight within 7 days.`
      : "I do not accept miles. Please refund the fare difference, or the fee for the service I did not get, to my original payment.",
    theyAreRight: "If both seats are the same class of service you paid for, a different seat alone may not be a downgrade.",
  });
  out.push({
    says: "Take it up with whoever sold you the ticket.",
    reply: "You operated the flight. If the travel agency charged my card and owes the fare refund, please confirm that in writing and give me the date you told them about the cancellation or change. Anything you charged me directly, please refund yourselves.",
    theyAreRight: "If an agency is the merchant of record (its name is on your card statement), the airfare refund comes from the agency.",
  });
  return out;
}

export function buildPack(s: Situation): Pack {
  return { letter: letter(s), prompt: agentPrompt(s), steps: escalation(s), replies: replies(s), cardNote: " and dispute the charge with my card issuer" };
}
