import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { display, figures, text } from "./fonts";
import { clocks, personas, topics, SITE } from "@/lib/rules";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Every Airline Rule: refunds, delays, bumping, bags", template: "%s | Every Airline Rule" },
  description: "Check the refund clock, cash rule and legal citation for your flight. Free database of U.S. DOT, EU261 and UK261 passenger rights.",
};

const nav = [["/all", "All rules"], ["/a-to-z", "A to Z"], ["/check", "Check my flight"], ["/agent", "For your agent"], ["/my-claim", "My claim"]];
const every: [string, string][] = [
  ["/all", "All rules, A to Z"], ["/", "The list, with filters"], ["/check", "Check my flight"], ["/my-claim", "My claim"],
  ["/agent", "For your agent"], ["/license", "License the data"], ["/how-we-list", "How we verify & list"], ["/sources", "Rule & regulation sources"],
  ["/disclaimer", "Legal & consumer disclaimer"], ["/rules.json", "The data (JSON)"], ["/llms.txt", "llms.txt"],
];

function Col({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="display text-white mb-3">{title}</p>
      <ul className="space-y-1.5 text-sm">
        {links.map(([href, label]) => (
          <li key={label}>
            {/\.(json|txt)$/.test(href) ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${figures.variable} ${text.variable}`}>
      <body>
        <header className="print:hidden">
          <nav className="mx-auto max-w-5xl flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-5 text-sm">
            <Link href="/" className="display text-base mr-auto">EveryAirlineRule</Link>
            {nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 pt-6 pb-16">{children}</main>
        <footer className="bg-ink text-night-text print:hidden [&_:focus-visible]:outline-white">
          <div className="mx-auto max-w-5xl p-4 py-10">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <Col title="Topics" links={topics.map(([s, n]) => [`/topics/${s}`, n])} />
              <Col title="Who it's for" links={personas.map((p) => [`/for/${p.slug}`, p.name])} />
              <Col title="Deadlines & clocks" links={clocks.map(([s, n]) => [`/when/${s}`, n])} />
              <Col title="Every page & trust docs" links={every} />
            </div>
            <p className="mt-12 font-semibold text-white">Stuck at the airport? Bookmark EveryAirlineRule.com or point your AI agent to /llms.txt before you accept a voucher.</p>
            <p className="mt-2 text-sm">Educational consumer-rights information, not legal advice. General rules: CC BY 4.0. Airline data: <Link href="/license">licensed</Link>.</p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
