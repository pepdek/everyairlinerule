import { notFound } from "next/navigation";
import { RuleList } from "@/components/RuleList";
import { getRule, personas } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => personas.map((p) => ({ slug: p.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  return { title: personas.find((p) => p.slug === slug)?.name };
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const p = personas.find((x) => x.slug === slug);
  if (!p) notFound();
  return (<><h1 className="mb-5">{p.name}</h1><RuleList rules={p.picks.map((s) => getRule(s)!)} /></>);
}
