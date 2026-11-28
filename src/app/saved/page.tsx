"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Users, Sparkles, Trash2, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AccessBadge, ConfidenceBadge, IllustrativeTag } from "@/components/ui/Badges";
import { EmptyState } from "@/components/ui/States";
import { useApp } from "@/context/AppContext";

export default function SavedPage() {
  const router = useRouter();
  const {
    markets,
    savedMarketIds,
    toggleSaveMarket,
    buyers,
    toggleSaveBuyer,
    researchMessages,
    toggleSaveResearchAnswer,
  } = useApp();

  const [activeTab, setActiveTab] = useState<"markets" | "buyers" | "research">("markets");

  const savedMarkets = markets.filter((m) => savedMarketIds.includes(m.id));
  const savedBuyers = buyers.filter((b) => b.status === "Saved" || b.inOutreachList);
  const savedAnswers = researchMessages.filter((m) => m.role === "assistant" && m.saved);

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
                Saved Markets and Buyers
              </h1>
              <IllustrativeTag />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Organize shortlisted countries, illustrative buyer candidates, and saved Copilot
              research answers.
            </p>
          </div>
          <Link
            href="/reports"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
          >
            <span>Compile into report</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("markets")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold ${
              activeTab === "markets"
                ? "bg-[#17365D] text-white"
                : "bg-white text-[#667085] border border-slate-200 hover:text-[#17365D]"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Saved Markets ({savedMarkets.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("buyers")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold ${
              activeTab === "buyers"
                ? "bg-[#17365D] text-white"
                : "bg-white text-[#667085] border border-slate-200 hover:text-[#17365D]"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Saved Buyers & Outreach ({savedBuyers.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("research")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold ${
              activeTab === "research"
                ? "bg-[#17365D] text-white"
                : "bg-white text-[#667085] border border-slate-200 hover:text-[#17365D]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Saved Research Answers ({savedAnswers.length})</span>
          </button>
        </div>

        {activeTab === "markets" && (
          <>
            {savedMarkets.length === 0 ? (
              <EmptyState
                title="No saved markets yet"
                description="Explore Market Opportunity Finder and bookmark target countries to compare them here."
                actionLabel="Open Market Opportunity Finder"
                onAction={() => router.push("/opportunities")}
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {savedMarkets.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-lg font-bold text-[#17365D]">
                          {m.flag} {m.country}
                        </span>
                        <p className="mt-0.5 text-xs text-[#667085]">
                          {m.product} · HS {m.hsCode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSaveMarket(m.id)}
                        aria-label={`Remove ${m.country}`}
                        className="rounded-lg border border-slate-200 p-1.5 text-[#667085] hover:text-[#B42318]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular rounded bg-[#D9EAF7] px-2.5 py-0.5 text-xs font-bold text-[#17365D]">
                        {m.opportunityScore}/100
                      </span>
                      <AccessBadge level={m.accessLevel} />
                      <ConfidenceBadge level={m.confidence} showLabel={false} />
                    </div>

                    <div className="mt-4 flex gap-3 text-xs font-semibold">
                      <Link
                        href={`/opportunities?country=${encodeURIComponent(m.country)}`}
                        className="text-[#2F75B5] hover:underline"
                      >
                        View analysis
                      </Link>
                      <Link
                        href={`/buyers?country=${encodeURIComponent(m.country)}`}
                        className="text-[#17365D] hover:underline"
                      >
                        Find buyers
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "buyers" && (
          <>
            {savedBuyers.length === 0 ? (
              <EmptyState
                title="No saved buyers yet"
                description="Shortlist importers, hospitality buyers, or distributors in Buyer Discovery."
                actionLabel="Open Buyer Discovery"
                onAction={() => router.push("/buyers")}
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {savedBuyers.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <Link
                          href={`/buyers/${b.id}`}
                          className="text-base font-bold text-[#17365D] hover:underline"
                        >
                          {b.companyName}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#667085]">
                          {b.flag} {b.country} · {b.buyerType} · Verified {b.lastVerified}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSaveBuyer(b.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-[#667085] hover:text-[#B42318]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <ConfidenceBadge level={b.confidence} showLabel={false} />
                      <span className="rounded-full bg-[#D9EAF7] px-2.5 py-0.5 text-[11px] font-semibold text-[#17365D]">
                        {b.status}
                      </span>
                      {b.inOutreachList && (
                        <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#198754]">
                          Outreach list
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-xs text-[#667085]">{b.suggestedOutreachAngle}</p>
                    <div className="mt-3">
                      <Link
                        href={`/buyers/${b.id}`}
                        className="text-xs font-semibold text-[#2F75B5] hover:underline"
                      >
                        Open buyer detail & notes →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "research" && (
          <>
            {savedAnswers.length === 0 ? (
              <EmptyState
                title="No saved research answers yet"
                description="Ask a trade question in AI Research Assistant and click Save answer to keep cited briefs here."
                actionLabel="Open AI Research Assistant"
                onAction={() => router.push("/assistant")}
              />
            ) : (
              <div className="space-y-4">
                {savedAnswers.map((ans) => (
                  <div
                    key={ans.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#17365D]">{ans.summaryTitle}</h3>
                        <p className="mt-0.5 text-xs text-[#667085]">{ans.dataDates}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSaveResearchAnswer(ans.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-[#667085] hover:text-[#B42318]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-3 text-sm text-[#1F2937]">{ans.sections?.recommendation}</p>
                    <div className="mt-3 flex items-center justify-between">
                      {ans.confidence && <ConfidenceBadge level={ans.confidence} />}
                      <Link
                        href="/assistant"
                        className="text-xs font-semibold text-[#2F75B5] hover:underline"
                      >
                        View full answer in Assistant →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
