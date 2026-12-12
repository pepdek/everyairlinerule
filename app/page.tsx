import { Checker } from "@/components/Checker";
import { Filterable } from "@/components/Filterable";
import { rules } from "@/lib/rules";

export default function Home() {
  return (
    <>
      <p className="text-xs font-bold tracking-wide text-slate2 border border-line rounded-full inline-block px-3 py-1">UPDATED FOR 2026 DOT &amp; EU261 RULES • FREE DATABASE + AGENT READY</p>
      <h1 className="mt-4 max-w-3xl">Airlines hand out $50 vouchers when federal law owes you cash.</h1>
      <p className="mt-3 mb-6 max-w-2xl text-lg text-slate2">Canceled flight? 3+ hour domestic delay? Bumped or lost bag? Check the exact refund clock, cash rule, and legal citation for your flight in 30 seconds.</p>
      <Checker />
      <h2>Why most flyers walk away with nothing</h2>
      <p className="max-w-2xl">When your flight blows up, the airline app pushes one big button: &ldquo;Accept $75 travel credit.&rdquo; The moment you tap it, you often waive your right to a full cash refund to your credit card. Meanwhile, agents quote &ldquo;weather&rdquo; or &ldquo;policy&rdquo; hoping you won&rsquo;t cite the exact federal rule or file a DOT complaint.</p>
      <h2>Every rule</h2>
      <Filterable rules={rules} />
    </>
  );
}
