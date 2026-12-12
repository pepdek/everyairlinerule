import { notFound } from "next/navigation";
import { RuleList } from "@/components/RuleList";
import { byClock, clocks } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => clocks.map(([slug]) => ({ slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  return { title: clocks.find(([s]) => s === slug)?.[1] };
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const c = clocks.find(([s]) => s === slug);
  if (!c) notFound();
  return (<><h1 className="mb-5">{c[1]}</h1><RuleList rules={byClock(slug)} /></>);
}
