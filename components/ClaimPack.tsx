"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Situation, check, defaultSituation, events } from "@/lib/checker";
import { Details, agentPrompt, demandLetter, emptyDetails, escalation } from "@/lib/claim";
import { KEYS, download, load, save } from "@/lib/storage";

const fields: [keyof Details, string][] = [["name", "Your name"], ["airline", "Airline"], ["flight", "Flight number"], ["date", "Flight date"],
  ["route", "From - to"], ["pnr", "Booking code (PNR)"], ["amount", "Amount paid"], ["payment", "Paid with (credit card, miles...)"]];

export default function ClaimPack({ locked }: { locked: boolean }) {
  const [state, setState] = useState<"checking" | "open" | "locked">(locked ? "checking" : "open");
  const [s, setS] = useState<Situation>(defaultSituation);
  const [d, setD] = useState<Details>(emptyDetails);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    setS(load(KEYS.situation, defaultSituation));
    setD(load(KEYS.details, emptyDetails));
    if (!locked) return;
    const id = new URLSearchParams(location.search).get("session_id") || load<string>(KEYS.session, "");
    if (!id) return setState("locked");
    fetch(`/api/verify?session_id=${encodeURIComponent(id)}`).then((r) => {
      if (r.ok) save(KEYS.session, id);
      setState(r.ok ? "open" : "locked");
    }).catch(() => setState("locked"));
  }, [locked]);

  if (state === "checking") return <p>Checking your payment...</p>;
  if (state === "locked")
    return (<div><h1>Claim pack locked</h1><p className="mt-3">We could not confirm a payment. If you paid, open the link Stripe sent you back to, or contact support with your receipt.</p><Link className="cta mt-4" href="/checkout">Go to checkout</Link></div>);

  const letter = demandLetter(s, d);
  const steps = escalation(s);
  const prompt = agentPrompt(s, d);
  const all = `# Claim pack\n\n## Demand letter\n\n${letter}\n## Escalation checklist\n\n${steps.map((x) => `- [ ] ${x}`).join("\n")}\n\n## AI agent prompt\n\n${prompt}\n`;
  const copy = (key: string, body: string) => (
    <button className="chip text-sm print:hidden" onClick={() => navigator.clipboard.writeText(body).then(() => setCopied(key))}>{copied === key ? "Copied" : "Copy"}</button>
  );
  const { warnings, results } = check(s);
  return (
    <div>
      {!locked && <p className="card mb-4 print:hidden">Preview mode: payments are not switched on.</p>}
      <h1>Your claim pack</h1>
      <p className="mt-2 text-slate2">For: {events.find(([k]) => k === s.event)![1]}. Wrong? <Link className="u" href="/check">Redo the check</Link>. Everything stays in your browser.</p>
      {warnings.map((w) => <p key={w} className="card mt-3 font-semibold">{w}</p>)}
      {results.map((r) => <p key={r.rule.slug} className="mt-2 text-sm"><b>Check this applies:</b> {r.note}</p>)}
      <div className="grid gap-3 sm:grid-cols-2 mt-4 print:hidden">
        {fields.map(([k, l]) => (
          <label key={k} className="text-sm">{l}
            <input className="field" value={d[k]} onChange={(e) => { const n = { ...d, [k]: e.target.value }; setD(n); save(KEYS.details, n); }} />
          </label>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <button className="cta" onClick={() => download("claim-pack.md", all)}>Download the pack</button>
        <button className="chip" onClick={() => window.print()}>Print / save PDF</button>
      </div>
      <h2>1. Demand letter</h2>{copy("l", letter)}<pre className="box mt-2">{letter}</pre>
      <h2>2. Send and escalate</h2><ol className="list-decimal pl-5 space-y-2">{steps.map((x) => <li key={x} className="break-words">{x}</li>)}</ol>
      <h2>3. AI agent timeline prompt</h2>{copy("p", prompt)}<pre className="box mt-2">{prompt}</pre>
    </div>
  );
}
