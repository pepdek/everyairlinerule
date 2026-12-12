import { allMarkdown, text } from "@/lib/markdown";
export const dynamic = "force-static";
export const GET = () => text(allMarkdown());
