import { llmsTxt, text } from "@/lib/markdown";
export const dynamic = "force-static";
export const GET = () => text(llmsTxt(), "text/plain");
