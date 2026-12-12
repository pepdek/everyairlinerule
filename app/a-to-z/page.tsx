import Link from "next/link";
import { hrefFor, rules } from "@/lib/rules";
export const metadata = { title: "A to Z index" };
export default function Page() {
  // Index by rule title, trigger (headline number) and statute.
  const entries = rules.flatMap((r) => [
    { term: r.title, r }, { term: r.headlineNumber, r }, ...r.sourceCitation.split("; ").map((term) => ({ term, r })),
  ]);
  const letter = (t: string) => (/^[a-z]/i.test(t) ? t[0].toUpperCase() : "#");
  const groups = Object.entries(Object.groupBy(entries, (e) => letter(e.term))).sort(([a], [b]) => a.localeCompare(b));
  return (<><h1>A to Z</h1><p className="mt-2 text-slate2">By rule, trigger or statute.</p>{groups.map(([l, es]) => (
    <section key={l}><h2>{l}</h2><ul className="space-y-1">{es!.sort((a, b) => a.term.localeCompare(b.term)).map((e, i) => (
      <li key={i}><Link className="u" href={hrefFor(e.r)}>{e.term}</Link>{e.term !== e.r.title && <span className="text-sm text-slate2"> · {e.r.title}</span>}</li>
    ))}</ul></section>
  ))}</>);
}
