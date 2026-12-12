import Link from "next/link";
import { AirlineRule, hrefFor } from "@/lib/rules";
import { Offers } from "./Offers";

const Block = ({ title, items }: { title: string; items: string[] }) => (
  <><h2>{title}</h2><ul className="b space-y-1">{items.map((i) => <li key={i}>{i}</li>)}</ul></>
);

export function Playbook({ r }: { r: AirlineRule }) {
  return (
    <article className="max-w-2xl">
      <h1>{r.title}</h1>
      <p className="figure text-2xl sm:text-3xl mt-6">{r.headlineNumber}</p>
      <p className="mt-4 text-lg">{r.plainEnglishSummary}</p>
      <p className="mt-2 text-muted">A {r.jurisdiction} rule, filed under <Link className="u" href={`/topics/${r.topicSlug}`}>{r.topicName}</Link>.</p>
      <Block title="What you can claim" items={r.whatYouCanClaim} />
      <Block title="What not to do" items={r.whatNotToDo} />
      <Block title="Done by you" items={r.doneByYou} />
      <h2>Done by your agent</h2><pre className="box">{r.doneByAgentPrompt}</pre>
      {r.effectiveNote && <><h2>Effective-date note</h2><p>{r.effectiveNote}</p></>}
      <p className="panel mt-8 text-sm">Source: <a className="u" href={r.sourceUrl}>{r.sourceCitation}</a><br />Last verified: {r.lastVerified}<br /><a className="u" href={`${hrefFor(r)}.md`}>Markdown version</a></p>
      <Offers us={r.jurisdiction !== "EU261" && r.jurisdiction !== "UK261"} europe={r.jurisdiction === "EU261" || r.jurisdiction === "UK261"} />
    </article>
  );
}
