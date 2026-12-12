import { answer, json, parseSituation, preflight } from "@/lib/api";

export const OPTIONS = preflight;
export function GET(req: Request) {
  const s = parseSituation(Object.fromEntries(new URL(req.url).searchParams));
  return typeof s === "string" ? json({ error: s }, 400) : json(answer(s));
}
