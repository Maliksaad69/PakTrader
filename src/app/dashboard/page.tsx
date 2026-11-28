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
  const { markets, selectedProduct, setSelectedProduct, language } = useApp();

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
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">{greeting}</h1>
              <IllustrativeTag label="Illustrative workspace data" />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Here is what changed in your export markets this week.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="dash-product" className="text-xs font-semibold text-[#667085]">
              Active product:
            </label>
            <select
              id="dash-product"
              value={selectedProduct}
              onChange={(e) => handleProductSwitch(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#17365D] shadow-2xs focus:border-[#2F75B5] focus:outline-none"
            >
              {PRODUCT_CATALOG.map((p) => (
                <option key={p.hsCode} value={p.name}>
                  {p.name} (HS {p.hsCode})
                </option>
              ))}
            </select>
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
            >
              <span>Explore markets</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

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
                value: "8",
                subtitle: "3 new this week",
                icon: Globe,
                href: "/opportunities",
                accent: "text-[#198754] bg-[#ECFDF5]",
              },
              {
                label: "Buyer leads",
                value: "42",
                subtitle: "12 high-confidence",
                icon: Users,
                href: "/buyers",
                accent: "text-[#2F75B5] bg-[#D9EAF7]",
              },
              {
                label: "Markets monitored",
                value: "6",
                subtitle: "Across 3 regions",
                icon: Activity,
                href: "/compare",
                accent: "text-[#17365D] bg-slate-100",
              },
              {
                label: "Research reports",
                value: "14",
                subtitle: "2 updated this week",
                icon: FileText,
                href: "/reports",
                accent: "text-[#C69214] bg-[#FEF9E7]",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  href={card.href}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-[#2F75B5]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#667085]">{card.label}</span>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.accent}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="font-mono-tabular mt-3 text-3xl font-bold text-[#17365D]">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#667085]">{card.subtitle}</p>
                </Link>
              );
            })}
          </div>
        )}

        {/* Copilot Recommendation Card */}
        <section
          aria-label="Copilot recommendation"
          className="rounded-xl border border-[#B6D4EC] bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#D9EAF7] px-2.5 py-1 text-xs font-semibold text-[#17365D]">
                  <Sparkles className="h-3.5 w-3.5 text-[#2F75B5]" />
                  <span>Copilot recommendation</span>
                </span>
                <span className="rounded-full border border-[#FDE68A] bg-[#FEF9E7] px-2.5 py-0.5 text-xs font-medium text-[#9A6F09]">
                  Confidence: Medium-high
                </span>
                <span className="text-xs text-[#667085]">
                  Focus: <strong className="text-[#1F2937]">{selectedProduct}</strong>
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#1F2937]">
                Germany and the Netherlands show the strongest combination of market size, recent
                cotton-towel import growth, and existing Pakistani export activity. Verify
                certification requirements before outreach.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#667085]">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#198754]" />
                  Evidence: 12 recent observations (UN Comtrade, PBS, WTO)
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#667085]" />
                  Updated: 2 days ago
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link
                href="/assistant"
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
              >
                Ask why Germany
              </Link>
              <Link
                href="/opportunities?country=Germany"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#102642]"
              >
                <span>View opportunity</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content Grid: Left 8 cols (Table + Chart) / Right 4 cols (Market Signals) */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Top Export Opportunities Table */}
            {simulatingLoad ? (
              <SkeletonTable rows={4} />
            ) : (
              <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4">
                  <div>
                    <h2 className="text-base font-semibold text-[#17365D]">
                      Top export opportunities
                    </h2>
                    <p className="text-xs text-[#667085]">
                      Ranked by weighted market demand, growth, Pakistan fit, and tariff access
                    </p>
                  </div>
                  <Link
                    href="/opportunities"
                    className="text-xs font-semibold text-[#2F75B5] hover:underline"
                  >
                    Open full finder →
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="border-b border-slate-200 bg-[#F5F7FA] text-xs text-[#667085]">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Country</th>
                        <th className="px-4 py-3 font-semibold">Product</th>
                        <th className="px-4 py-3 font-semibold">Opportunity score</th>
                        <th className="px-4 py-3 font-semibold">Import growth</th>
                        <th className="px-4 py-3 font-semibold">Pakistan fit</th>
                        <th className="px-4 py-3 font-semibold">Access</th>
                        <th className="px-4 py-3 font-semibold">Confidence</th>
                        <th className="px-4 py-3 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {topFourRows.map((row) => (
                        <tr key={row.id} className="hover:bg-[#F5F7FA]/60">
                          <td className="px-4 py-3 font-semibold text-[#1F2937]">
                            <span className="mr-1.5">{row.flag}</span>
                            {row.country}
                          </td>
                          <td className="px-4 py-3 text-xs text-[#667085]">{row.product}</td>
                          <td className="px-4 py-3">
                            <span className="font-mono-tabular inline-flex items-center rounded bg-[#D9EAF7] px-2 py-0.5 text-xs font-bold text-[#17365D]">
                              {row.opportunityScore}/100
                            </span>
                          </td>
                          <td className="font-mono-tabular px-4 py-3 text-xs font-semibold text-[#198754]">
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
                          <td className="px-4 py-3 text-right">
                            <Link
                              href={`/opportunities?country=${encodeURIComponent(row.country)}`}
                              className="inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#17365D] hover:border-[#2F75B5] hover:text-[#2F75B5]"
                            >
                              View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-slate-100 px-5 py-2.5 text-[11px] text-[#667085]">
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
                    <TrendingUp className="h-4 w-4 text-[#2F75B5]" />
                    <h2 className="text-base font-semibold text-[#17365D]">Export demand trend</h2>
                  </div>
                  <p className="mt-0.5 text-xs text-[#667085]">
                    {timeframe === "12m"
                      ? `Monthly demand index & Pakistan shipped volume (MT) for ${activeMarketForChart.country}`
                      : `Annual total imports vs Pakistan exports ($M USD) for ${activeMarketForChart.country}`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 bg-[#F5F7FA] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setTimeframe("12m")}
                      className={`rounded-md px-2.5 py-1 font-medium ${
                        timeframe === "12m"
                          ? "bg-white text-[#17365D] shadow-2xs"
                          : "text-[#667085]"
                      }`}
                    >
                      Last 12 months
                    </button>
                    <button
                      type="button"
                      onClick={() => setTimeframe("3y")}
                      className={`rounded-md px-2.5 py-1 font-medium ${
                        timeframe === "3y"
                          ? "bg-white text-[#17365D] shadow-2xs"
                          : "text-[#667085]"
                      }`}
                    >
                      Last 3 years
                    </button>
                  </div>

                  <select
                    aria-label="Filter chart by product"
                    value={chartProduct}
                    onChange={(e) => setChartProduct(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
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
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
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
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#667085" }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#667085" }} />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11, fill: "#667085" }}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: "12px",
                        borderRadius: "8px",
                        borderColor: "#E2E8F0",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="demandIndex"
                      name={timeframe === "12m" ? "Import Demand Index" : "Total Market Imports ($M)"}
                      stroke="#17365D"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                    />
                    <Line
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
                <h2 className="text-base font-semibold text-[#17365D]">Recent market signals</h2>
                <span className="rounded-full bg-[#F5F7FA] px-2 py-0.5 text-[11px] font-medium text-[#667085]">
                  4 active
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {MARKET_SIGNALS.map((signal) => {
                  const dotColor =
                    signal.tone === "amber"
                      ? "bg-[#C69214]"
                      : signal.tone === "green"
                      ? "bg-[#198754]"
                      : signal.tone === "red"
                      ? "bg-[#B42318]"
                      : "bg-[#2F75B5]";
                  return (
                    <Link
                      key={signal.id}
                      href={signal.link}
                      className="block rounded-xl border border-slate-200 bg-[#F5F7FA]/60 p-3.5 transition-colors hover:border-[#2F75B5] hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#667085]">
                          <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                          {signal.type}
                        </span>
                        <span className="text-[11px] text-[#667085]">{signal.date}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#1F2937]">{signal.text}</p>
                      <p className="mt-1 text-xs text-[#667085]">{signal.detail}</p>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Quick Compliance & FX Snapshot */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-[#C69214]" />
                <h3 className="text-sm font-semibold text-[#17365D]">
                  Export readiness reminder
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                FOB comparisons use <span className="font-mono-tabular font-semibold text-[#1F2937]">PKR 278.4 / USD</span> indicative
                reference. Verify <TradeTermTooltip term="EU GSP+" /> <TradeTermTooltip term="REX" />{" "}
                registration and <TradeTermTooltip term="OEKO-TEX" /> certificate validity before
                confirming German retail offers.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/buyers"
                  className="rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#17365D] hover:bg-[#D9EAF7]"
                >
                  Find buyers
                </Link>
                <Link
                  href="/reports"
                  className="rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#17365D] hover:bg-[#D9EAF7]"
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
