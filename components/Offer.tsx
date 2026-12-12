import Link from "next/link";

export function Offer() {
  return (
    <section className="mt-12" aria-labelledby="offer">
      <h2 id="offer">Skip the 2-hour hold music. Send the exact demand.</h2>
      <div className="card max-w-xl">
        <p className="font-bold text-lg">Cash Claim &amp; DOT Escalation Pack</p>
        <p className="mt-1"><span className="text-4xl font-extrabold">$19</span> once <span className="text-slate2 text-sm">· No subscription. Instant access.</span></p>
        <ol className="mt-4 space-y-2 text-sm">
          <li>1. Pre-filled Cash Refund / EU261 Demand Letter citing the exact CFR or EU regulation for your flight</li>
          <li>2. Where to send it: written-claim routine, regulator links and card-dispute route</li>
          <li>3. Step-by-step DOT / national regulator filing checklist</li>
          <li>4. Copy-paste AI Agent prompt to organize your PNR, receipts, and timestamps into a 1-page timeline</li>
        </ol>
        <Link href="/checkout" className="cta mt-4">Get My Cash Claim Packet — $19 once</Link>
        <p className="text-xs text-slate2 mt-2">Instant download + browser access. Educational self-help tools, not legal representation.</p>
      </div>
    </section>
  );
}
