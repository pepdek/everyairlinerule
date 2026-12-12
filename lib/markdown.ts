import { AirlineRule, SITE, byTopic, hrefFor, rules, sorted, topics, clocks } from "./rules";

export const DISCLAIMER = "Educational consumer-rights information, not legal advice.";
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

export function ruleMarkdown(r: AirlineRule, level = 1): string {
  const h = "#".repeat(level);
  return `${h} ${r.title}

- Key number: ${r.headlineNumber}
- Jurisdiction: ${r.jurisdiction}
- Topic: ${r.topicName}
- Source: ${r.sourceCitation} (${r.sourceUrl})
- Last verified: ${r.lastVerified}
- URL: ${SITE}${hrefFor(r)}

${r.plainEnglishSummary}

${h}# What you can claim
${list(r.whatYouCanClaim)}

${h}# What not to do
${list(r.whatNotToDo)}

${h}# Done by you
${list(r.doneByYou)}

${h}# Done by your agent
${r.doneByAgentPrompt}
${r.effectiveNote ? `\n${h}# Effective-date note\n${r.effectiveNote}\n` : ""}`;
}

export function topicMarkdown(slug: string): string | null {
  const t = topics.find(([s]) => s === slug);
  if (!t) return null;
  return `# ${t[1]}\n\n${DISCLAIMER}\n\n${byTopic(slug).map((r) => ruleMarkdown(r, 2)).join("\n")}`;
}

export const allMarkdown = () =>
  `# Every Airline Rule\n\nLicense: CC BY 4.0. ${DISCLAIMER}\n\n${sorted().map((r) => ruleMarkdown(r, 2)).join("\n")}`;

export const llmsTxt = () => `# EveryAirlineRule.com

> Air passenger rights: U.S. DOT, EU261, UK261, Montreal Convention. ${DISCLAIMER}

License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Attribute EveryAirlineRule.com.
Check each entry's "Last verified" date and source before relying on it.

## For agents
- ${SITE}/agent : prompt, MCP server and API instructions
- ${SITE}/mcp : MCP server (Streamable HTTP, no key)
- ${SITE}/api/v1/check : match a disruption to a rule (event, region, leg)
- ${SITE}/api/v1/rules : search rules (q, jurisdiction)
- ${SITE}/license : commercial license for airline-by-airline data (not yet on sale)

## Full data
- ${SITE}/rules.md : every rule in one Markdown file
- ${SITE}/rules.json : machine-readable dataset (${rules.length} entries)

## Topics
${topics.map(([s, n]) => `- [${n}](${SITE}/topics/${s}.md)`).join("\n")}

## Rules
${rules.filter((r) => !r.isSpecialCase).map((r) => `- [${r.title}](${SITE}${hrefFor(r)}.md): ${r.headlineNumber}`).join("\n")}

## Special cases
${rules.filter((r) => r.isSpecialCase).map((r) => `- [${r.title}](${SITE}${hrefFor(r)}.md): ${r.headlineNumber}`).join("\n")}

## Deadlines
${clocks.map(([s, n]) => `- [${n}](${SITE}/when/${s})`).join("\n")}
`;

export const text = (body: string, type = "text/markdown") =>
  new Response(body, { headers: { "content-type": `${type}; charset=utf-8`, "access-control-allow-origin": "*" } });
