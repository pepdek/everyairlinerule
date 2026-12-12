import Link from "next/link";

export const metadata = { title: "License the airline data", description: "Commercial license and API access for airline-by-airline passenger rules." };

const plans: [string, string, string][] = [["Starter", "$42.49", "10,000"], ["Growth", "$127.49", "50,000"], ["Scale", "$424.99", "250,000"]];

export default function Page() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <div className="max-w-2xl">
      <h1>License the airline data</h1>
      <p className="mt-3">For apps, travel companies and AI products that need each airline&rsquo;s own rules, with the source and checked date.</p>
      <p className="panel mt-4"><b>Not on sale yet.</b> The airline-by-airline data is still being researched and checked. These are the launch prices.</p>
      <table className="w-full mt-6 text-left">
        <thead><tr><th className="py-2">Plan</th><th>Per month</th><th>API requests a month</th></tr></thead>
        <tbody>{plans.map(([n, p, r]) => <tr key={n} className="border-t border-line"><td className="py-2">{n}</td><td className="figure">{p}</td><td className="figure">{r}</td></tr>)}</tbody>
      </table>
      <h2>Terms in short</h2>
      <ul className="b space-y-1">
        <li>Use it inside your own product or company</li>
        <li>Show &ldquo;Source: EveryAirlineRule.com&rdquo; with a link where the data appears</li>
        <li>Do not resell, republish or hand over the data set itself</li>
        <li>Information, not legal advice. No promise that any claim succeeds</li>
      </ul>
      <h2>Free today</h2>
      <p>The general U.S., EU and UK rules stay free under CC BY 4.0. See <Link className="u" href="/agent">the MCP server, API and files</Link>.</p>
      <p className="mt-6">{email ? <a className="cta" href={`mailto:${email}?subject=Data%20license`} data-event="license_contact">Ask about a license</a> : "A licensing contact address is coming soon."}</p>
    </div>
  );
}
