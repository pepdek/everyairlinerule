import { EuLeg, EventKind, Region, Situation, events } from "@/lib/checker";
import { buildPack } from "@/lib/server/pack";
import { isPaid, paymentsOn } from "@/lib/server/payment";

// Returns the claim pack wording only after payment. Takes the flight situation, never personal details.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const pick = <T extends string>(k: string, all: readonly T[]) => all.find((x) => x === q.get(k));
  const event = pick<EventKind>("event", events.map(([k]) => k));
  const region = pick<Region>("region", ["us-domestic", "us-intl", "eu-uk"]);
  const leg = pick<EuLeg>("leg", ["eu-from", "eu-to", "uk-from", "uk-to"]);
  if (!event || !region || !leg) return Response.json({ error: "bad request" }, { status: 400 });
  if (paymentsOn() && !(await isPaid(q.get("session_id") ?? ""))) return Response.json({ error: "payment required" }, { status: 402 });
  const s: Situation = { event, region, leg, localCarrier: q.get("localCarrier") === "true", usLeg: q.get("usLeg") === "true", notAccepted: q.get("notAccepted") === "true" };
  return Response.json(buildPack(s), { headers: { "cache-control": "no-store" } });
}
