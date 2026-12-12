import { text, topicMarkdown } from "@/lib/markdown";
import { topics } from "@/lib/rules";

export const dynamicParams = false;
export const generateStaticParams = () => topics.map(([slug]) => ({ slug }));
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const body = topicMarkdown((await params).slug);
  return body ? text(body) : new Response("Not found", { status: 404 });
}
