import { json, preflight } from "@/lib/api";
import { SITE } from "@/lib/rules";

export const OPTIONS = preflight;
export const dynamic = "force-dynamic";
/** Licensed data. Keys are the comma-separated API_KEYS secret. No rows until each airline is verified. */
export function GET(req: Request) {
  const keys = (process.env.API_KEYS ?? "").split(",").map((k) => k.trim()).filter(Boolean);
  const key = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!keys.includes(key)) return json({ error: "A license key is required", license: `${SITE}/license` }, 401);
  return json({ status: "Airline data is still being researched and verified", airlines: [] });
}
