import { Checker } from "@/components/Checker";
import { Deadlines } from "@/components/Deadlines";
import { PayChart } from "@/components/PayChart";
import { Filterable } from "@/components/Filterable";
import { rules } from "@/lib/rules";

export default function Home() {
  return (
    <>
      <h1 className="max-w-4xl sm:!text-6xl">Airlines hand out <s className="struck">$50 vouchers</s> when federal law owes you cash.</h1>
      <p className="mt-5 mb-8 max-w-xl text-lg text-muted">Canceled, delayed 3 hours or more, bumped, or missing a bag? Get the refund clock, the cash rule and the legal citation for your flight in about 30 seconds. Updated for 2026 U.S. DOT and EU261 rules.</p>
      <PayChart />
      <Deadlines />
      <h2>Check your flight</h2>
      <Checker />
      <h2>Why most flyers walk away with nothing</h2>
      <p className="max-w-2xl">When your flight blows up, the airline app pushes one big button: <s className="struck whitespace-nowrap">&ldquo;Accept $75 travel credit.&rdquo;</s> Tap it and you often waive your right to a full cash refund to your credit card. Agents may quote &ldquo;weather&rdquo; or &ldquo;policy&rdquo;, hoping you won&rsquo;t cite the federal rule or file a DOT complaint.</p>
      <h2>Every rule</h2>
      <Filterable rules={rules} />
    </>
  );
}
