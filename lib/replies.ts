import type { Situation } from "./checker";

export interface Reply { says: string; reply: string; theyAreRight: string }

/** Answers to the usual refusals, matched to the traveller's situation. */
export function replies(s: Situation): Reply[] {
  const euUk = s.region === "eu-uk";
  const us = !euUk || s.usLeg;
  const law = s.leg.startsWith("uk") ? "UK261" : "EU261";
  const refundEvent = s.event === "canceled" || s.event === "delayed";
  const out: Reply[] = [];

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
