import { Situation, check } from "./checker";

export interface Details { name: string; airline: string; flight: string; date: string; pnr: string; route: string; amount: string; payment: string; others: string }
export const emptyDetails: Details = { name: "", airline: "", flight: "", date: "", pnr: "", route: "", amount: "", payment: "", others: "" };
const f = (v: string, label: string) => v.trim() || `[${label}]`;

/** What the server sends after payment. Traveller details never leave the browser. */
export interface Pack { letter: string; prompt: string; steps: string[]; cardNote: string; replies: { says: string; reply: string; theyAreRight: string }[] }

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

export function fill(template: string, d: Details, cardNote: string): string {
  const people = party(d);
  const group = people.length > 1;
  const values: Record<string, string> = {
    airline: f(d.airline, "airline"), name: f(d.name, "your name"), pnr: f(d.pnr, "PNR"), flight: f(d.flight, "flight number"),
    route: f(d.route, "from - to"), date: f(d.date, "date"), amount: f(d.amount, "amount"), payment: f(d.payment, "payment method"),
    forAll: group ? " for all passengers" : "",
    groupBlock: group ? `\nThis claim covers all ${people.length} passengers on this booking. Please apply it to each of us:\n${people.map((x) => `- ${x}`).join("\n")}\n` : "",
    signatures: group
      ? `${people.map((x) => `${x}\nSignature: ____________________`).join("\n\n")}\n\n(A parent or guardian signs for each child.)`
      : f(d.name, "your name"),
    cardNote: d.payment.toLowerCase().includes("card") ? cardNote : "",
  };
  return template.replace(/\{\{(\w+)\}\}/g, (m, k: string) => values[k] ?? m);
}
