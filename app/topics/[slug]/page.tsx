import { notFound } from "next/navigation";
import { RuleList } from "@/components/RuleList";
import { byTopic, topics } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map(([slug]) => ({ slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  return { title: topics.find(([s]) => s === slug)?.[1] };
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const t = topics.find(([s]) => s === slug);
  if (!t) notFound();
  return (<><h1>{t[1]}</h1><p className="mt-2 mb-5 text-sm"><a className="u" href={`/topics/${slug}.md`}>Markdown version</a></p><RuleList rules={byTopic(slug)} /></>);
}
