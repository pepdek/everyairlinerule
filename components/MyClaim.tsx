"use client";
import { useEffect, useState } from "react";
import { KEYS, download, load, save } from "@/lib/storage";

const CHECKS = ["Screenshot the cancellation, delay or downgrade notice", "Save boarding pass and booking confirmation", "Ask for the reason in writing",
  "Do NOT accept a voucher until you have checked your rights", "File a bag report before leaving the airport (if a bag issue)",
  "Keep receipts", "Send written claim", "Note the card dispute deadline (60 days from statement)", "Escalate to regulator if unresolved"];
type Entry = { when: string; what: string };
type Claim = { flight: string; checked: string[]; timeline: Entry[]; notes: string };
const empty: Claim = { flight: "", checked: [], timeline: [], notes: "" };

export default function MyClaim() {
  const [c, setC] = useState<Claim>(empty);
  const [e, setE] = useState<Entry>({ when: "", what: "" });
  useEffect(() => { setC(load(KEYS.claim, empty)); }, []);
  const up = (p: Partial<Claim>) => { const n = { ...c, ...p }; setC(n); save(KEYS.claim, n); };
  const md = () => `# Claim brief\n\nFlight / booking: ${c.flight || "-"}\n\n## Checklist\n${CHECKS.map((x) => `- [${c.checked.includes(x) ? "x" : " "}] ${x}`).join("\n")}\n\n## Timeline\n${c.timeline.map((t) => `- ${t.when.replace("T", " ")}: ${t.what}`).join("\n") || "- (none)"}\n\n## Notes\n${c.notes || "-"}\n`;
  return (
    <div>
      <h1>My claim</h1>
      <p className="mt-2 text-muted">Saved only in this browser. Export a copy so you do not lose it.</p>
      <label className="block mt-4 text-sm">Flight / booking code<input className="field" value={c.flight} onChange={(x) => up({ flight: x.target.value })} /></label>
      <h2>Checklist</h2>
      <ul className="space-y-2">{CHECKS.map((x) => (
        <li key={x}><label className="flex gap-2"><input type="checkbox" checked={c.checked.includes(x)}
          onChange={(v) => up({ checked: v.target.checked ? [...c.checked, x] : c.checked.filter((y) => y !== x) })} />{x}</label></li>
      ))}</ul>
      <h2>Timeline</h2>
      <form className="flex flex-wrap gap-2" onSubmit={(v) => { v.preventDefault(); if (!e.what.trim()) return; up({ timeline: [...c.timeline, e].sort((a, b) => a.when.localeCompare(b.when)) }); setE({ when: "", what: "" }); }}>
        <input type="datetime-local" aria-label="Date and time" className="field !w-auto" value={e.when} onChange={(v) => setE({ ...e, when: v.target.value })} />
        <input aria-label="What happened" placeholder="What happened" className="field flex-1 min-w-52" value={e.what} onChange={(v) => setE({ ...e, what: v.target.value })} />
        <button className="btn">Add</button>
      </form>
      <ul className="mt-3 space-y-1">{c.timeline.map((t, i) => (
        <li key={i} className="flex gap-3 text-sm"><span className="text-muted">{t.when.replace("T", " ") || "no time"}</span><span className="flex-1">{t.what}</span>
          <button className="u" onClick={() => up({ timeline: c.timeline.filter((_, j) => j !== i) })}>Remove</button></li>
      ))}</ul>
      <h2>Notes</h2><textarea aria-label="Notes" className="field" rows={4} value={c.notes} onChange={(v) => up({ notes: v.target.value })} />
      <div className="mt-4 flex gap-3">
        <button className="cta" onClick={() => download("claim-brief.md", md())} data-event="claim_export">Export Markdown</button>
        <button className="btn" onClick={() => { if (confirm("Clear this claim?")) up(empty); }}>Clear</button>
      </div>
    </div>
  );
}
