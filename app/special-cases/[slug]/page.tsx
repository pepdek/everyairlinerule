import { notFound } from "next/navigation";
import { Playbook } from "@/components/Playbook";
import { getRule, rules } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => rules.filter((r) => r.isSpecialCase === true).map((r) => ({ slug: r.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const r = getRule((await params).slug);
  return r ? { title: r.title, description: r.plainEnglishSummary, alternates: { canonical: "/special-cases/" + r.slug, types: { "text/markdown": "/special-cases/" + r.slug + ".md" } } } : {};
}
export default async function Page({ params }: P) {
  const r = getRule((await params).slug);
  if (!r || r.isSpecialCase !== true) notFound();
  return <Playbook r={r} />;
}
