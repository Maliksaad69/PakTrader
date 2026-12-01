"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Bookmark, FileText, Globe2, ListChecks, Radio, Search, UsersRound } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { LANGUAGE_OPTIONS, MARKET_SIGNALS, PRODUCT_CATALOG } from "@/data/mockData";
import styles from "./dashboard.module.css";

const integer = new Intl.NumberFormat("en-US");
const amount = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export default function DashboardPage() {
  const { buyers, companyProfile, language, markets, reports, savedMarketIds, selectedProduct, setSelectedProduct } = useApp();
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const [series, setSeries] = useState<"demand" | "exports">("demand");
  const [requestedCountry, setRequestedCountry] = useState("");

  const greeting = language === "en" ? null : LANGUAGE_OPTIONS.find((option) => option.code === language)?.greeting;
  const catalogProduct = PRODUCT_CATALOG.find((product) => product.name.toLowerCase() === selectedProduct.toLowerCase());
  const hsCode = catalogProduct?.hsCode ?? (selectedProduct === companyProfile.primaryProduct ? companyProfile.hsCode : "");
  const ranked = markets
    .filter((market) => hsCode && market.hsCode === hsCode)
    .sort((a, b) => b.opportunityScore - a.opportunityScore);
  const topMarket = ranked[0];
  const chartMarket = ranked.find((market) => market.country === requestedCountry) ?? topMarket;
  const marketLink = topMarket ? `/opportunities?country=${encodeURIComponent(topMarket.country)}` : "/opportunities";
  const matchingBuyers = buyers.filter((buyer) => hsCode && buyer.hsFocus.includes(hsCode));
  const matchingBuyerLink = hsCode ? `/buyers?hs=${encodeURIComponent(hsCode)}` : "/buyers";
  const buyerLink = topMarket && matchingBuyers.some((buyer) => buyer.country === topMarket.country)
    ? `${matchingBuyerLink}&country=${encodeURIComponent(topMarket.country)}`
    : matchingBuyerLink;
  const rankedMarketsLink = hsCode ? `/opportunities?hs=${encodeURIComponent(hsCode)}` : "/opportunities";
  const savedCount = ranked.filter((market) => savedMarketIds.includes(market.id)).length;
  const chartLabel = period === "monthly"
    ? (series === "demand" ? "Import demand index" : "Pakistan shipment volume (tonnes)")
    : (series === "demand" ? "Total imports (USD millions)" : "Pakistan exports (USD millions)");
  const chartData = chartMarket
    ? period === "monthly"
      ? chartMarket.monthlyDemand.map((point) => ({
          label: point.month,
          value: series === "demand" ? point.demandIndex : point.pakistanVolumeTons,
        }))
      : chartMarket.yearlyTrend.map((point) => ({
          label: point.year,
          value: series === "demand" ? point.totalImportsUsdM : point.pakistanExportsUsdM,
        }))
    : [];
  const latest = chartData.at(-1);

  const shortcuts = [
    { label: "Ranked markets", value: ranked.length, href: rankedMarketsLink, icon: Globe2 },
    { label: "Matching buyers", value: matchingBuyers.length, href: matchingBuyerLink, icon: UsersRound },
    { label: "Saved markets", value: savedCount, href: "/saved", icon: Bookmark },
    { label: "Workspace reports", value: reports.length, href: "/reports", icon: FileText },
  ];

  return (
    <AppShell>
      <div className={styles.dashboard}>
        <header className={styles.heading}>
          <div>
            <h1>Export overview</h1>
            <p>{greeting && <>{greeting} · </>}{companyProfile.companyName} <span aria-hidden="true">·</span> <span>Illustrative workspace</span></p>
          </div>
          <div className={styles.product}>
            <label htmlFor="dash-product">Active product</label>
            <select id="dash-product" value={catalogProduct?.name ?? selectedProduct} onChange={(event) => {
              setSelectedProduct(event.target.value);
              setRequestedCountry("");
            }}>
              {!catalogProduct && <option value={selectedProduct}>{selectedProduct || "Custom product"}</option>}
              {PRODUCT_CATALOG.map((product) => <option key={product.hsCode} value={product.name}>{product.name} · HS {product.hsCode}</option>)}
            </select>
          </div>
        </header>

        <section className={styles.intelligence} aria-label="Market outlook">
          <div className={styles.recommendation} aria-live="polite">
            {topMarket ? (
              <>
                <div className={styles.recommendationMeta}>
                  <span>Highest-ranked market</span>
                  <span className="font-mono-tabular">HS {hsCode}</span>
                </div>
                <h2>{topMarket.country}</h2>
                <p>{topMarket.scoreExplanation[0]}. {topMarket.scoreExplanation[1]}.</p>
                <dl className={styles.heroMetrics}>
                  <div><dt>Opportunity score</dt><dd>{topMarket.opportunityScore}<small>/100</small></dd></div>
                  <div><dt>3-year import growth</dt><dd>{topMarket.threeYearGrowthPct > 0 ? "+" : ""}{topMarket.threeYearGrowthPct}%</dd></div>
                </dl>
                <Link href={marketLink} className={styles.primary}>View {topMarket.country} market evidence <ArrowRight size={16} aria-hidden="true" /></Link>
              </>
            ) : (
              <>
                <h2>No market matches yet</h2>
                <p>{hsCode ? `The demo catalog has no ranked markets for HS ${hsCode}.` : "Choose a catalog product to see its ranked markets and trends."}</p>
                <Link href={marketLink} className={styles.primary}>Browse all opportunities <ArrowRight size={16} aria-hidden="true" /></Link>
              </>
            )}
          </div>
          {chartMarket && (
            <section className={styles.chart} aria-labelledby="trend-title">
              <header className={styles.chartHeading}>
                <div>
                  <h2 id="trend-title">Trade trend</h2>
                  <p>{chartLabel}</p>
                </div>
                <select aria-label="Chart market" value={chartMarket.country} onChange={(event) => setRequestedCountry(event.target.value)}>
                  {ranked.map((market) => <option key={market.id}>{market.country}</option>)}
                </select>
              </header>
              <div className={styles.chartControls}>
                <div className={styles.segment} role="group" aria-label="Time period">
                  <button type="button" aria-pressed={period === "monthly"} onClick={() => setPeriod("monthly")}>12 months</button>
                  <button type="button" aria-pressed={period === "annual"} onClick={() => setPeriod("annual")}>Annual</button>
                </div>
                <select aria-label="Chart metric" value={series} onChange={(event) => setSeries(event.target.value === "exports" ? "exports" : "demand")}>
                  <option value="demand">Market demand</option>
                  <option value="exports">Pakistan exports</option>
                </select>
              </div>
              <div className={styles.plot}>
                <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 400, height: 190 }}>
                  <AreaChart data={chartData} margin={{ top: 9, right: 7, bottom: 0, left: 0 }}>
                    <defs>
                      <linearGradient id="dashboard-trend-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a7df8c" stopOpacity={0.42} />
                        <stop offset="100%" stopColor="#a7df8c" stopOpacity={0.025} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="#395850" strokeDasharray="3 5" />
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#c9dbd2" }} axisLine={false} tickLine={false} minTickGap={22} />
                    <YAxis width={44} tick={{ fontSize: 10, fill: "#c9dbd2" }} axisLine={false} tickLine={false} tickCount={4} tickFormatter={(value: number) => integer.format(value)} />
                    <Tooltip contentStyle={{ background: "#123730", border: "1px solid #66877a", borderRadius: 8, color: "#f4fbf3" }} itemStyle={{ color: "#daffb4" }} formatter={(value) => [amount.format(Number(value)), chartLabel]} />
                    <Area dataKey="value" type="monotone" stroke="#d3f9a6" fill="url(#dashboard-trend-fill)" strokeWidth={2.5} dot={false} isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <details className={styles.chartData}>
                <summary>View data {latest && <span>Latest {amount.format(latest.value)} · {latest.label}</span>}</summary>
                <table>
                  <thead><tr><th scope="col">Period</th><th scope="col">{chartLabel}</th></tr></thead>
                  <tbody>{chartData.map((point) => <tr key={point.label}><th scope="row">{point.label}</th><td>{amount.format(point.value)}</td></tr>)}</tbody>
                </table>
              </details>
            </section>
          )}
        </section>

        <section className={styles.shortcuts} aria-label="Workspace activity">
          {shortcuts.map(({ label, value, href, icon: Icon }) => (
            <Link key={label} href={href}>
              <Icon size={17} aria-hidden="true" />
              <span><strong>{value}</strong>{label}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </section>

        <div className={styles.workspace}>
          <section className={styles.panel} aria-labelledby="rankings-title">
            <header className={styles.panelHeading}>
              <div><h2 id="rankings-title">Market rankings</h2><p>{selectedProduct || "Current product"} · Ranked by opportunity score</p></div>
              <Link href="/compare">Compare markets <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </header>
            {ranked.length ? (
              <ol className={styles.rankings}>
                {ranked.map((market, index) => (
                  <li key={market.id}>
                    <Link href={`/opportunities?country=${encodeURIComponent(market.country)}`} className={styles.rankRow}>
                      <span className={styles.rank}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.marketName}><strong>{market.country}</strong><small>{market.region} · {market.accessLevel} access</small></span>
                      <span className={styles.marketScore}><span className="sr-only">Opportunity score </span><strong>{market.opportunityScore}</strong>/100</span>
                      <span className={styles.marketGrowth}><strong>{market.threeYearGrowthPct > 0 ? "+" : ""}{market.threeYearGrowthPct}%</strong><small>3-year growth</small></span>
                      <ArrowUpRight className={styles.rankArrow} size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            ) : <p className={styles.empty}>Switch the active product to explore an illustrative market ranking.</p>}
            <footer className={styles.panelFooter}>Scores and figures are illustrative. <Link href="/sources">Review data sources</Link></footer>
          </section>

          <div className={styles.sidebar}>
            <section className={styles.panel} aria-labelledby="next-title">
              <header className={styles.panelHeading}><div><h2 id="next-title"><ListChecks size={20} aria-hidden="true" /> Plan the next move</h2><p>{topMarket ? `Export research for ${topMarket.country}` : "Continue your export research"}</p></div></header>
              {topMarket && <p className={styles.validation}><strong>Before outreach</strong>{topMarket.suggestedValidationStep}</p>}
              <div className={styles.actions}>
                <Link href={buyerLink}><UsersRound size={17} aria-hidden="true" /> Explore buyer leads <ArrowUpRight size={15} aria-hidden="true" /></Link>
                <Link href="/assistant"><Search size={17} aria-hidden="true" /> Ask the research assistant <ArrowUpRight size={15} aria-hidden="true" /></Link>
                <Link href="/reports"><FileText size={17} aria-hidden="true" /> Create a report <ArrowUpRight size={15} aria-hidden="true" /></Link>
              </div>
            </section>
            <section className={styles.panel} aria-labelledby="signals-title">
              <header className={styles.panelHeading}><div><h2 id="signals-title"><Radio size={19} aria-hidden="true" /> Market signals</h2><p>Sample notices across the demo catalog</p></div></header>
              <ul className={styles.signals}>
                {MARKET_SIGNALS.map((signal) => (
                  <li key={signal.id}>
                    <Link href={signal.link}>
                      <span data-tone={signal.tone}>{signal.type}</span>
                      <strong>{signal.text}</strong>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
