import Link from "next/link";
import { ArrowDown, ArrowRight, Compass, FileText, Globe2, UsersRound } from "lucide-react";
import { MARKET_OPPORTUNITIES } from "@/data/mockData";

const workflow = [
  { href: "/opportunities", icon: Globe2, title: "Find a market", description: "Enter a product or HS code and rank markets by demand, growth, and access." },
  { href: "/buyers", icon: UsersRound, title: "Build a shortlist", description: "Review buyer fit, check the evidence, and save leads for follow-up." },
  { href: "/reports", icon: FileText, title: "Share the research", description: "Turn your shortlist and market findings into a report your team can review." },
];

export default function LandingPage() {
  return (
    <div className="landing">
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="landing-header">
        <div className="landing-width flex min-h-16 items-center justify-between gap-3">
          <Link href="/" className="brand-wordmark">
            <span className="brand-icon"><Compass size={22} aria-hidden="true" /></span>
            PakTrader
          </Link>
          <nav aria-label="Site navigation" className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#market-example">Market example</a>
            <a href="#workflow">Workflow</a>
            <Link href="/sources">Data sources</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold">Demo sign-in</Link>
            <Link href="/dashboard" className="landing-button hidden sm:inline-flex">Open demo <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="landing-width landing-hero-inner">
            <h1 id="landing-title">Find your next<br className="hidden sm:block" /> export market.</h1>
            <p>PakTrader helps Pakistani exporters compare demand, find buyer leads, and check the evidence before reaching out.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/dashboard" className="landing-button landing-button-light">Open demo workspace <ArrowRight size={18} aria-hidden="true" /></Link>
              <a href="#market-example" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">See a market example <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="market-example" className="landing-width landing-example">
          <div>
            <h2>Where should a towel exporter look next?</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted">Compare destinations by how fast imports are growing, how much Pakistan already exports, and what a new exporter would need to verify.</p>
            <Link href="/compare" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-blue">Compare these markets <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <h3 className="font-bold">Cotton towels <span className="font-normal text-muted">· HS 6302.60</span></h3>
              <span className="text-muted">Illustrative data</span>
            </div>
            <table className="landing-market-table">
              <thead><tr><th scope="col">Market</th><th scope="col">Imports</th><th scope="col">3-year growth</th></tr></thead>
              <tbody>
                {MARKET_OPPORTUNITIES.slice(0, 3).map((market) => (
                  <tr key={market.id}>
                    <th scope="row">{market.country}</th>
                    <td className="font-mono-tabular">${market.importValueUsdM}M</td>
                    <td className="font-mono-tabular font-semibold text-green">+{market.threeYearGrowthPct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href="/sources" className="mt-3 inline-flex min-h-8 items-center text-sm font-semibold text-blue">View sources and methodology <ArrowRight size={15} className="ml-2" aria-hidden="true" /></Link>
          </div>
        </section>

        <section id="workflow" className="landing-workflow">
          <div className="landing-width">
            <h2>From product code to buyer shortlist</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {workflow.map(({ href, icon: Icon, title, description }) => (
                <Link key={href} href={href} className="landing-workflow-link">
                  <Icon size={22} aria-hidden="true" />
                  <h3 className="font-bold">{title} <ArrowRight size={16} aria-hidden="true" /></h3>
                  <p>{description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-width flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p><strong className="text-navy">PakTrader</strong> · Demo with illustrative trade data and buyer profiles.</p>
        <Link href="/onboarding" className="font-semibold text-blue">Set up a demo workspace</Link>
      </footer>
    </div>
  );
}
