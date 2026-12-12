import { SITE } from "@/lib/rules";
export const metadata = { title: "For your agent" };
const prompt = `Read ${SITE}/llms.txt and then ${SITE}/rules.md.
I had a flight disruption. Ask me what happened, the route, the airline that operated the flight, how I paid, and what I have accepted so far.
Match my case to the rules. Say plainly if I am not covered. Cite the source and its "Last verified" date.
Then draft a short written claim and a dated timeline. Do not send anything or accept any offer without my approval.`;
export default function Page() {
  return (<div className="max-w-2xl"><h1>For your agent</h1><p className="mt-3 mb-3">Paste this into your AI assistant.</p><pre className="box">{prompt}</pre>
    <h2>Endpoints</h2><ul className="b"><li><a className="u" href="/llms.txt">/llms.txt</a></li><li><a className="u" href="/rules.md">/rules.md</a></li><li><a className="u" href="/rules.json">/rules.json</a></li><li>Add <code>.md</code> to any rule, special case or topic URL.</li></ul></div>);
}
