import Link from "next/link";
import { AirlineRule, hrefFor } from "@/lib/rules";

export function RuleList({ rules }: { rules: AirlineRule[] }) {
  return (
    <div className="ledger">
      <p className="ledger-head" aria-hidden="true"><span>Rule</span><span>The number that matters</span></p>
      <ul>
        {rules.map((r) => (
          <li key={r.slug}>
            <div>
              <h3><Link href={hrefFor(r)} className="hover:underline">{r.title}</Link></h3>
              <p className="mt-1">{r.plainEnglishSummary}</p>
              <p className="mt-2 flex flex-wrap gap-x-6 text-sm text-muted"><span>{r.jurisdiction}</span><span>{r.topicName}</span><span>{r.sourceCitation.split("; ")[0]}</span></p>
            </div>
            <p className="display text-lg leading-snug min-[720px]:text-right">{r.headlineNumber}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
