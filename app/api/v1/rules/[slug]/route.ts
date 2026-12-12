import { LICENSE, json, preflight, withUrl } from "@/lib/api";
import { getRule } from "@/lib/rules";

export const OPTIONS = preflight;
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const rule = getRule((await params).slug);
  return rule ? json({ license: LICENSE, rule: withUrl(rule) }) : json({ error: "No rule with that slug" }, 404);
}
