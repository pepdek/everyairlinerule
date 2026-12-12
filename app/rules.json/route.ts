import { LICENSE, withUrl } from "@/lib/api";
import { rules, SITE } from "@/lib/rules";
export const dynamic = "force-static";
export const GET = () => Response.json({
  name: "Every Airline Rule", url: SITE, updated: rules.map((r) => r.lastVerified).sort().at(-1),
  license: LICENSE, note: "Information, not legal advice.", rules: rules.map(withUrl),
}, { headers: { "access-control-allow-origin": "*" } });
