import Link from "next/link";
import { AirlineRule, hrefFor } from "@/lib/rules";

export function RuleList({ rules }: { rules: AirlineRule[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {rules.map((r) => (
        <li key={r.slug} className="card">
          <p className="text-xs text-slate2">{r.jurisdiction} · {r.topicName}</p>
          <Link href={hrefFor(r)} className="font-bold u">{r.title}</Link>
          <p className="text-sm font-semibold mt-1">{r.headlineNumber}</p>
          <p className="text-sm text-slate2 mt-1">{r.plainEnglishSummary}</p>
        </li>
      ))}
    </ul>
  );
}
