import { rules } from "@/lib/rules";
export const metadata = { title: "Rule and regulation sources" };
export default function Page() {
  const urls = [...new Set(rules.map((r) => r.sourceUrl))];
  return (<><h1>Sources</h1><ul className="mt-5 space-y-3">{urls.map((u) => (
    <li key={u}><a className="u break-all" href={u}>{u}</a><p className="text-sm text-slate2">{[...new Set(rules.filter((r) => r.sourceUrl === u).map((r) => r.sourceCitation))].join(" · ")}</p></li>
  ))}</ul></>);
}
