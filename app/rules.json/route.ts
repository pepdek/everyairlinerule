import { rules } from "@/lib/rules";
export const dynamic = "force-static";
export const GET = () => Response.json(rules, { headers: { "access-control-allow-origin": "*" } });
