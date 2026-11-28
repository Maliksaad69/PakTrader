"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ExternalLink, ShieldCheck, AlertTriangle, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AccessBadge, ConfidenceBadge, IllustrativeTag } from "@/components/ui/Badges";
import { useApp } from "@/context/AppContext";

const SERIES_COLORS = ["#17365D", "#2F75B5", "#198754", "#C69214"];

export default function ComparePage() {
  const { markets } = useApp();
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "de-towels",
    "nl-home-textiles",
    "uk-bed-linen",
    "sa-towels",
  ]);

  const toggleCountry = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedMarkets = useMemo(
    () => markets.filter((m) => selectedIds.includes(m.id)),
    [markets, selectedIds]
  );

  const barData = useMemo(
    () =>
      selectedMarkets.map((m) => ({
        country: m.country,
        importMarket: m.importValueUsdM,
        pakistanExport: m.pakistanExportUsdM,
      })),
    [selectedMarkets]
  );

  const growthLineData = useMemo(() => {
    const years = ["2022", "2023", "2024", "2025"];
    return years.map((yr, idx) => {
      const point: Record<string, string | number> = { year: yr };
      selectedMarkets.forEach((m) => {
        point[m.country] = m.yearlyTrend[idx]?.totalImportsUsdM ?? 0;
      });
      return point;
    });
  }, [selectedMarkets]);

  const radarData = useMemo(() => {
    const axes = [
      { key: "demandSize", label: "Demand Size" },
      { key: "growthMomentum", label: "Growth" },
      { key: "pakistanFit", label: "Pakistan Fit" },
      { key: "marketAccess", label: "Market Access" },
      { key: "priceRealization", label: "Unit Price" },
    ] as const;

    return axes.map((axis) => {
      const entry: Record<string, string | number> = { metric: axis.label };
      selectedMarkets.forEach((m) => {
        entry[m.country] = m.radarScores[axis.key];
      });
      return entry;
    });
  }, [selectedMarkets]);

  const bestMarket = useMemo(() => {
    return [...selectedMarkets].sort((a, b) => b.opportunityScore - a.opportunityScore)[0];
  }, [selectedMarkets]);

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
                Country Comparison
              </h1>
              <IllustrativeTag />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Select up to four export destinations to benchmark demand, tariff access, competitors,
              and unit pricing.
            </p>
          </div>
          <Link
            href="/reports"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
          >
            <span>Generate comparison report</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Country Selector Chips */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#17365D]">
              Selected countries ({selectedMarkets.length}/4 max):
            </span>
            <span className="text-[11px] text-[#667085]">
              Click any country to add or swap in comparison
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {markets.map((m) => {
              const active = selectedIds.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleCountry(m.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#17365D] bg-[#17365D] text-white"
                      : "border-slate-200 bg-[#F5F7FA] text-[#1F2937] hover:bg-slate-100"
                  }`}
                >
                  <span>{m.flag}</span>
                  <span>{m.country}</span>
                  <span className="font-mono-tabular opacity-80">({m.opportunityScore})</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Comparison Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {selectedMarkets.map((m, idx) => (
            <div
              key={m.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              style={{ borderTopWidth: "4px", borderTopColor: SERIES_COLORS[idx] }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-[#17365D]">
                    {m.flag} {m.country}
                  </span>
                  <span className="font-mono-tabular rounded bg-[#D9EAF7] px-2 py-0.5 text-xs font-bold text-[#17365D]">
                    {m.opportunityScore}/100
                  </span>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Market size</dt>
                    <dd className="font-mono-tabular font-semibold">${m.importValueUsdM}M</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Import growth (3Y)</dt>
                    <dd className="font-mono-tabular font-semibold text-[#198754]">
                      +{m.threeYearGrowthPct}%
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Pakistan export</dt>
                    <dd className="font-mono-tabular font-semibold">
                      ${m.pakistanExportUsdM}M (PKR {m.pakistanExportPkrB}B)
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Pakistan share</dt>
                    <dd className="font-mono-tabular font-semibold">{m.pakistanMarketSharePct}%</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Avg unit value</dt>
                    <dd className="font-mono-tabular font-semibold">${m.avgUnitValueUsdKg}/kg</dd>
                  </div>
                  <div className="border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Top competitors</dt>
                    <dd className="mt-0.5 font-medium text-[#1F2937]">
                      {m.topCompetitors.map((c) => `${c.country} (${c.sharePct}%)`).join(", ")}
                    </dd>
                  </div>
                  <div className="border-b border-slate-100 pb-1.5">
                    <dt className="text-[#667085]">Tariff indicator</dt>
                    <dd className="mt-0.5 font-semibold text-[#17365D]">{m.tariffIndicator}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <AccessBadge level={m.accessLevel} />
                  <ConfidenceBadge level={m.confidence} showLabel={false} />
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-[#667085]">
                  {m.accessNotes[0]}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bar Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
            <h2 className="text-sm font-semibold text-[#17365D]">
              Market size vs Pakistan exports ($M)
            </h2>
            <p className="text-[11px] text-[#667085]">Source: UN Comtrade & PBS (2025)</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="country" tick={{ fontSize: 11, fill: "#667085" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#667085" }} />
                  <Tooltip contentStyle={{ fontSize: "12px", borderRadius: "8px" }} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="importMarket" name="Total Imports ($M)" fill="#17365D" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pakistanExport" name="Pakistan ($M)" fill="#2F75B5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
            <h2 className="text-sm font-semibold text-[#17365D]">
              Import market trajectory (2022–2025)
            </h2>
            <p className="text-[11px] text-[#667085]">Total annual imports ($M USD)</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthLineData} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#667085" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#667085" }} />
                  <Tooltip contentStyle={{ fontSize: "12px", borderRadius: "8px" }} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  {selectedMarkets.map((m, idx) => (
                    <Line
                      key={m.id}
                      type="monotone"
                      dataKey={m.country}
                      stroke={SERIES_COLORS[idx]}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
            <h2 className="text-sm font-semibold text-[#17365D]">
              5-dimension attractiveness radar
            </h2>
            <p className="text-[11px] text-[#667085]">Normalized 0–100 index across criteria</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "#667085" }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
                  {selectedMarkets.map((m, idx) => (
                    <Radar
                      key={m.id}
                      name={m.country}
                      dataKey={m.country}
                      stroke={SERIES_COLORS[idx]}
                      fill={SERIES_COLORS[idx]}
                      fillOpacity={0.12}
                    />
                  ))}
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Tooltip contentStyle={{ fontSize: "12px", borderRadius: "8px" }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Final Recommendation Panel */}
        {bestMarket && (
          <section className="rounded-xl border border-[#B6D4EC] bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#198754]" />
                <h2 className="text-base font-bold text-[#17365D]">
                  Best first market to investigate
                </h2>
              </div>
              <ConfidenceBadge level={bestMarket.confidence} />
            </div>

            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-semibold text-[#667085]">Recommended country</p>
                <p className="mt-1 text-lg font-bold text-[#17365D]">
                  {bestMarket.flag} {bestMarket.country} ({bestMarket.opportunityScore}/100)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#667085]">Reason</p>
                <p className="mt-1 text-xs leading-relaxed text-[#1F2937]">
                  {bestMarket.scoreExplanation[0]}. {bestMarket.scoreExplanation[1]}.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#667085]">Key risk</p>
                <p className="mt-1 flex items-start gap-1.5 text-xs text-[#9A6F09]">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{bestMarket.dataLimitations}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#667085]">Next step</p>
                <p className="mt-1 text-xs text-[#1F2937]">{bestMarket.suggestedValidationStep}</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {bestMarket.sources.map((src) => (
                    <a
                      key={src.name}
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2F75B5] hover:underline"
                    >
                      <span>{src.name}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
