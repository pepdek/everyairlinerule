import Link from "next/link";
import { GUARANTEE } from "@/lib/guarantee";

export function Offer() {
  return (
    <section className="mt-14 panel max-w-2xl" aria-labelledby="offer">
      <h2 id="offer" style={{ marginTop: 0 }}>Skip the hold music. Send the demand in writing.</h2>
      <p>The Cash Claim and DOT Escalation Pack costs <span className="figure text-2xl">$19</span> once, with no subscription. You get:</p>
      <ul className="b mt-3 space-y-2">
        <li>One demand letter for everyone on your booking, citing the regulation for your flight</li>
        <li>Ready replies for when the airline says no, and when it is right to</li>
        <li>Where to send it, the regulator links and the card dispute route</li>
        <li>A filing checklist for DOT or your national regulator</li>
        <li>A prompt that has your AI assistant turn your booking code, receipts and times into a 1-page timeline</li>
      </ul>
      <Link href="/checkout" className="cta mt-5" data-event="offer_click" data-label="pack">Get the $19 claim pack</Link>
      <p className="mt-3 font-semibold">{GUARANTEE}</p>
      <p className="text-sm text-muted mt-3">Instant download and browser access. Educational self-help tools, not legal representation.</p>
    </section>
  );
}
