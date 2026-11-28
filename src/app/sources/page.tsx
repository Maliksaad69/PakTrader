"use client";

import React, { useState } from "react";
import { Database, ExternalLink, ShieldCheck, Lock, Info } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ConfidenceBadge, FreshnessBadge } from "@/components/ui/Badges";
import { DATA_SOURCES_LIST } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { FreshnessStatus } from "@/types/trade";

const CATEGORIES = [
  "All",
  "Pakistan official trade statistics",
  "International trade databases",
  "Tariff and market-access sources",
  "Industry reports",
  "Company and buyer sources",
  "User-provided business data",
] as const;

export default function SourcesPage() {
  const { uploadedFiles, companyProfile } = useApp();
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [freshnessFilter, setFreshnessFilter] = useState<FreshnessStatus | "All">("All");

  const combinedSources = [
    ...DATA_SOURCES_LIST,
    ...uploadedFiles.map((f) => ({
      id: f.id,
      name: f.fileName,
      category: "User-provided business data" as const,
      lastUpdated: f.uploadedAt,
      expectedCadence: "User managed",
      coverage: `${f.category} (${f.sizeLabel})`,
      reliability: "High" as const,
      freshness: "Fresh" as const,
      permissionNote: f.scopeNote,
      url: "/settings",
      isPrivateUserUpload: true,
    })),
  ];

  const filtered = combinedSources.filter((src) => {
    if (categoryFilter !== "All" && src.category !== categoryFilter) return false;
    if (freshnessFilter !== "All" && src.freshness !== freshnessFilter) return false;
    return true;
  });

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
            Data Sources & Transparency
          </h1>
          <p className="mt-1 text-sm text-[#667085]">
            Inspect source freshness, licensing terms, and statistical coverage behind every Copilot
            recommendation.
          </p>
        </div>

        {/* Source Transparency Message */}
        <div className="flex items-start gap-3 rounded-xl border border-[#B6D4EC] bg-[#D9EAF7]/50 p-4 text-xs text-[#17365D]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2F75B5]" />
          <div>
            <p className="font-semibold">
              Market Copilot separates official statistics, licensed data, public company
              information, user-provided data, and AI interpretation.
            </p>
            <p className="mt-1 text-[#1F2937]">
              Private files uploaded by {companyProfile.companyName} are isolated to your workspace
              and never mixed into public benchmarks.
            </p>
          </div>
        </div>

        {/* Data Freshness Legend */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-semibold text-[#17365D]">Data freshness legend</p>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-3 text-xs">
            <div className="flex items-center gap-2.5 rounded-lg bg-[#F5F7FA] p-2.5">
              <FreshnessBadge status="Fresh" />
              <span className="text-[#667085]">Updated within expected period</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg bg-[#F5F7FA] p-2.5">
              <FreshnessBadge status="Aging" />
              <span className="text-[#667085]">May require verification before outreach</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg bg-[#F5F7FA] p-2.5">
              <FreshnessBadge status="Expired" />
              <span className="text-[#667085]">Not used for current recommendations</span>
            </div>
          </div>
        </section>

        {/* Category & Freshness Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  categoryFilter === cat
                    ? "border-[#17365D] bg-[#17365D] text-white"
                    : "border-slate-200 bg-white text-[#667085] hover:text-[#17365D]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by freshness"
            value={freshnessFilter}
            onChange={(e) => setFreshnessFilter(e.target.value as FreshnessStatus | "All")}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#1F2937]"
          >
            <option value="All">All freshness statuses</option>
            <option value="Fresh">Fresh only</option>
            <option value="Aging">Aging</option>
            <option value="Expired">Expired</option>
          </select>
        </div>

        {/* Source Cards Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((src) => (
            <article
              key={src.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#17365D]">
                      {src.isPrivateUserUpload ? (
                        <Lock className="h-4 w-4 text-[#198754]" />
                      ) : (
                        <Database className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold text-[#2F75B5]">
                        {src.category}
                      </span>
                      <h2 className="text-sm font-bold text-[#17365D]">{src.name}</h2>
                    </div>
                  </div>
                  <FreshnessBadge status={src.freshness} />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#1F2937]">{src.coverage}</p>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#667085]">
                    Last updated:{" "}
                    <strong className="font-mono-tabular text-[#1F2937]">{src.lastUpdated}</strong>{" "}
                    ({src.expectedCadence})
                  </span>
                  <ConfidenceBadge level={src.reliability} showLabel={false} />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#667085]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#198754]" />
                    <span>{src.permissionNote}</span>
                  </span>
                  <a
                    href={src.url}
                    target={src.url.startsWith("http") ? "_blank" : undefined}
                    rel={src.url.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#2F75B5] hover:underline"
                  >
                    <span>View source</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
