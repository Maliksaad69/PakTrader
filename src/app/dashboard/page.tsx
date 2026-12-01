"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Globe,
  Users,
  Activity,
  FileText,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import {
  AccessBadge,
  ConfidenceBadge,
  FitBadge,
  IllustrativeTag,
  TradeTermTooltip,
} from "@/components/ui/Badges";
import { SkeletonCard, SkeletonTable } from "@/components/ui/States";
import { useApp } from "@/context/AppContext";
import { LANGUAGE_OPTIONS, MARKET_SIGNALS, PRODUCT_CATALOG } from "@/data/mockData";

export default function DashboardPage() {
  const { markets, buyers, reports, selectedProduct, setSelectedProduct, language } = useApp();

  const [timeframe, setTimeframe] = useState<"12m" | "3y">("12m");
  const [chartProduct, setChartProduct] = useState<string>("All");
  const [chartCountry, setChartCountry] = useState<string>("Germany");
  const [simulatingLoad, setSimulatingLoad] = useState(false);

  const greeting =
    LANGUAGE_OPTIONS.find((l) => l.code === language)?.greeting ?? "Good morning, Ahmed";

  const activeMarketForChart = useMemo(() => {
    return markets.find((m) => m.country === chartCountry) ?? markets[0];
  }, [markets, chartCountry]);

  const chartData = useMemo(() => {
    const mult =
      chartProduct === "Bed Linen" ? 0.92 : chartProduct === "Home Textiles" ? 0.85 : 1;
    if (timeframe === "12m") {
      return activeMarketForChart.monthlyDemand.map((pt) => ({
        label: pt.month,
        demandIndex: Math.round(pt.demandIndex * mult),
        pakistanMetric: Math.round(pt.pakistanVolumeTons * mult),
      }));
    }
    return activeMarketForChart.yearlyTrend.map((pt) => ({
      label: pt.year,
      demandIndex: Math.round(pt.totalImportsUsdM * mult),
      pakistanMetric: Math.round(pt.pakistanExportsUsdM * mult),
    }));
  }, [activeMarketForChart, timeframe, chartProduct]);

  const topFourRows = markets.slice(0, 4);

  const handleProductSwitch = (productName: string) => {
    setSimulatingLoad(true);
    setSelectedProduct(productName);
    window.setTimeout(() => setSimulatingLoad(false), 240);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-navy">{greeting}</h1>
              <IllustrativeTag label="Illustrative workspace data" />
            </div>
            <p className="mt-1 text-sm text-muted">
              Here is what changed in your export markets this week.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="dash-product" className="text-xs font-semibold text-muted">
              Active product:
            </label>
            <select
              id="dash-product"
              value={selectedProduct}
              onChange={(e) => handleProductSwitch(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy shadow-2xs focus:border-blue focus:outline-none"
            >
              {PRODUCT_CATALOG.map((p) => (
                <option key={p.hsCode} value={p.name}>
                  {p.name} (HS {p.hsCode})
                </option>
              ))}
            </select>
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-dark"
            >
              <span>Explore markets</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Copilot Recommendation Card */}
        <section
          aria-label="Copilot recommendation"
          className="rounded-xl bg-[#E2F0E7] p-5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-2.5">
              <h2 className="text-xl font-bold tracking-tight text-navy sm:text-2xl">Germany leads for cotton towels</h2>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-light-blue px-2.5 py-1 text-xs font-semibold text-navy">
                  <Sparkles className="h-3.5 w-3.5 text-blue" />
                  <span>Copilot recommendation</span>
                </span>
                <span className="rounded-full border border-[#FDE68A] bg-[#FEF9E7] px-2.5 py-0.5 text-xs font-medium text-[#9A6F09]">
                  Confidence: Medium-high
                </span>
                <span className="text-xs text-muted">
                  Example product: <strong className="text-text">Cotton towels</strong>
                </span>
              </div>

              <p className="text-sm leading-relaxed text-text">
                Germany and the Netherlands show the strongest combination of market size, recent
                cotton-towel import growth, and existing Pakistani export activity. Verify
                certification requirements before outreach.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green" />
                  12 sample observations · UN Comtrade, PBS, WTO
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-muted" />
                  Sample snapshot: 26 Nov 2026
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link
                href="/assistant"
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-navy hover:bg-slate-50"
              >
                Open research assistant
              </Link>
              <Link
                href="/opportunities?country=Germany"
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-dark"
              >
                <span>View Germany market evidence</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Top Metric Cards */}
        {simulatingLoad ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Recommended markets",
                value: markets.length,
                subtitle: "In the demo catalog",
                icon: Globe,
                href: "/opportunities",
                accent: "text-green bg-[#ECFDF5]",
              },
              {
                label: "Buyer leads",
                value: buyers.length,
                subtitle: "Illustrative profiles",
                icon: Users,
                href: "/buyers",
                accent: "text-blue bg-light-blue",
              },
              {
                label: "Markets monitored",
                value: "6",
                subtitle: "Across 3 regions",
                icon: Activity,
                href: "/compare",
                accent: "text-navy bg-slate-100",
              },
              {
                label: "Research reports",
                value: reports.length,
                subtitle: "In this browser",
                icon: FileText,
                href: "/reports",
                accent: "text-amber bg-[#FEF9E7]",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-blue"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted">{card.label}</span>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.accent}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="font-mono-tabular mt-3 text-3xl font-bold text-navy">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">{card.subtitle}</p>
                </Link>
              );
            })}
          </div>
        )}

        {/* Main Content Grid: Left 8 cols (Table + Chart) / Right 4 cols (Market Signals) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {/* Top Export Opportunities Table */}
            {simulatingLoad ? (
              <SkeletonTable rows={4} />
            ) : (
              <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">
                  <div>
                    <h2 className="text-base font-semibold text-navy">
                      Top export opportunities
                    </h2>
                    <p className="text-xs text-muted">
                      Ranked by weighted market demand, growth, Pakistan fit, and tariff access
                    </p>
                  </div>
                  <Link
                    href="/opportunities"
                    className="text-xs font-semibold text-blue hover:underline"
                  >
                    Open full finder →
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="border-b border-slate-200 bg-bg text-xs text-muted">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Country</th>
                        <th className="px-4 py-3 font-semibold">Product</th>
                        <th className="px-4 py-3 font-semibold">Opportunity score</th>
                        <th className="px-4 py-3 font-semibold">Import growth</th>
                        <th className="px-4 py-3 font-semibold">Pakistan fit</th>
                        <th className="px-4 py-3 font-semibold">Access</th>
                        <th className="px-4 py-3 font-semibold">Confidence</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {topFourRows.map((row) => (
                        <tr key={row.id} className="hover:bg-bg/60">
                          <th scope="row" className="px-4 py-3 font-semibold text-text">
                            <Link
                              href={`/opportunities?country=${encodeURIComponent(row.country)}`}
                              className="inline-flex min-h-8 items-center text-blue underline decoration-transparent underline-offset-2 hover:decoration-current"
                            >
                              {row.country}
                            </Link>
                          </th>
                          <td className="px-4 py-3 text-xs text-muted">{row.product}</td>
                          <td className="px-4 py-3">
                            <span className="font-mono-tabular inline-flex items-center rounded bg-light-blue px-2 py-0.5 text-xs font-bold text-navy">
                              {row.opportunityScore}/100
                            </span>
                          </td>
                          <td className="font-mono-tabular px-4 py-3 text-xs font-semibold text-green">
                            +{row.threeYearGrowthPct}%
                          </td>
                          <td className="px-4 py-3">
                            <FitBadge level={row.pakistanFit} />
                          </td>
                          <td className="px-4 py-3">
                            <AccessBadge level={row.accessLevel} />
                          </td>
                          <td className="px-4 py-3">
                            <ConfidenceBadge level={row.confidence} showLabel={false} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-slate-100 px-5 py-2.5 text-[11px] text-muted">
                  Sources: UN Comtrade, Pakistan Bureau of Statistics, WTO Tariff & Trade Data ·{" "}
                  <TradeTermTooltip term="HS Code" /> 6302 series
                </div>
              </section>
            )}

            {/* Export Demand Trend Line Chart */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-blue" />
                    <h2 className="text-base font-semibold text-navy">Export demand trend</h2>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {timeframe === "12m"
                      ? `Monthly demand index & Pakistan shipped volume (MT) for ${activeMarketForChart.country}`
                      : `Annual total imports vs Pakistan exports ($M USD) for ${activeMarketForChart.country}`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-bg p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setTimeframe("12m")}
                      className={`rounded-md px-2.5 py-1 font-medium ${
                        timeframe === "12m"
                          ? "bg-white text-navy shadow-2xs"
                          : "text-muted"
                      }`}
                    >
                      Last 12 months
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimeframe("3y")}
                      className={`rounded-md px-2.5 py-1 font-medium ${
                        timeframe === "3y"
                          ? "bg-white text-navy shadow-2xs"
                          : "text-muted"
                      }`}
                    >
                      Last 3 years
                    </button>
                  </div>

                  <select
                    aria-label="Filter chart by product"
                    value={chartProduct}
                    onChange={(e) => setChartProduct(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-text"
                  >
                    <option value="All">All Textile Lines</option>
                    <option value="Cotton Towels">Cotton Towels</option>
                    <option value="Bed Linen">Bed Linen</option>
                    <option value="Home Textiles">Home Textiles</option>
                  </select>

                  <select
                    aria-label="Filter chart by country"
                    value={chartCountry}
                    onChange={(e) => setChartCountry(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-text"
                  >
                    {markets.slice(0, 6).map((m) => (
                      <option key={m.id} value={m.country}>
                        {m.country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#4D625D" }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#4D625D" }} />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11, fill: "#4D625D" }}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: "12px",
                        borderRadius: "8px",
                        borderColor: "#E2E8F0",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Line isAnimationActive={false}
                      yAxisId="left"
                      type="monotone"
                      dataKey="demandIndex"
                      name={timeframe === "12m" ? "Import Demand Index" : "Total Market Imports ($M)"}
                      stroke="#183C37"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                    />
                    <Line isAnimationActive={false}
                      yAxisId="right"
                      type="monotone"
                      dataKey="pakistanMetric"
                      name={timeframe === "12m" ? "Pakistan Volume (Tons)" : "Pakistan Exports ($M)"}
                      stroke="#198754"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Right Panel: Recent Market Signals */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-base font-semibold text-navy">Recent market signals</h2>
                <span className="rounded-full bg-bg px-2 py-0.5 text-[11px] font-medium text-muted">
                  4 active
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {MARKET_SIGNALS.map((signal) => {
                  const dotColor =
                    signal.tone === "amber"
                      ? "bg-amber"
                      : signal.tone === "green"
                      ? "bg-green"
                      : signal.tone === "red"
                      ? "bg-red"
                      : "bg-blue";
                  return (
                    <Link
                      key={signal.id}
                      href={signal.link}
                      className="block rounded-xl border border-slate-200 bg-bg/60 p-3.5 transition-colors hover:border-blue hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                          <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                          {signal.type}
                        </span>
                        <span className="text-[11px] text-muted">{signal.date}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-text">{signal.text}</p>
                      <p className="mt-1 text-xs text-muted">{signal.detail}</p>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Quick Compliance & FX Snapshot */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber" />
                <h3 className="text-sm font-semibold text-navy">
                  Export readiness reminder
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                FOB comparisons use <span className="font-mono-tabular font-semibold text-text">PKR 278.4 / USD</span> indicative
                reference. Verify <TradeTermTooltip term="EU GSP+" /> <TradeTermTooltip term="REX" />{" "}
                registration and <TradeTermTooltip term="OEKO-TEX" /> certificate validity before
                confirming German retail offers.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/buyers"
                  className="rounded-lg border border-slate-200 bg-bg px-3 py-1.5 text-xs font-semibold text-navy hover:bg-light-blue"
                >
                  Find buyers
                </Link>
                <Link
                  href="/reports"
                  className="rounded-lg border border-slate-200 bg-bg px-3 py-1.5 text-xs font-semibold text-navy hover:bg-light-blue"
                >
                  Generate report
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
