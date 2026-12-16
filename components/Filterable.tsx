"use client";
import { useState } from "react";
import { AirlineRule, topics } from "@/lib/rules";
import { RuleList } from "./RuleList";

const who: [string, string[]][] = [
  ["Canceled", ["cancellations-changes", "rebooking-rerouting"]],
  ["Delayed", ["delays-and-tarmac"]],
  ["Bumped", ["involuntary-bumping", "voluntary-bumping"]],
  ["Bag trouble", ["baggage-claims"]],
  ["Paid for extras", ["ancillary-fees", "downgrades"]],
  ["Just booked", ["24-hour-rule"]],
  ["Used miles", ["awards-and-codeshares"]],
  ["Booked through an agency", ["otas-and-agents"]],
  ["Airline refused", ["escalation-complaints"]],
];

// U.S. rules lead. Array.sort is stable, so the main-rules order is kept inside each group.
const order = (j: string) => (j === "US DOT" ? 0 : j === "US & International" ? 1 : j === "EU261" ? 2 : 3);

export function Filterable({ rules }: { rules: AirlineRule[] }) {
  const [q, setQ] = useState("");
  const [j, setJ] = useState("All");
  const [sort, setSort] = useState("common");
  const [picked, setPicked] = useState<string[]>([]);
  const [topic, setTopic] = useState("all");

  const wanted = who.filter(([l]) => picked.includes(l)).flatMap(([, t]) => t);
  const base = rules.filter(
    (r) => (j === "All" || r.jurisdiction === j) && (!wanted.length || wanted.includes(r.topicSlug)) &&
      `${r.title} ${r.plainEnglishSummary} ${r.topicName} ${r.sourceCitation}`.toLowerCase().includes(q.toLowerCase()),
  );
  const shown = base.filter((r) => topic === "all" || r.topicSlug === topic);
  if (sort === "az") shown.sort((a, b) => a.title.localeCompare(b.title));
  else shown.sort((a, b) => order(a.jurisdiction) - order(b.jurisdiction)); // U.S. rules first, then EU, then UK; stable within each
  const tabs = [["all", "All"], ...topics].map(([slug, name]) => ({ slug, name, n: slug === "all" ? base.length : base.filter((r) => r.topicSlug === slug).length }));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <input className="field !w-auto flex-1 min-w-56" placeholder="Search: bag, voucher, 261, bumped" aria-label="Search rules" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="field !w-auto" aria-label="Which law" value={j} onChange={(e) => setJ(e.target.value)}>
          {["All", ...[...new Set(rules.map((r) => r.jurisdiction))].sort((a, b) => order(a) - order(b))].map((x) => <option key={x} value={x}>{x === "All" ? "Every law" : x}</option>)}
        </select>
        <select className="field !w-auto" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="common">Main rules first</option><option value="az">A to Z</option>
        </select>
      </div>
      <h3 className="mt-6 mb-2 !text-base">What happened to you</h3>
      <div className="flex flex-wrap gap-2">
        {who.map(([l]) => (
          <button key={l} type="button" className="filter" data-event="filter_use" data-label={l} aria-pressed={picked.includes(l)}
            onClick={() => { setTopic("all"); setPicked(picked.includes(l) ? picked.filter((x) => x !== l) : [...picked, l]); }}>{l}</button>
        ))}
      </div>
      <div className="tabs mt-5" role="group" aria-label="Topic">
        {tabs.map((t) => (
          <button key={t.slug} type="button" data-event="topic_tab" data-label={t.slug} aria-pressed={topic === t.slug} onClick={() => setTopic(t.slug)}>{t.name}<sup>{t.n}</sup></button>
        ))}
      </div>
      <p className="text-sm text-muted my-4" aria-live="polite"><b className="text-ink">{shown.length}</b> of {rules.length} rules</p>
      {shown.length ? <RuleList rules={shown} /> : <p className="panel">No rule matches those filters. Clear a button or the search.</p>}
    </div>
  );
}
