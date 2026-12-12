"use client";
import { useState } from "react";
import { AirlineRule } from "@/lib/rules";
import { RuleList } from "./RuleList";

export function Filterable({ rules }: { rules: AirlineRule[] }) {
  const [q, setQ] = useState("");
  const [j, setJ] = useState("All");
  const shown = rules.filter(
    (r) => (j === "All" || r.jurisdiction === j) &&
      `${r.title} ${r.plainEnglishSummary} ${r.topicName} ${r.sourceCitation}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div>
      <input className="field mb-3 max-w-md" placeholder="Search: bag, voucher, 261, bumped..." aria-label="Search rules" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex flex-wrap gap-2 mb-4 text-sm">
        {["All", ...new Set(rules.map((r) => r.jurisdiction))].map((x) => (
          <button key={x} className="toggle" aria-pressed={j === x} onClick={() => setJ(x)}>{x}</button>
        ))}
      </div>
      <p className="text-sm text-muted mb-3">{shown.length} rules</p>
      <RuleList rules={shown} />
    </div>
  );
}
