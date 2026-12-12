import Link from "next/link";
import { hrefFor, sorted } from "@/lib/rules";
export const metadata = { title: "All rules, A to Z" };
export default function Page() {
  return (<><h1>All rules</h1><ul className="mt-5 space-y-2">{sorted().map((r) => (
    <li key={r.slug}><Link className="u font-semibold" href={hrefFor(r)}>{r.title}</Link> <span className="text-sm text-slate2">· {r.headlineNumber} · {r.jurisdiction}</span></li>
  ))}</ul></>);
}
