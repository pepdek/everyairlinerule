import Link from "next/link";
import { byClock, clocks } from "@/lib/rules";

const short: Record<string, string> = {
  "24-hour-window": "Just booked", "before-accepting-voucher": "At the gate", "at-baggage-office": "Baggage desk",
  "bag-fee-window": "12 to 30 hours", "refund-clock": "7 to 20 days", "carrier-claim-window": "Claim and escalate", "voucher-expiration": "Voucher years",
};

export function Deadlines() {
  return (
    <ul className="timeline">
      {clocks.map(([slug]) => (
        <li key={slug}>
          <Link href={`/when/${slug}`}>
            <span className="block text-sm font-semibold">{short[slug]}</span>
            <span className="display block text-3xl">{byClock(slug).length}</span>
            <span className="block text-sm text-muted">{byClock(slug).length === 1 ? "rule" : "rules"}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
