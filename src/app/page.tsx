import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Compass, FileText, ListChecks, ScanLine } from "lucide-react";
import { SceneReveal } from "@/components/landing/SceneReveal";
import { StoryNav } from "@/components/landing/StoryNav";
import { StorySculpture } from "@/components/landing/StorySculpture";
import { TradeGlobe } from "@/components/landing/TradeGlobe";
import { TradeTitle } from "@/components/landing/TradeTitle";
import { BUYER_LEADS, INITIAL_REPORTS, INITIAL_RESEARCH_MESSAGES, MARKET_OPPORTUNITIES } from "@/data/mockData";

const towelMarkets = MARKET_OPPORTUNITIES
  .filter((market) => market.hsCode === "6302.60")
  .sort((a, b) => b.opportunityScore - a.opportunityScore)
  .slice(0, 3);

const germanBuyers = BUYER_LEADS.filter((buyer) => buyer.country === "Germany" && buyer.hsFocus.includes("6302.60"))
  .sort((a, b) => b.relevanceScore - a.relevanceScore)
  .slice(0, 2);
const [exampleQuestion, exampleAnswer] = INITIAL_RESEARCH_MESSAGES;
const exampleReport = INITIAL_REPORTS[0];

export default function LandingPage() {
  return (
    <div className="landing">
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="landing-header">
        <div className="landing-width flex min-h-[4.5rem] items-center justify-between gap-3">
          <Link href="/" className="brand-wordmark">
            <span className="brand-icon"><Compass size={22} aria-hidden="true" /></span>
            PakTrader
          </Link>
          <Link href="/login" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
            Demo sign-in <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        <section className="landing-hero" aria-labelledby="landing-title">
          <TradeGlobe />
          <div className="landing-width landing-hero-inner">
            <TradeTitle />
            <p>An export research workspace for Pakistani businesses. Compare markets, shortlist buyers, and turn the evidence into a decision your team can act on.</p>
            <div className="hero-actions">
              <Link href="/dashboard" className="landing-button landing-button-light">Open demo workspace <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <a href="#journey" className="hero-scroll landing-text-link">
            Follow an export decision <ArrowDown size={16} aria-hidden="true" />
          </a>
        </section>

        <section id="journey" className="story-prologue" aria-labelledby="journey-title">
          <SceneReveal className="landing-width" from="scale">
            <h2 id="journey-title">One product.<br />Four decisions.</h2>
            <p>Follow a Pakistani cotton-towel exporter from HS&nbsp;6302.60 to a market shortlist, a buyer, and a report backed by evidence.</p>
          </SceneReveal>
        </section>

        <div className="landing-story">
          <StoryNav />

          <section id="market-example" className="story-chapter story-chapter--market" aria-labelledby="market-title">
            <StorySculpture kind="market" scores={towelMarkets.map((market) => market.opportunityScore)} />
            <div className="story-content">
              <SceneReveal className="story-intro" from="left">
                <h2 id="market-title">Find the market worth entering.</h2>
                <p className="landing-section-copy">Start with an HS code. PakTrader ranks destinations by demand, growth, fit, and access. In this cotton-towel example, Germany leads the shortlist.</p>
              </SceneReveal>
              <SceneReveal className="story-detail" delay={0.12}>
                <div className="landing-brief">
                  <div className="landing-brief-heading">
                    <h3>Market rankings</h3>
                    <span>Illustrative data</span>
                  </div>
                  {towelMarkets.map((market, index) => (
                    <details name="market-brief" key={market.id} open={index === 0}>
                      <summary>
                        <span>{market.country}</span>
                        <span className="landing-brief-score"><span className="sr-only">Opportunity score </span><strong>{market.opportunityScore}</strong><span>/100</span></span>
                        <ChevronDown size={18} className="landing-brief-chevron" aria-hidden="true" />
                      </summary>
                      <div className="landing-brief-content">
                        <dl>
                          <div><dt>Annual imports</dt><dd>${market.importValueUsdM.toLocaleString("en-US")}M</dd></div>
                          <div><dt>3-year growth</dt><dd>+{market.threeYearGrowthPct}%</dd></div>
                          <div><dt>Pakistan share</dt><dd>{market.pakistanMarketSharePct}%</dd></div>
                        </dl>
                        <Link className="landing-text-link story-link" href={`/opportunities?country=${encodeURIComponent(market.country)}`}>
                          View {market.country} evidence <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </div>
                    </details>
                  ))}
                </div>
                <Link href="/compare" className="landing-text-link story-link">Compare these markets <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </SceneReveal>
            </div>
          </section>

          <section id="buyer-story" className="story-chapter story-chapter--buyer" aria-labelledby="buyer-title">
            <StorySculpture kind="buyer" />
            <div className="story-content">
              <SceneReveal className="story-intro" from="right">
                <h2 id="buyer-title">Turn a market into a shortlist.</h2>
                <p className="landing-section-copy">Filter by product and buyer type. Check why each lead fits, then save it for outreach and track who you’ve contacted.</p>
              </SceneReveal>
              <SceneReveal className="story-detail" delay={0.12}>
                <div className="landing-brief">
                  <div className="landing-brief-heading">
                    <h3>German buyer shortlist</h3>
                    <span>Example profiles</span>
                  </div>
                  {germanBuyers.map((buyer, index) => (
                    <details name="buyer-brief" key={buyer.id} open={index === 0}>
                      <summary>
                        <span>{buyer.companyName}</span>
                        <span className="landing-brief-score"><span className="sr-only">Relevance score </span><strong>{buyer.relevanceScore}</strong><span>/100</span></span>
                        <ChevronDown size={18} className="landing-brief-chevron" aria-hidden="true" />
                      </summary>
                      <div className="landing-brief-content">
                        <p><strong>{buyer.city} · {buyer.buyerType}</strong></p>
                        <p>{buyer.whyRelevant[0]}</p>
                        <Link className="landing-text-link story-link" href={`/buyers/${buyer.id}`}>
                          Open buyer profile <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </div>
                    </details>
                  ))}
                </div>
                <Link href="/buyers?country=Germany" className="landing-text-link story-link">Explore German buyers <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </SceneReveal>
            </div>
          </section>

          <section id="research-story" className="story-chapter story-chapter--research" aria-labelledby="research-title">
            <StorySculpture kind="research" />
            <div className="story-content">
              <SceneReveal className="story-intro" from="rise">
                <h2 id="research-title">Ask why, then check the sources.</h2>
                <p className="landing-section-copy">Ask the research assistant about demand, competition, or market access. Each demo brief pairs a recommendation with sources and checks to make before committing.</p>
              </SceneReveal>
              <SceneReveal className="story-detail" delay={0.12}>
                <div className="landing-brief story-research-brief">
                  <div className="landing-brief-heading">
                    <h3>Research assistant</h3>
                    <span>Preset demo answer</span>
                  </div>
                  <details name="research-brief" open>
                    <summary>
                      <span>{exampleQuestion.question}</span>
                      <ChevronDown size={18} className="landing-brief-chevron" aria-hidden="true" />
                    </summary>
                    <div className="landing-brief-content">
                      <p>Start with Germany and the Netherlands for European expansion. Before contacting German buyers, verify current certification and origin documentation.</p>
                      <p><strong>Sources shown:</strong> {exampleAnswer.sources?.slice(0, 2).map((source) => source.name).join(" · ")}</p>
                    </div>
                  </details>
                  <details name="research-brief">
                    <summary>
                      <span>What should I verify first?</span>
                      <ChevronDown size={18} className="landing-brief-chevron" aria-hidden="true" />
                    </summary>
                    <div className="landing-brief-content">
                      <p>{exampleAnswer.sections?.suggestedNextSteps.at(-1)}</p>
                    </div>
                  </details>
                </div>
                <div className="story-links">
                  <Link href="/assistant" className="landing-text-link">Open the assistant <ArrowRight size={16} aria-hidden="true" /></Link>
                  <Link href="/sources" className="landing-text-link">Review data sources <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </SceneReveal>
            </div>
          </section>

          <section id="report-story" className="story-chapter story-chapter--report" aria-labelledby="report-title">
            <StorySculpture kind="report" />
            <div className="story-content">
              <SceneReveal className="story-intro" from="scale">
                <h2 id="report-title">Share a decision your team can review.</h2>
                <p className="landing-section-copy">Bring your saved markets, buyer research, and access checks into one report. Download it or print a copy for your team.</p>
              </SceneReveal>
              <SceneReveal className="story-detail" delay={0.12}>
                <div className="story-report-outline">
                  <h3><FileText size={19} aria-hidden="true" /> {exampleReport.title}</h3>
                  <ul>
                    <li><ScanLine size={17} aria-hidden="true" /> Market rankings with supporting figures</li>
                    <li><ListChecks size={17} aria-hidden="true" /> Buyer leads and checks before outreach</li>
                    <li><Compass size={17} aria-hidden="true" /> Market-access and competitor context</li>
                  </ul>
                </div>
                <div className="story-links">
                  <Link href="/reports" className="landing-text-link story-link">Open reports <ArrowRight size={16} aria-hidden="true" /></Link>
                  <Link href="/saved" className="landing-text-link story-link">View saved research <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </SceneReveal>
            </div>
          </section>
        </div>

        <section className="landing-close">
          <SceneReveal className="landing-width landing-close-inner" from="scale">
            <div>
              <h2>Start with a product.<br />Know where to go next.</h2>
              <p>Start with the sample cotton-towel workspace or set up your own demo profile.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/dashboard" className="landing-button landing-button-light">Open demo workspace <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/onboarding" className="landing-text-link">Set up a profile <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </SceneReveal>
        </section>
      </main>

      <footer className="landing-width landing-footer">
        <Link href="/" className="brand-wordmark"><Compass size={21} aria-hidden="true" /> PakTrader</Link>
        <p>Interactive prototype with illustrative trade data and buyer profiles.</p>
        <Link href="/sources" className="landing-text-link story-link">Data sources <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </footer>
    </div>
  );
}
