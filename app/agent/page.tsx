import Link from "next/link";
import { CopyPrompt } from "@/components/CopyPrompt";
import { SITE, rules } from "@/lib/rules";

export const metadata = { title: "For your agent", description: "Hand every airline passenger rule to Claude, ChatGPT or your own code: MCP server, API, Markdown and JSON." };

const prompt = `Read ${SITE}/llms.txt and then ${SITE}/rules.md.
I had a flight disruption. Ask me what happened, the route, the airline that operated the flight, how I paid, and what I have accepted so far.
Match my case to the rules. Say plainly if I am not covered. Cite the source and its "Last verified" date.
Then draft a short written claim and a dated timeline. Do not send anything or accept any offer without my approval.`;

const files: [string, string][] = [
  ["/rules.md", "Every rule in one Markdown file"], ["/rules.json", "The data, with sources and verified dates"],
  ["/llms.txt", "Site map for assistants"], ["/sitemap.xml", "Every page"],
];

export default function Page() {
  return (
    <div className="max-w-2xl">
      <h1>Hand it to your agent</h1>
      <p className="mt-3">Give all {rules.length} rules to Claude, ChatGPT, another assistant or your own code. No key needed.</p>

      <h2>Copy the prompt</h2>
      <pre className="box">{prompt}</pre>
      <CopyPrompt text={prompt} />

      <h2>Connect the MCP server</h2>
      <p>Your assistant can check a flight and look up rules directly. Server address:</p>
      <pre className="box mt-2">{`${SITE}/mcp`}</pre>
      <p className="mt-3"><b>Claude:</b> Settings, then Connectors, then add a custom connector with that address.</p>
      <p className="mt-3"><b>Claude Code:</b></p>
      <pre className="box mt-2">{`claude mcp add --transport http everyairlinerule ${SITE}/mcp`}</pre>
      <p className="mt-3">Tools: <code>check_flight</code>, <code>search_rules</code>, <code>get_rule</code>, <code>list_deadlines</code>.</p>

      <h2>Call the API</h2>
      <pre className="box">{`GET ${SITE}/api/v1/check?event=canceled&region=us-domestic
GET ${SITE}/api/v1/rules?q=bag
GET ${SITE}/api/v1/rules/canceled-flight-cash-refund`}</pre>

      <h2>Or point it at the files</h2>
      <ul className="b">{files.map(([href, label]) => <li key={href}><a className="u" href={href}>{href}</a>: {label}</li>)}
        <li>Add <code>.md</code> to any rule, special case or topic address</li></ul>

      <h2>License</h2>
      <p>The general rules are free under CC BY 4.0 with a link back. Airline-by-airline data is <Link className="u" href="/license">licensed separately</Link>.</p>
    </div>
  );
}
