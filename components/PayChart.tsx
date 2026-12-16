"use client";
import Link from "next/link";
import { useState } from "react";

// Fixed per-person amounts stated in the rule entries. Placed by face value; currencies are not converted.
const points = [
  { cur: "$", v: 1075, name: "U.S. bumping, 200% of fare", slug: "involuntary-bumping-compensation" },
  { cur: "$", v: 2150, name: "U.S. bumping, 400% of fare", slug: "involuntary-bumping-compensation" },
  { cur: "$", v: 4700, name: "U.S. domestic bag liability limit", slug: "delayed-bag-expenses" },
  { cur: "£", v: 220, name: "UK261, under 1,500 km", slug: "uk261-compensation" },
  { cur: "€", v: 250, name: "EU261, up to 1,500 km", slug: "eu261-compensation" },
  { cur: "£", v: 350, name: "UK261, 1,500 to 3,500 km", slug: "uk261-compensation" },
  { cur: "€", v: 400, name: "EU261, 1,500 to 3,500 km", slug: "eu261-compensation" },
  { cur: "£", v: 520, name: "UK261, over 3,500 km", slug: "uk261-compensation" },
  { cur: "€", v: 600, name: "EU261, over 3,500 km", slug: "eu261-compensation" },
];
const MIN = 200, MAX = 40000;
const pos = (v: number) => `${(Math.log(v / MIN) / Math.log(MAX / MIN)) * 100}%`;
const ticks = [200, 500, 1000, 2000, 5000, 10000, 20000, 40000];
const short = (v: number) => (v >= 1000 ? `${v / 1000}k` : String(v));

export function PayChart() {
  const [n, setN] = useState(1);
  const [i, setI] = useState(1);
  const p = points[i];
  const amount = `${p.cur}${(p.v * n).toLocaleString("en-US")}`;
  const flip = p.v * n > 3000;
  return (
    <section className="panel" aria-labelledby="chart">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 id="chart" className="!m-0 !text-base mr-auto">The most some rules can pay, for your whole booking</h2>
        <div role="group" aria-label="People on the booking" className="flex gap-1">
          {[1, 2, 3, 4, 5].map((x) => <button key={x} type="button" className="toggle !px-3 !py-1" aria-pressed={n === x} onClick={() => setN(x)}>{x}</button>)}
        </div>
        <span className="text-sm text-muted">{n === 1 ? "person" : "people"}</span>
      </div>
      <div className="relative h-44 mt-4 mx-3">
        <div className="absolute top-0 bottom-6 w-0.5 bg-signal" style={{ left: pos(p.v * n) }} />
        <p className={`absolute top-0 px-2 leading-tight ${flip ? "-translate-x-full text-right" : ""}`} style={{ left: pos(p.v * n) }} aria-live="polite">
          <span className="block text-sm">{p.name}</span><span className="display text-xl">up to {amount}</span>
        </p>
        {points.map((q, k) => (
          <button key={q.name} type="button" onClick={() => setI(k)} aria-pressed={i === k}
            aria-label={`${q.name}: up to ${q.cur}${(q.v * n).toLocaleString("en-US")}`}
            className={`absolute -translate-x-1/2 p-1.5 cursor-pointer ${q.cur === "£" ? "bottom-[3.25rem]" : "bottom-7"}`} style={{ left: pos(q.v * n) }}>
            <span className={`block w-3 h-3 ${i === k ? "bg-signal" : "bg-ink"}`} />
          </button>
        ))}
        <div className="absolute left-0 right-0 bottom-6 h-0.5 bg-ink" />
        {ticks.map((t) => (
          <span key={t} className="absolute bottom-0 -translate-x-1/2 figure text-xs text-muted" style={{ left: pos(t) }}>
            <span className="absolute left-1/2 bottom-full h-2 w-px bg-ink" />{short(t)}
          </span>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        Each square is one rule amount. U.S. rules pay in dollars; EU and UK rules pay in euros and pounds, shown as they are written in the law. Conditions apply to every one, and a bag limit is a ceiling on proven losses.{" "}
        <Link className="u text-ink" href={`/rules/${p.slug}`}>Check the conditions</Link>
      </p>
    </section>
  );
}
