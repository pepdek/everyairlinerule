import { RuleList } from "@/components/RuleList";
import { sorted } from "@/lib/rules";
export const metadata = { title: "All rules, A to Z" };
export default function Page() {
  return (<><h1 className="mb-8">All rules</h1><RuleList rules={sorted()} /></>);
}
