import Link from "next/link";
import { AirlineRule, hrefFor } from "@/lib/rules";

export function RuleList({ rules }: { rules: AirlineRule[] }) {
  return (
    <ul className="ledger">
      {rules.map((r) => (
        <li key={r.slug}>
          <p className="figure text-sm">{r.headlineNumber}</p>
          <div>
            <h3><Link href={hrefFor(r)} className="u">{r.title}</Link></h3>
            <p className="mt-1">{r.plainEnglishSummary}</p>
            <p className="mt-1 text-sm text-muted">{r.jurisdiction}. Topic: {r.topicName}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
