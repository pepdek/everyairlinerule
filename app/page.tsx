import { Checker } from "@/components/Checker";
import { Deadlines } from "@/components/Deadlines";
import { PayChart } from "@/components/PayChart";
import { Filterable } from "@/components/Filterable";
import { rules } from "@/lib/rules";

// Rules labelled "US & International" count toward each place they apply.
const shared = rules.filter((r) => r.jurisdiction === "US & International");
const inUS = rules.filter((r) => r.jurisdiction === "US DOT").length + shared.filter((r) => r.slug !== "regulator-complaint-eu-uk").length;
const inEU = rules.filter((r) => r.jurisdiction === "EU261").length + shared.length;
const inUK = rules.filter((r) => r.jurisdiction === "UK261").length + shared.length;

// Money can be lost within 8 days: by accepting an offer, or by missing a 24-hour or 7-day limit.
const closeEarly = ["24-hour-rule", "voucher-instead-of-cash", "voluntary-bumping-deal", "involuntary-bumping-compensation",
  "rebooking-rights", "lost-or-damaged-bag", "damaged-bag-wear-and-tear"].filter((slug) => rules.some((r) => r.slug === slug)).length;

export default function Home() {
  return (
    <>
      <h1 className="max-w-4xl sm:!text-6xl">Every airline rule in the book.</h1>
      <p className="mt-5 mb-8 max-w-2xl text-lg text-muted">U.S. flights first, in dollars. All {rules.length} ways to get your money back from every airline in the US ({inUS}), EU ({inEU}) and UK ({inUK}), every rule. Each with what it actually owes, its deadline and the law it comes from. {closeEarly} close in the first 8 days.</p>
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
