import { LICENSE, json, preflight, search, withUrl } from "@/lib/api";

export const OPTIONS = preflight;
export function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const found = search(p.get("q") ?? "", p.get("jurisdiction") ?? "");
  return json({ license: LICENSE, count: found.length, rules: found.map(withUrl) });
}
