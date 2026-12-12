import Link from "next/link";
export const metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default function Page() {
  const link = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;
  const ready = Boolean(link && process.env.STRIPE_SECRET_KEY);
  return (
    <div className="max-w-xl">
      <h1>Cash Claim &amp; DOT Escalation Pack</h1>
      <p className="mt-3 text-4xl font-extrabold">$19 <span className="text-base font-normal">once. No subscription.</span></p>
      <ul className="b mt-4">
        <li>Pre-filled demand letter for your disruption</li>
        <li>Where and how to send it, plus the card-dispute route</li>
        <li>Regulator filing checklist</li>
        <li>AI agent timeline prompt</li>
      </ul>
      <div className="mt-6">
        {ready ? <a className="cta" href={link}>Pay $19 securely with Stripe</a>
          : link ? <p className="card">Checkout is not fully configured yet, so no payment can be taken.</p>
          : <><p className="card mb-3">Preview mode: payments are not switched on. No charge.</p><Link className="cta" href="/claim-pack">Preview the packet</Link></>}
      </div>
      <p className="text-xs text-slate2 mt-3">Educational self-help tools, not legal representation. Check your result on <Link className="u" href="/check">Check my flight</Link> before buying.</p>
    </div>
  );
}
