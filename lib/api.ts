import { check, events, Situation } from "./checker";
import { AirlineRule, SITE, hrefFor, rules } from "./rules";
import { DISCLAIMER } from "./markdown";

export const LICENSE = "CC BY 4.0, link back to " + SITE;
export const withUrl = (r: AirlineRule) => ({ ...r, url: SITE + hrefFor(r) });

export function search(q = "", jurisdiction = "") {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return rules.filter((r) => {
    const hay = `${r.title} ${r.plainEnglishSummary} ${r.topicName} ${r.sourceCitation}`.toLowerCase();
    return (!jurisdiction || r.jurisdiction.toLowerCase() === jurisdiction.toLowerCase()) && words.every((w) => hay.includes(w));
  });
}

export const EVENTS = events.map(([k]) => k);
export const REGIONS = ["us-domestic", "us-intl", "eu-uk"] as const;
export const LEGS = ["eu-from", "eu-to", "uk-from", "uk-to"] as const;

const bool = (v: unknown, fallback: boolean) => (v === undefined || v === null || v === "" ? fallback : v === true || v === "true");

/** Validates agent input. Returns a message when something is wrong. */
export function parseSituation(input: Record<string, unknown>): Situation | string {
  const event = EVENTS.find((e) => e === input.event);
  if (!event) return `event must be one of: ${EVENTS.join(", ")}`;
  const region = REGIONS.find((e) => e === input.region);
  if (!region) return `region must be one of: ${REGIONS.join(", ")}`;
  const leg = LEGS.find((e) => e === input.leg);
  if (region === "eu-uk" && !leg) return `leg is required for eu-uk: ${LEGS.join(", ")}`;
  return {
    event, region, leg: leg ?? "eu-from",
    localCarrier: bool(input.localCarrier, true), usLeg: bool(input.usLeg, false), notAccepted: bool(input.notAccepted, true),
  };
}

export function answer(s: Situation) {
  const { results, warnings } = check(s);
  return {
    disclaimer: DISCLAIMER,
    warnings,
    results: results.map((r) => ({
      title: r.rule.title, url: SITE + hrefFor(r.rule), keyNumber: r.rule.headlineNumber, clock: r.clock, note: r.note,
      doNot: r.dont, citation: r.rule.sourceCitation, sourceUrl: r.rule.sourceUrl, lastVerified: r.rule.lastVerified,
    })),
  };
}

export const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, authorization, mcp-protocol-version, mcp-session-id",
};
export const json = (body: unknown, status = 200) => Response.json(body, { status, headers: CORS });
export const preflight = () => new Response(null, { status: 204, headers: CORS });
