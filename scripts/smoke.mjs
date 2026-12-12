// Usage: npm run build && npm start, then: npm test
const base = process.env.BASE || "http://localhost:3000";
const seen = new Set(); let bad = 0;
async function get(path, type) {
  const r = await fetch(base + path);
  const body = await r.text();
  if (r.status !== 200 || (type && !r.headers.get("content-type")?.startsWith(type))) { bad++; console.log("FAIL", path, r.status, r.headers.get("content-type")); }
  return body;
}
await get("/llms.txt", "text/plain"); await get("/rules.md", "text/markdown"); await get("/rules.json", "application/json");
await get("/rules/canceled-flight-cash-refund.md", "text/markdown");
await get("/sitemap.xml", "application/xml"); await get("/robots.txt", "text/plain");
await get("/api/v1/rules?q=bag", "application/json"); await get("/api/v1/check?event=canceled&region=us-domestic", "application/json");
const rpc = async (method, params) => (await (await fetch(base + "/mcp", { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) })).json()).result;
if ((await rpc("initialize", { protocolVersion: "2025-06-18" })).protocolVersion !== "2025-06-18") { bad++; console.log("FAIL mcp initialize"); }
if ((await rpc("tools/list")).tools.length !== 4) { bad++; console.log("FAIL mcp tools/list"); }
if ((await rpc("tools/call", { name: "check_flight", arguments: { event: "delayed", region: "eu-uk", leg: "uk-from" } })).isError) { bad++; console.log("FAIL mcp check_flight"); }
if ((await fetch(base + "/api/v1/airlines")).status !== 401) { bad++; console.log("FAIL airlines must need a key"); } await get("/special-cases/voucher-instead-of-cash.md", "text/markdown");
const queue = ["/", "/checkout", "/claim-pack"];
while (queue.length) {
  const p = queue.pop(); if (seen.has(p)) continue; seen.add(p);
  const html = await get(p);
  if (/\.(md|txt|json)$/.test(p)) continue;
  for (const [, h] of html.matchAll(/href="(\/[^"#?]*)"/g)) if (!h.startsWith("/_next") && h !== "/favicon.ico") queue.push(h);
  if (p === "/") console.log("footer links:", (html.split("<footer")[1].split("</footer>")[0].match(/<a /g) || []).length);
}
for (const p of [...seen].filter((p) => /^\/(rules|special-cases|topics)\/[^.]+$/.test(p))) await get(p + ".md", "text/markdown");
const missing = (await fetch(base + "/rules/nope.md")).status;
console.log(`pages crawled: ${seen.size}, failures: ${bad}, unknown .md status: ${missing}`);
process.exit(bad || missing !== 404 ? 1 : 0);
