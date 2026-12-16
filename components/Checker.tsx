"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EuLeg, Region, Situation, check, defaultSituation, events } from "@/lib/checker";
import { hrefFor } from "@/lib/rules";
import { load, save, KEYS } from "@/lib/storage";
import { Offers } from "./Offers";
import { track } from "@/lib/analytics";

export function Checker() {
  const [s, setS] = useState<Situation>(defaultSituation);
  const [done, setDone] = useState(false);
  useEffect(() => { setS(load(KEYS.situation, defaultSituation)); }, []);
  const set = (p: Partial<Situation>) => {
    const next = { ...s, ...p };
    setS(next);
    save(KEYS.situation, next);
  };
  const { results, warnings } = check(s);
  const chip = (on: boolean, label: string, fn: () => void) => (
    <button type="button" key={label} className="toggle" aria-pressed={on} onClick={fn}>{label}</button>
  );
  return (
    <div>
      <div className="panel space-y-6">
        <fieldset>
          <legend className="display mb-3">What happened?</legend>
          <div className="flex flex-wrap gap-2 text-sm">
            {events.map(([k, l]) => chip(s.event === k, l, () => set({ event: k })))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="display mb-3">Where were you flying?</legend>
          <div className="flex flex-wrap gap-2 text-sm">
            {([["us-domestic", "US Domestic"], ["us-intl", "US International"], ["eu-uk", "Touches EU or UK"]] as [Region, string][])
              .map(([k, l]) => chip(s.region === k, l, () => set({ region: k })))}
          </div>
          {s.region === "eu-uk" && (
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex flex-wrap gap-2">
                {([["eu-from", "Departed an EU airport"], ["eu-to", "Flew into the EU"], ["uk-from", "Departed the UK"], ["uk-to", "Flew into the UK"]] as [EuLeg, string][])
                  .map(([k, l]) => chip(s.leg === k, l, () => set({ leg: k })))}
              </div>
              {s.leg.endsWith("to") && (
                <label className="flex gap-2"><input type="checkbox" checked={s.localCarrier} onChange={(e) => set({ localCarrier: e.target.checked })} />
                  The operating airline is {s.leg === "uk-to" ? "a UK or EU" : "an EU"} airline</label>
              )}
              <label className="flex gap-2"><input type="checkbox" checked={s.usLeg} onChange={(e) => set({ usLeg: e.target.checked })} />
                The trip also starts or ends in the US</label>
            </div>
          )}
          <label className="flex gap-2 mt-3 text-sm font-semibold"><input type="checkbox" checked={s.notAccepted} onChange={(e) => set({ notAccepted: e.target.checked })} />
            I have NOT accepted a voucher or rebooking yet</label>
        </fieldset>
        <button type="button" className="cta" onClick={() => { setDone(true); track("check_run", { event_type: s.event, region: s.region, rules_matched: results.length }); }}>Check my flight (free)</button>
      </div>

      {done && (
        <div aria-live="polite" className="arrive">
          <h2>Your result</h2>
          {warnings.map((w) => <p key={w} className="alert mb-3">{w}</p>)}
          {results.map((r) => (
            <article key={r.rule.slug} className="panel mb-3">
              <h3>{r.rule.title}</h3>
              <p className="figure text-xl sm:text-2xl mt-3">{r.rule.headlineNumber}</p>
              <p className="mt-2 text-sm"><b>Clock:</b> {r.clock}</p>
              <p className="mt-1 text-sm">{r.note}</p>
              <p className="mt-3 text-sm font-bold">Do NOT:</p>
              <ul className="b text-sm">{r.dont.map((d) => <li key={d}>{d}</li>)}</ul>
              <p className="mt-3 text-sm"><b>Cite:</b> <a className="u" href={r.rule.sourceUrl}>{r.rule.sourceCitation}</a> ({r.rule.jurisdiction}, verified {r.rule.lastVerified})</p>
              <Link className="u text-sm font-semibold" href={hrefFor(r.rule)}>Read the full playbook</Link>
            </article>
          ))}
          {results.length > 0 && <Offers us={s.region !== "eu-uk" || s.usLeg} europe={s.region === "eu-uk"} />}
        </div>
      )}
    </div>
  );
}
