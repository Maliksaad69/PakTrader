"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Info,
  Bookmark,
  BookmarkCheck,
  MessageSquarePlus,
  CheckCircle2,
  Eye,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  ConfidenceBadge,
  FreshnessBadge,
  IllustrativeTag,
  TradeTermTooltip,
} from "@/components/ui/Badges";
import { NoResultsState } from "@/components/ui/States";
import { useApp } from "@/context/AppContext";
import { BuyerLead, ConfidenceLevel, FreshnessStatus } from "@/types/trade";

function BuyersContent() {
  const searchParams = useSearchParams();
  const initialCountry = searchParams.get("country") || "All";

  const { buyers, toggleSaveBuyer, addBuyerNote, markBuyerContacted, selectedProduct } = useApp();

  const [productFilter, setProductFilter] = useState(selectedProduct || "Cotton Towels");
  const [hsFilter, setHsFilter] = useState("6302");
  const [countryFilter, setCountryFilter] = useState(initialCountry);
  const [buyerTypeFilter, setBuyerTypeFilter] = useState("All");
  const [sizeFilter, setSizeFilter] = useState("All");
  const [freshnessFilter, setFreshnessFilter] = useState<FreshnessStatus | "All">("All");
  const [confidenceFilter, setConfidenceFilter] = useState<ConfidenceLevel | "All">("All");

  const [expandedMobileIds, setExpandedMobileIds] = useState<string[]>([buyers[0]?.id ?? ""]);
  const [noteModalBuyer, setNoteModalBuyer] = useState<BuyerLead | null>(null);
  const [noteDraft, setNoteDraft] = useState("");

  useEffect(() => {
    const paramCountry = searchParams.get("country");
    if (paramCountry) setCountryFilter(paramCountry);
  }, [searchParams]);

  const filteredBuyers = useMemo(() => {
    return buyers.filter((b) => {
      if (countryFilter !== "All" && b.country.toLowerCase() !== countryFilter.toLowerCase()) {
        return false;
      }
      if (buyerTypeFilter !== "All" && b.buyerType !== buyerTypeFilter) return false;
      if (sizeFilter !== "All" && b.companySize !== sizeFilter) return false;
      if (freshnessFilter !== "All" && b.evidenceFreshness !== freshnessFilter) return false;
      if (confidenceFilter !== "All" && b.confidence !== confidenceFilter) return false;
      if (hsFilter.trim() && !b.hsFocus.some((h) => h.includes(hsFilter.trim()))) return false;
      return true;
    });
  }, [
    buyers,
    countryFilter,
    buyerTypeFilter,
    sizeFilter,
    freshnessFilter,
    confidenceFilter,
    hsFilter,
  ]);

  const resetFilters = () => {
    setProductFilter("Cotton Towels");
    setHsFilter("6302");
    setCountryFilter("All");
    setBuyerTypeFilter("All");
    setSizeFilter("All");
    setFreshnessFilter("All");
    setConfidenceFilter("All");
  };

  const toggleMobileExpand = (id: string) => {
    setExpandedMobileIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const statusBadgeStyle = (status: BuyerLead["status"]) => {
    switch (status) {
      case "Saved":
        return "bg-[#D9EAF7] text-[#17365D]";
      case "Contacted":
        return "bg-[#ECFDF5] text-[#198754]";
      case "Researching":
        return "bg-[#FEF9E7] text-[#9A6F09]";
      case "Outreach List":
        return "bg-indigo-50 text-indigo-700";
      default:
        return "bg-slate-100 text-[#667085]";
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
                International Buyer Discovery
              </h1>
              <IllustrativeTag label="Illustrative example profiles" />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Find and organize relevant importers, distributors, retailers, and sourcing companies.
            </p>
          </div>
          <Link
            href="/saved"
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
          >
            View saved buyers & outreach list
          </Link>
        </div>

        {/* Search Controls */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Product</label>
              <input
                type="text"
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">
                <TradeTermTooltip term="HS Code" />
              </label>
              <input
                type="text"
                value={hsFilter}
                onChange={(e) => setHsFilter(e.target.value)}
                className="font-mono-tabular mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Country</label>
              <select
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value="All">All countries</option>
                <option value="Germany">Germany</option>
                <option value="Netherlands">Netherlands</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Buyer type</label>
              <select
                value={buyerTypeFilter}
                onChange={(e) => setBuyerTypeFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value="All">All buyer types</option>
                <option value="Importer">Importer</option>
                <option value="Distributor">Distributor</option>
                <option value="Wholesaler">Wholesaler</option>
                <option value="Retailer Sourcing">Retailer Sourcing</option>
                <option value="Hospitality Importer">Hospitality Importer</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Company size</label>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value="All">All company sizes</option>
                <option value="SME (20-100)">SME (20-100)</option>
                <option value="Mid-market (100-500)">Mid-market (100-500)</option>
                <option value="Enterprise (500+)">Enterprise (500+)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">
                Evidence freshness
              </label>
              <select
                value={freshnessFilter}
                onChange={(e) => setFreshnessFilter(e.target.value as FreshnessStatus | "All")}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value="All">Any freshness</option>
                <option value="Fresh">Fresh</option>
                <option value="Aging">Aging</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Confidence level</label>
              <select
                value={confidenceFilter}
                onChange={(e) => setConfidenceFilter(e.target.value as ConfidenceLevel | "All")}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
              >
                <option value="All">All confidence levels</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Find buyers</span>
              </button>
            </div>
          </div>
        </form>

        {/* Mandatory Information Banner */}
        <div className="flex items-start gap-3 rounded-xl border border-[#B6D4EC] bg-[#D9EAF7]/50 px-4 py-3 text-xs text-[#17365D]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2F75B5]" />
          <p>
            <strong>Buyer candidates are ranked by product relevance and evidence.</strong> A lead is
            not a guarantee that the company is currently buying. Mock company entries below are
            clearly marked as illustrative examples for demonstration.
          </p>
        </div>

        {filteredBuyers.length === 0 ? (
          <NoResultsState query={countryFilter !== "All" ? countryFilter : hsFilter} onReset={resetFilters} />
        ) : (
          <>
            {/* Desktop & Tablet Table */}
            <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs md:block">
              <table className="w-full min-w-[920px] text-left text-xs">
                <thead className="border-b border-slate-200 bg-[#F5F7FA] text-[#667085]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Company</th>
                    <th className="px-4 py-3 font-semibold">Country</th>
                    <th className="px-4 py-3 font-semibold">Buyer type</th>
                    <th className="px-4 py-3 font-semibold">Product relevance</th>
                    <th className="px-4 py-3 font-semibold">Evidence</th>
                    <th className="px-4 py-3 font-semibold">Last verified</th>
                    <th className="px-4 py-3 font-semibold">Confidence</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBuyers.map((buyer) => (
                    <tr key={buyer.id} className="hover:bg-[#F5F7FA]/60">
                      <td className="px-4 py-3.5">
                        <Link
                          href={`/buyers/${buyer.id}`}
                          className="font-semibold text-[#17365D] hover:text-[#2F75B5] hover:underline"
                        >
                          {buyer.companyName}
                        </Link>
                        <div className="mt-0.5 flex items-center gap-1.5">
                          <span className="text-[11px] text-[#667085]">{buyer.city}</span>
                          <span className="rounded border border-slate-200 bg-slate-50 px-1 py-0.2 text-[10px] text-[#667085]">
                            Illustrative
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#1F2937]">
                        {buyer.flag} {buyer.country}
                      </td>
                      <td className="px-4 py-3.5 text-[#667085]">{buyer.buyerType}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`font-semibold ${
                            buyer.productRelevance === "High" ? "text-[#198754]" : "text-[#9A6F09]"
                          }`}
                        >
                          {buyer.productRelevance} ({buyer.relevanceScore}%)
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[#1F2937]">
                        <div>{buyer.evidenceSummary}</div>
                        <div className="mt-1">
                          <FreshnessBadge status={buyer.evidenceFreshness} />
                        </div>
                      </td>
                      <td className="font-mono-tabular px-4 py-3.5 text-[#667085]">
                        {buyer.lastVerified}
                      </td>
                      <td className="px-4 py-3.5">
                        <ConfidenceBadge level={buyer.confidence} showLabel={false} />
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeStyle(
                            buyer.status
                          )}`}
                        >
                          {buyer.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/buyers/${buyer.id}`}
                            title="View details"
                            className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-[#17365D] hover:bg-slate-50"
                          >
                            <Eye className="h-3 w-3" />
                            <span>View</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleSaveBuyer(buyer.id)}
                            title="Save buyer"
                            className={`rounded border p-1 ${
                              buyer.status === "Saved"
                                ? "border-[#198754] bg-[#ECFDF5] text-[#198754]"
                                : "border-slate-200 bg-white text-[#667085] hover:text-[#17365D]"
                            }`}
                          >
                            {buyer.status === "Saved" ? (
                              <BookmarkCheck className="h-3.5 w-3.5" />
                            ) : (
                              <Bookmark className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setNoteModalBuyer(buyer);
                              setNoteDraft("");
                            }}
                            title="Add note"
                            className="rounded border border-slate-200 bg-white p-1 text-[#667085] hover:text-[#17365D]"
                          >
                            <MessageSquarePlus className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => markBuyerContacted(buyer.id)}
                            title="Mark contacted"
                            className="rounded border border-slate-200 bg-white p-1 text-[#667085] hover:text-[#198754]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Expandable Cards */}
            <div className="space-y-3 md:hidden">
              {filteredBuyers.map((buyer) => {
                const expanded = expandedMobileIds.includes(buyer.id);
                return (
                  <div
                    key={buyer.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/buyers/${buyer.id}`}
                          className="text-sm font-bold text-[#17365D]"
                        >
                          {buyer.companyName}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#667085]">
                          {buyer.flag} {buyer.country} · {buyer.buyerType}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleMobileExpand(buyer.id)}
                        aria-label="Toggle buyer details"
                        className="rounded-lg border border-slate-200 p-1.5 text-[#667085]"
                      >
                        {expanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <ConfidenceBadge level={buyer.confidence} showLabel={false} />
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusBadgeStyle(
                          buyer.status
                        )}`}
                      >
                        {buyer.status}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#667085]">
                        Verified {buyer.lastVerified}
                      </span>
                    </div>

                    {expanded && (
                      <div className="mt-3 space-y-2.5 border-t border-slate-100 pt-3 text-xs">
                        <p className="text-[#667085]">
                          <strong className="text-[#1F2937]">Relevance:</strong>{" "}
                          {buyer.productRelevance} ({buyer.relevanceScore}%)
                        </p>
                        <p className="text-[#667085]">
                          <strong className="text-[#1F2937]">Evidence:</strong>{" "}
                          {buyer.evidenceSummary}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <Link
                            href={`/buyers/${buyer.id}`}
                            className="rounded-lg bg-[#17365D] px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            View details
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleSaveBuyer(buyer.id)}
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#17365D]"
                          >
                            {buyer.status === "Saved" ? "Saved" : "Save"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setNoteModalBuyer(buyer);
                              setNoteDraft("");
                            }}
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#17365D]"
                          >
                            Add note
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Quick Add Note Modal */}
        {noteModalBuyer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-[#17365D]">
                  Add research note — {noteModalBuyer.companyName}
                </h3>
                <button
                  type="button"
                  onClick={() => setNoteModalBuyer(null)}
                  className="rounded p-1 text-[#667085] hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <textarea
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="e.g., Verify BSCI audit compatibility and target 500 GSM quote..."
                className="mt-3 w-full rounded-lg border border-slate-300 p-3 text-xs focus:border-[#2F75B5] focus:outline-none"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNoteModalBuyer(null)}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#667085]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addBuyerNote(noteModalBuyer.id, noteDraft);
                    setNoteModalBuyer(null);
                  }}
                  className="rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
                >
                  Save note
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function BuyersPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[#667085]">Loading buyer discovery...</div>}>
      <BuyersContent />
    </Suspense>
  );
}
