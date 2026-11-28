"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  SlidersHorizontal,
  ShieldCheck,
  Users,
  AlertTriangle,
  CheckCircle2,
  LayoutGrid,
  Table as TableIcon,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  AccessBadge,
  ConfidenceBadge,
  FitBadge,
  IllustrativeTag,
  TradeTermTooltip,
} from "@/components/ui/Badges";
import { NoResultsState } from "@/components/ui/States";
import { useApp } from "@/context/AppContext";
import { ConfidenceLevel } from "@/types/trade";

function OpportunitiesContent() {
  const searchParams = useSearchParams();
  const initialCountry = searchParams.get("country") || "Germany";

  const { markets, savedMarketIds, toggleSaveMarket, selectedProduct } = useApp();

  // Search form fields
  const [productQuery, setProductQuery] = useState(selectedProduct || "Cotton Towels");
  const [hsCodeQuery, setHsCodeQuery] = useState("6302");
  const [currentMarket, setCurrentMarket] = useState("United Kingdom");
  const [targetRegion, setTargetRegion] = useState("All");
  const [minMarketSize, setMinMarketSize] = useState<number>(0);
  const [preferredAccess, setPreferredAccess] = useState<string>("All");

  // Left filter panel fields
  const [minGrowth, setMinGrowth] = useState<number>(0);
  const [pakistanHistoryOnly, setPakistanHistoryOnly] = useState(false);
  const [competitionFilter, setCompetitionFilter] = useState("All");
  const [confidenceFilter, setConfidenceFilter] = useState<ConfidenceLevel | "All">("All");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const [selectedMarketId, setSelectedMarketId] = useState<string>(() => {
    const found = markets.find((m) => m.country.toLowerCase() === initialCountry.toLowerCase());
    return found?.id ?? markets[0].id;
  });

  useEffect(() => {
    const paramCountry = searchParams.get("country");
    if (paramCountry) {
      const found = markets.find((m) => m.country.toLowerCase() === paramCountry.toLowerCase());
      if (found) setSelectedMarketId(found.id);
    }
  }, [searchParams, markets]);

  const filteredMarkets = useMemo(() => {
    return markets
      .filter((m) => {
        if (targetRegion !== "All" && m.region !== targetRegion) return false;
        if (m.importValueUsdM < minMarketSize) return false;
        if (preferredAccess !== "All" && m.accessLevel !== preferredAccess) return false;
        if (m.threeYearGrowthPct < minGrowth) return false;
        if (pakistanHistoryOnly && m.pakistanMarketSharePct < 10) return false;
        if (competitionFilter !== "All" && m.competitionLevel !== competitionFilter) return false;
        if (confidenceFilter !== "All" && m.confidence !== confidenceFilter) return false;
        if (
          hsCodeQuery.trim() &&
          !m.hsCode.toLowerCase().includes(hsCodeQuery.trim().toLowerCase())
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.opportunityScore - a.opportunityScore);
  }, [
    markets,
    targetRegion,
    minMarketSize,
    preferredAccess,
    minGrowth,
    pakistanHistoryOnly,
    competitionFilter,
    confidenceFilter,
    hsCodeQuery,
  ]);

  const activeMarket =
    markets.find((m) => m.id === selectedMarketId) ?? filteredMarkets[0] ?? markets[0];

  const resetFilters = () => {
    setProductQuery("Cotton Towels");
    setHsCodeQuery("6302");
    setTargetRegion("All");
    setMinMarketSize(0);
    setPreferredAccess("All");
    setMinGrowth(0);
    setPakistanHistoryOnly(false);
    setCompetitionFilter("All");
    setConfidenceFilter("All");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
                Market Opportunity Finder
              </h1>
              <IllustrativeTag />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Find countries where demand, Pakistan fit, and market access align.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/compare"
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
            >
              Compare selected markets
            </Link>
            <Link
              href={`/buyers?country=${encodeURIComponent(activeMarket.country)}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
            >
              <Users className="h-3.5 w-3.5" />
              <span>Find buyers in {activeMarket.country}</span>
            </Link>
          </div>
        </div>

        {/* Search Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Product name</label>
              <input
                type="text"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">
                <TradeTermTooltip term="HS Code" />
              </label>
              <input
                type="text"
                value={hsCodeQuery}
                onChange={(e) => setHsCodeQuery(e.target.value)}
                placeholder="e.g. 6302"
                className="font-mono-tabular mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">
                Current export market
              </label>
              <input
                type="text"
                value={currentMarket}
                onChange={(e) => setCurrentMarket(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Target region</label>
              <select
                value={targetRegion}
                onChange={(e) => setTargetRegion(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value="All">All regions</option>
                <option value="Europe">Europe</option>
                <option value="Gulf countries">Gulf countries</option>
                <option value="North America">North America</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">
                Min market size ($M)
              </label>
              <select
                value={minMarketSize}
                onChange={(e) => setMinMarketSize(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value={0}>Any market size</option>
                <option value={150}>$150M+</option>
                <option value={250}>$250M+</option>
                <option value={400}>$400M+</option>
              </select>
            </div>
            <div className="flex flex-col justify-between">
              <label className="block text-xs font-semibold text-[#1F2937]">
                Preferred access
              </label>
              <div className="mt-1 flex gap-2">
                <select
                  value={preferredAccess}
                  onChange={(e) => setPreferredAccess(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
                >
                  <option value="All">Any</option>
                  <option value="Good">Good</option>
                  <option value="Moderate">Moderate</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#17365D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Find opportunities</span>
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Results Layout: Left Filter Panel + Main Area + Explanation Panel */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Filter Panel */}
          <aside className="lg:col-span-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17365D]">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-medium text-[#2F75B5] hover:underline"
                >
                  Reset
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">Region</label>
                <select
                  value={targetRegion}
                  onChange={(e) => setTargetRegion(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                >
                  <option value="All">All regions</option>
                  <option value="Europe">Europe</option>
                  <option value="Gulf countries">Gulf countries</option>
                  <option value="North America">North America</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Import value threshold
                </label>
                <select
                  value={minMarketSize}
                  onChange={(e) => setMinMarketSize(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                >
                  <option value={0}>All sizes</option>
                  <option value={150}>$150M+ annual imports</option>
                  <option value={250}>$250M+ annual imports</option>
                  <option value={400}>$400M+ annual imports</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Minimum 3-year growth
                </label>
                <select
                  value={minGrowth}
                  onChange={(e) => setMinGrowth(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                >
                  <option value={0}>Any positive growth</option>
                  <option value={5}>+5.0% or higher</option>
                  <option value={7}>+7.0% or higher</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs font-medium text-[#1F2937]">
                  <input
                    type="checkbox"
                    checked={pakistanHistoryOnly}
                    onChange={(e) => setPakistanHistoryOnly(e.target.checked)}
                    className="rounded border-slate-300 text-[#17365D]"
                  />
                  <span>Pakistan export share ≥ 10%</span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Tariff / access level
                </label>
                <select
                  value={preferredAccess}
                  onChange={(e) => setPreferredAccess(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                >
                  <option value="All">All access levels</option>
                  <option value="Good">Good</option>
                  <option value="Moderate">Moderate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Competition level
                </label>
                <select
                  value={competitionFilter}
                  onChange={(e) => setCompetitionFilter(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                >
                  <option value="All">All competition levels</option>
                  <option value="Low">Low</option>
                  <option value="Moderate">Moderate</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Data confidence
                </label>
                <select
                  value={confidenceFilter}
                  onChange={(e) => setConfidenceFilter(e.target.value as ConfidenceLevel | "All")}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs"
                >
                  <option value="All">All confidence levels</option>
                  <option value="High">High confidence</option>
                  <option value="Medium">Medium confidence</option>
                  <option value="Low">Low confidence</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Main Area */}
          <div className="space-y-6 lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-[#667085]">
                Showing <strong className="text-[#17365D]">{filteredMarkets.length}</strong> ranked
                markets for <strong className="text-[#17365D]">{productQuery}</strong>
              </p>
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                    viewMode === "cards" ? "bg-[#D9EAF7] text-[#17365D]" : "text-[#667085]"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                    viewMode === "table" ? "bg-[#D9EAF7] text-[#17365D]" : "text-[#667085]"
                  }`}
                >
                  <TableIcon className="h-3.5 w-3.5" />
                  Table
                </button>
              </div>
            </div>

            {filteredMarkets.length === 0 ? (
              <NoResultsState query={hsCodeQuery} onReset={resetFilters} />
            ) : viewMode === "cards" ? (
              <div className="space-y-4">
                {filteredMarkets.map((m) => {
                  const isSaved = savedMarketIds.includes(m.id);
                  const isSelected = activeMarket.id === m.id;
                  return (
                    <div
                      key={m.id}
                      className={`rounded-xl border bg-white p-5 shadow-xs transition-colors ${
                        isSelected ? "border-[#2F75B5] ring-1 ring-[#D9EAF7]" : "border-slate-200"
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-xl" aria-hidden="true">
                              {m.flag}
                            </span>
                            <h2 className="text-lg font-bold text-[#17365D]">{m.country}</h2>
                            <span className="font-mono-tabular rounded bg-[#D9EAF7] px-2.5 py-0.5 text-xs font-bold text-[#17365D]">
                              Score: {m.opportunityScore}/100
                            </span>
                            <ConfidenceBadge level={m.confidence} />
                            <AccessBadge level={m.accessLevel} />
                          </div>
                          <p className="mt-1.5 text-xs text-[#667085]">
                            {m.product} · HS {m.hsCode} · Updated {m.lastUpdated} ·{" "}
                            {m.evidenceCount} observations
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleSaveMarket(m.id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                              isSaved
                                ? "border-[#198754] bg-[#ECFDF5] text-[#198754]"
                                : "border-slate-200 bg-white text-[#17365D] hover:bg-slate-50"
                            }`}
                          >
                            {isSaved ? (
                              <BookmarkCheck className="h-3.5 w-3.5" />
                            ) : (
                              <Bookmark className="h-3.5 w-3.5" />
                            )}
                            <span>{isSaved ? "Saved market" : "Save market"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedMarketId(m.id)}
                            className="rounded-lg bg-[#17365D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#102642]"
                          >
                            View full analysis
                          </button>
                        </div>
                      </div>

                      {/* Key Metrics Row */}
                      <div className="mt-4 grid gap-3 rounded-lg bg-[#F5F7FA] p-3.5 sm:grid-cols-4">
                        <div>
                          <span className="block text-[11px] text-[#667085]">Import value</span>
                          <span className="font-mono-tabular text-sm font-bold text-[#1F2937]">
                            ${m.importValueUsdM.toFixed(1)}M
                          </span>
                        </div>
                        <div>
                          <span className="block text-[11px] text-[#667085]">3-year growth</span>
                          <span className="font-mono-tabular text-sm font-bold text-[#198754]">
                            +{m.threeYearGrowthPct}%
                          </span>
                        </div>
                        <div>
                          <span className="block text-[11px] text-[#667085]">
                            Pakistan export value
                          </span>
                          <span className="font-mono-tabular text-sm font-bold text-[#17365D]">
                            ${m.pakistanExportUsdM}M{" "}
                            <span className="text-[11px] font-normal text-[#667085]">
                              (PKR {m.pakistanExportPkrB}B)
                            </span>
                          </span>
                        </div>
                        <div>
                          <span className="block text-[11px] text-[#667085]">Top competitors</span>
                          <span className="text-xs font-medium text-[#1F2937]">
                            {m.topCompetitors.map((c) => `${c.country} ${c.sharePct}%`).join(" · ")}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-xs text-[#667085]">
                        <strong className="text-[#1F2937]">Score explanation:</strong>{" "}
                        {m.scoreExplanation.slice(0, 2).join("; ")}.
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
                <table className="w-full min-w-[760px] text-left text-xs">
                  <thead className="border-b border-slate-200 bg-[#F5F7FA] text-[#667085]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Country</th>
                      <th className="px-4 py-3 font-semibold">Score</th>
                      <th className="px-4 py-3 font-semibold">Import value</th>
                      <th className="px-4 py-3 font-semibold">3Y Growth</th>
                      <th className="px-4 py-3 font-semibold">PK Export</th>
                      <th className="px-4 py-3 font-semibold">Access</th>
                      <th className="px-4 py-3 font-semibold">Confidence</th>
                      <th className="px-4 py-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMarkets.map((m) => (
                      <tr key={m.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-[#17365D]">
                          {m.flag} {m.country}
                        </td>
                        <td className="font-mono-tabular px-4 py-3 font-bold">
                          {m.opportunityScore}/100
                        </td>
                        <td className="font-mono-tabular px-4 py-3">${m.importValueUsdM}M</td>
                        <td className="font-mono-tabular px-4 py-3 font-semibold text-[#198754]">
                          +{m.threeYearGrowthPct}%
                        </td>
                        <td className="font-mono-tabular px-4 py-3">${m.pakistanExportUsdM}M</td>
                        <td className="px-4 py-3">
                          <AccessBadge level={m.accessLevel} />
                        </td>
                        <td className="px-4 py-3">
                          <ConfidenceBadge level={m.confidence} showLabel={false} />
                        </td>
                        <td className="px-4 py-3 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => setSelectedMarketId(m.id)}
                            className="font-semibold text-[#2F75B5] hover:underline"
                          >
                            Explain
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSaveMarket(m.id)}
                            className="font-semibold text-[#17365D] hover:underline"
                          >
                            {savedMarketIds.includes(m.id) ? "Saved" : "Save"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Score Explanation & Full Analysis Panel */}
            <section
              aria-label="Opportunity score explanation"
              className="rounded-xl border border-[#B6D4EC] bg-white p-6 shadow-xs"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{activeMarket.flag}</span>
                    <h2 className="text-lg font-bold text-[#17365D]">
                      Why {activeMarket.country} ranks{" "}
                      {activeMarket.opportunityScore >= 80 ? "highly" : `at ${activeMarket.opportunityScore}/100`}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-[#667085]">
                    Transparent scoring methodology — never an unexplained AI score
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/buyers?country=${encodeURIComponent(activeMarket.country)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>Find buyers</span>
                  </Link>
                  <Link
                    href="/assistant"
                    className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
                  >
                    Ask Copilot about {activeMarket.country}
                  </Link>
                </div>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12">
                {/* Bullet Explanation + Weighted Factors */}
                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <h3 className="text-xs font-semibold text-[#17365D]">Key drivers</h3>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
                      {activeMarket.scoreExplanation.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#198754]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-[#17365D]">
                      Score calculation breakdown ({activeMarket.opportunityScore}/100)
                    </h3>
                    <div className="mt-2.5 space-y-2.5">
                      {activeMarket.scoreFactors.map((factor) => {
                        const pct = Math.round((factor.score / factor.maxScore) * 100);
                        return (
                          <div key={factor.label} className="rounded-lg bg-[#F5F7FA] p-2.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-[#1F2937]">
                                {factor.label}{" "}
                                <span className="font-normal text-[#667085]">
                                  ({factor.weightPct}% weight)
                                </span>
                              </span>
                              <span className="font-mono-tabular font-bold text-[#17365D]">
                                {factor.score}/{factor.maxScore}
                              </span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                              <div
                                className="h-full rounded-full bg-[#2F75B5]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <p className="mt-1 text-[11px] text-[#667085]">{factor.rationale}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Market Access, Limitations, Sources */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#17365D]">
                        Tariff & Market Access
                      </span>
                      <FitBadge level={activeMarket.pakistanFit} />
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[#1F2937]">
                      {activeMarket.tariffIndicator}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#667085]">
                      {activeMarket.accessNotes.map((note) => (
                        <li key={note}>• {note}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#FDE68A] bg-[#FEF9E7] p-4 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-[#9A6F09]">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Data limitations</span>
                    </div>
                    <p className="mt-1 text-[#9A6F09]">{activeMarket.dataLimitations}</p>
                    <p className="mt-2 font-semibold text-[#1F2937]">Suggested validation step:</p>
                    <p className="mt-0.5 text-[#1F2937]">{activeMarket.suggestedValidationStep}</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-[#17365D]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#198754]" />
                      <span>Verified Sources & Dates</span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {activeMarket.sources.map((src) => (
                        <div
                          key={src.name}
                          className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-0"
                        >
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#2F75B5] hover:underline"
                          >
                            <span>{src.name}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <span className="font-mono-tabular text-[11px] text-[#667085]">
                            {src.collectedDate}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function OpportunitiesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[#667085]">Loading opportunities...</div>}>
      <OpportunitiesContent />
    </Suspense>
  );
}
