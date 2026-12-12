import { ruleMarkdown, text } from "@/lib/markdown";
import { getRule, rules } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => rules.filter((r) => r.isSpecialCase === false).map((r) => ({ slug: r.slug }));
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const r = getRule((await params).slug);
  return r && r.isSpecialCase === false ? text(ruleMarkdown(r)) : new Response("Not found", { status: 404 });
}
