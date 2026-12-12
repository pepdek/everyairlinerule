"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Situation, check, defaultSituation, events } from "@/lib/checker";
import { Details, agentPrompt, demandLetter, emptyDetails, escalation, groupTotal, party } from "@/lib/claim";
import { replies } from "@/lib/replies";
import { KEYS, download, load, save } from "@/lib/storage";
import { GUARANTEE } from "@/lib/guarantee";

const fields: [keyof Details, string][] = [["name", "Your name"], ["airline", "Airline"], ["flight", "Flight number"], ["date", "Flight date"],
  ["route", "From - to"], ["pnr", "Booking code (PNR)"], ["amount", "Amount paid"], ["payment", "Paid with (credit card, miles...)"]];

export default function ClaimPack({ locked }: { locked: boolean }) {
  const [state, setState] = useState<"checking" | "open" | "locked">(locked ? "checking" : "open");
  const [s, setS] = useState<Situation>(defaultSituation);
  const [d, setD] = useState<Details>(emptyDetails);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    setS(load(KEYS.situation, defaultSituation));
    setD({ ...emptyDetails, ...load<Partial<Details>>(KEYS.details, {}) });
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
  const answers = replies(s);
  const total = groupTotal(s, party(d).length);
  const all = `# Claim pack\n\n## Demand letter\n\n${letter}\n## Escalation checklist\n\n${steps.map((x) => `- [ ] ${x}`).join("\n")}\n\n## If the airline says no\n\n${answers.map((a) => `### "${a.says}"\n\nSend: ${a.reply}\n\nWhen they are right: ${a.theyAreRight}`).join("\n\n")}\n\n## AI agent prompt\n\n${prompt}\n`;
  const copy = (key: string, body: string) => (
    <button className="btn print:hidden" onClick={() => navigator.clipboard.writeText(body).then(() => setCopied(key))}>{copied === key ? "Copied" : "Copy"}</button>
  );
  const { warnings, results } = check(s);
  return (
    <div>
      {!locked && <p className="panel mb-4 print:hidden">Preview mode: payments are not switched on.</p>}
      <h1>Your claim pack</h1>
      <p className="mt-2 text-muted">For: {events.find(([k]) => k === s.event)![1]}. Wrong? <Link className="u" href="/check">Redo the check</Link>. Everything stays in your browser.</p>
      {locked && <p className="mt-2 text-sm text-muted">{GUARANTEE}</p>}
      {warnings.map((w) => <p key={w} className="alert mt-3">{w}</p>)}
      {results.map((r) => <p key={r.rule.slug} className="mt-2 text-sm"><b>Check this applies:</b> {r.note}</p>)}
      <div className="grid gap-3 sm:grid-cols-2 mt-4 print:hidden">
        {fields.map(([k, l]) => (
          <label key={k} className="text-sm">{l}
            <input className="field" value={d[k]} onChange={(e) => { const n = { ...d, [k]: e.target.value }; setD(n); save(KEYS.details, n); }} />
          </label>
        ))}
      </div>
      <label className="block mt-3 text-sm print:hidden">Others on the same booking (one name per line)
        <textarea className="field" rows={3} value={d.others} onChange={(e) => { const n = { ...d, others: e.target.value }; setD(n); save(KEYS.details, n); }} />
      </label>
      {total && <p className="panel mt-3"><b>Whole booking:</b> {total}, if the conditions apply.</p>}
      <div className="mt-6 flex flex-wrap gap-3 print:hidden">
        <button className="cta" onClick={() => download("claim-pack.md", all)}>Download the pack</button>
        <button className="btn" onClick={() => window.print()}>Print / save PDF</button>
      </div>
      <h2>Demand letter</h2>{copy("l", letter)}<pre className="box mt-2">{letter}</pre>
      <h2>Send and escalate</h2><ol className="list-decimal pl-6 space-y-2">{steps.map((x) => <li key={x} className="break-words">{x}</li>)}</ol>
      <h2>If the airline says no</h2>
      {answers.map((a) => (
        <section key={a.says} className="panel mb-3">
          <h3>&ldquo;{a.says}&rdquo;</h3>
          <p className="mt-2">{a.reply}</p>
          <p className="mt-2 text-sm text-muted"><b>When they are right:</b> {a.theyAreRight}</p>
          <div className="mt-3">{copy(a.says, a.reply)}</div>
        </section>
      ))}
      <h2>AI agent timeline prompt</h2>{copy("p", prompt)}<pre className="box mt-2">{prompt}</pre>
    </div>
  );
}
