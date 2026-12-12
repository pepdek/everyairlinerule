import Link from "next/link";
import { AirlineRule, hrefFor } from "@/lib/rules";
import { Offer } from "./Offer";

const Block = ({ title, items }: { title: string; items: string[] }) => (
  <><h2>{title}</h2><ul className="b space-y-1">{items.map((i) => <li key={i}>{i}</li>)}</ul></>
);

export function Playbook({ r }: { r: AirlineRule }) {
  return (
    <article className="max-w-2xl">
      <p className="text-sm text-slate2">{r.jurisdiction} · <Link className="u" href={`/topics/${r.topicSlug}`}>{r.topicName}</Link></p>
      <h1 className="mt-1">{r.title}</h1>
      <p className="text-3xl font-extrabold mt-3">{r.headlineNumber}</p>
      <p className="mt-3 text-lg">{r.plainEnglishSummary}</p>
      <Block title="What you can claim" items={r.whatYouCanClaim} />
      <Block title="What not to do" items={r.whatNotToDo} />
      <Block title="Done by you" items={r.doneByYou} />
      <h2>Done by your agent</h2><pre className="box">{r.doneByAgentPrompt}</pre>
      {r.effectiveNote && <><h2>Effective-date note</h2><p>{r.effectiveNote}</p></>}
      <p className="card mt-6 text-sm">Source: <a className="u" href={r.sourceUrl}>{r.sourceCitation}</a><br />Last verified: {r.lastVerified} · <a className="u" href={`${hrefFor(r)}.md`}>Markdown version</a></p>
      <Offer />
    </article>
  );
}
