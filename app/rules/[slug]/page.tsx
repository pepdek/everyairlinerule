import { notFound } from "next/navigation";
import { Playbook } from "@/components/Playbook";
import { getRule, rules } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => rules.filter((r) => r.isSpecialCase === false).map((r) => ({ slug: r.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const r = getRule((await params).slug);
  return r ? { title: r.title, description: r.plainEnglishSummary, alternates: { canonical: "/rules/" + r.slug, types: { "text/markdown": "/rules/" + r.slug + ".md" } } } : {};
}
export default async function Page({ params }: P) {
  const r = getRule((await params).slug);
  if (!r || r.isSpecialCase !== false) notFound();
  return <Playbook r={r} />;
}
