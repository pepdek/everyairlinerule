import { CORS, EVENTS, LEGS, LICENSE, REGIONS, answer, json, parseSituation, preflight, search, withUrl } from "@/lib/api";
import { DISCLAIMER, ruleMarkdown } from "@/lib/markdown";
import { clocks, byClock, getRule, SITE, hrefFor } from "@/lib/rules";

// Stateless MCP over Streamable HTTP: one JSON-RPC message per POST, plain JSON replies.
const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
type Args = Record<string, unknown>;

const tools = [
  { name: "check_flight", description: "Match a flight disruption to the refund, compensation or baggage rule that applies, with deadline and citation.",
    inputSchema: { type: "object", required: ["event", "region"], properties: {
      event: { type: "string", enum: EVENTS, description: "bag = late or lost checked bag; downgrade also covers unused seat or bag fees" },
      region: { type: "string", enum: REGIONS },
      leg: { type: "string", enum: LEGS, description: "Required when region is eu-uk" },
      localCarrier: { type: "boolean", description: "For flights into the EU or UK: operated by an EU (or UK) airline" },
      usLeg: { type: "boolean", description: "The trip also starts or ends in the US" },
      notAccepted: { type: "boolean", description: "False if a voucher or rebooking was already accepted" },
    } } },
  { name: "search_rules", description: "Search air passenger rules by keyword. Returns slugs, key numbers and links.",
    inputSchema: { type: "object", properties: { query: { type: "string" }, jurisdiction: { type: "string" } } } },
  { name: "get_rule", description: "Full text of one rule in Markdown, by slug.",
    inputSchema: { type: "object", required: ["slug"], properties: { slug: { type: "string" } } } },
  { name: "list_deadlines", description: "Every claim deadline and clock, with the rules under each.",
    inputSchema: { type: "object", properties: {} } },
].map((t) => ({ ...t, annotations: { readOnlyHint: true } }));

function call(name: unknown, args: Args): { text: string; isError?: boolean } | null {
  switch (name) {
    case "check_flight": {
      const s = parseSituation(args);
      return typeof s === "string" ? { text: s, isError: true } : { text: JSON.stringify(answer(s), null, 2) };
    }
    case "search_rules": {
      const found = search(String(args.query ?? ""), String(args.jurisdiction ?? "")).map(withUrl);
      return { text: JSON.stringify({ license: LICENSE, rules: found.map(({ slug, title, headlineNumber, jurisdiction, url, lastVerified }) => ({ slug, title, headlineNumber, jurisdiction, url, lastVerified })) }) };
    }
    case "get_rule": {
      const rule = getRule(String(args.slug));
      return rule ? { text: `${ruleMarkdown(rule)}\n${DISCLAIMER}` } : { text: "No rule with that slug. Use search_rules.", isError: true };
    }
    case "list_deadlines":
      return { text: JSON.stringify(clocks.map(([slug, label]) => ({ label, url: `${SITE}/when/${slug}`, rules: byClock(slug).map((r) => ({ title: r.title, keyNumber: r.headlineNumber, url: SITE + hrefFor(r) })) }))) };
    default:
      return null;
  }
}

export const OPTIONS = preflight;
export const GET = () => new Response("MCP endpoint. Send JSON-RPC by POST.", { status: 405, headers: { ...CORS, allow: "POST, OPTIONS" } });

export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > 20_000) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } }, 413);
  let msg: { jsonrpc?: string; id?: unknown; method?: string; params?: Args };
  try { msg = JSON.parse(body); } catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400); }
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string")
    return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid request" } }, 400);
  if (msg.id === undefined) return new Response(null, { status: 202, headers: CORS });

  const reply = (result: unknown) => json({ jsonrpc: "2.0", id: msg.id, result });
  const fail = (code: number, message: string) => json({ jsonrpc: "2.0", id: msg.id, error: { code, message } });
  const params = msg.params ?? {};
  switch (msg.method) {
    case "initialize":
      return reply({
        protocolVersion: VERSIONS.includes(String(params.protocolVersion)) ? params.protocolVersion : VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "everyairlinerule", version: "1.0.0" },
        instructions: `Air passenger rights (U.S. DOT, EU261, UK261, Montreal Convention). Cite the source and last-verified date. ${DISCLAIMER}`,
      });
    case "ping": return reply({});
    case "tools/list": return reply({ tools });
    case "tools/call": {
      const out = call(params.name, (params.arguments ?? {}) as Args);
      return out ? reply({ content: [{ type: "text", text: out.text }], isError: Boolean(out.isError) }) : fail(-32602, "Unknown tool");
    }
    default: return fail(-32601, "Method not found");
  }
}
