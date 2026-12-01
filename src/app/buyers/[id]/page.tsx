"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Globe,
  Bookmark,
  BookmarkCheck,
  ListPlus,
  Download,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  MessageSquare,
  Clock,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ConfidenceBadge, FreshnessBadge, IllustrativeTag } from "@/components/ui/Badges";
import { EmptyState } from "@/components/ui/States";
import { useApp } from "@/context/AppContext";

export default function BuyerDetailPage() {
  const params = useParams<{ id: string }>();
  const {
    buyers,
    toggleSaveBuyer,
    toggleOutreachList,
    addBuyerNote,
    markBuyerContacted,
    showToast,
  } = useApp();

  const [noteInput, setNoteInput] = useState("");
  const buyer = buyers.find((b) => b.id === params.id);

  if (!buyer) {
    return (
      <AppShell>
        <div className="mx-auto max-w-4xl py-10">
          <EmptyState
            title="Buyer profile not found"
            description="The requested illustrative buyer record does not exist or has been removed."
            actionLabel="Back to Buyer Discovery"
            onAction={() => {
              window.location.href = "/buyers";
            }}
          />
        </div>
      </AppShell>
    );
  }

  const handleExportProfile = () => {
    const blob = new Blob([JSON.stringify(buyer, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${buyer.id}-profile.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Buyer profile exported", `${buyer.companyName} summary downloaded.`);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Back link */}
        <div>
          <Link
            href="/buyers"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Buyer Discovery</span>
          </Link>
        </div>

        {/* Warning Banner */}
        <div className="flex items-start gap-3 rounded-xl border border-[#FDE68A] bg-[#FEF9E7] px-4 py-3 text-xs text-[#9A6F09]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Pre-outreach warning:</strong> Verify current buying activity and contact
            details before sending commercial outreach. This profile is an illustrative example built
            from public directory signals.
          </p>
        </div>

        {/* Header Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">

                <h1 className="text-2xl font-bold text-navy">{buyer.companyName}</h1>
                <IllustrativeTag label="Illustrative example" />
                <ConfidenceBadge level={buyer.confidence} />
                <FreshnessBadge status={buyer.evidenceFreshness} />
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span>
                  {buyer.city}, {buyer.country}
                </span>
                <span>•</span>
                <span>{buyer.buyerType}</span>
                <span>•</span>
                <span>{buyer.companySize}</span>
                <span>•</span>
                <a
                  href={buyer.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-blue hover:underline"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{buyer.website.replace("https://", "")}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {buyer.productCategories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-md border border-slate-200 bg-bg px-2.5 py-1 text-xs font-medium text-text"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleSaveBuyer(buyer.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                  buyer.status === "Saved"
                    ? "border-green bg-[#ECFDF5] text-green"
                    : "border-slate-200 bg-white text-navy hover:bg-slate-50"
                }`}
              >
                {buyer.status === "Saved" ? (
                  <BookmarkCheck className="h-3.5 w-3.5" />
                ) : (
                  <Bookmark className="h-3.5 w-3.5" />
                )}
                <span>{buyer.status === "Saved" ? "Saved buyer" : "Save buyer"}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleOutreachList(buyer.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                  buyer.inOutreachList
                    ? "border-blue bg-light-blue text-navy"
                    : "border-slate-200 bg-white text-navy hover:bg-slate-50"
                }`}
              >
                <ListPlus className="h-3.5 w-3.5" />
                <span>{buyer.inOutreachList ? "In outreach list" : "Add to outreach list"}</span>
              </button>

              <button
                type="button"
                onClick={handleExportProfile}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export profile</span>
              </button>

              <button
                type="button"
                onClick={() => markBuyerContacted(buyer.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-dark"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{buyer.status === "Contacted" ? "Contacted" : "Mark contacted"}</span>
              </button>
            </div>
          </div>

          {/* Scores Bar */}
          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">
            <div className="rounded-lg bg-bg p-3.5">
              <span className="text-[11px] font-medium text-muted">Relevance score</span>
              <p className="font-mono-tabular mt-1 text-xl font-bold text-navy">
                {buyer.relevanceScore}/100{" "}
                <span className="text-xs font-semibold text-green">
                  ({buyer.productRelevance})
                </span>
              </p>
            </div>
            <div className="rounded-lg bg-bg p-3.5">
              <span className="text-[11px] font-medium text-muted">Confidence score</span>
              <p className="font-mono-tabular mt-1 text-xl font-bold text-navy">
                {buyer.confidenceScore}/100{" "}
                <span className="text-xs font-semibold text-muted">({buyer.confidence})</span>
              </p>
            </div>
            <div className="rounded-lg bg-bg p-3.5">
              <span className="text-[11px] font-medium text-muted">Last verified</span>
              <p className="font-mono-tabular mt-1 text-base font-bold text-text">
                {buyer.lastVerified}
              </p>
            </div>
            <div className="rounded-lg bg-bg p-3.5">
              <span className="text-[11px] font-medium text-muted">Current status</span>
              <p className="mt-1 text-base font-bold text-blue">{buyer.status}</p>
            </div>
          </div>
        </section>

        {/* Main 2-Column Intelligence */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Why relevant */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-base font-semibold text-navy">
                Why this company may be relevant
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-text">
                {buyer.whyRelevant.map((reason) => (
                  <li key={reason} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Questions to verify */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-base font-semibold text-navy">
                Questions to verify before contacting
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-text">
                {buyer.questionsToVerify.map((q) => (
                  <li key={q} className="rounded-lg border border-slate-100 bg-bg p-3 text-xs">
                    {q}
                  </li>
                ))}
              </ul>
            </section>

            {/* Suggested Outreach Angle */}
            <section className="rounded-xl border border-[#B8DED0] bg-white p-5 shadow-xs">
              <h2 className="text-base font-semibold text-navy">Suggested outreach angle</h2>
              <p className="mt-2 text-sm leading-relaxed text-text">
                {buyer.suggestedOutreachAngle}
              </p>
              <p className="mt-3 text-xs text-muted">
                <strong>Data limitations:</strong> {buyer.dataLimitations}
              </p>
            </section>
          </div>

          {/* Right Column: Evidence, Notes, Timeline */}
          <div className="space-y-6 lg:col-span-5">
            {/* Evidence Sources */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green" />
                <h2 className="text-base font-semibold text-navy">Evidence sources</h2>
              </div>
              <div className="mt-3 space-y-2.5">
                {buyer.sources.map((src) => (
                  <div
                    key={src.name}
                    className="flex items-center justify-between rounded-lg border border-slate-100 bg-bg p-3 text-xs"
                  >
                    <div>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-blue hover:underline"
                      >
                        <span>{src.name}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <p className="mt-0.5 text-[11px] text-muted">{src.type}</p>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-muted">
                      {src.collectedDate}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Internal Notes */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-blue" />
                <h2 className="text-base font-semibold text-navy">Workspace notes</h2>
              </div>
              <p className="mt-1 text-[11px] text-muted">
                Private to your company workspace — never visible externally.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addBuyerNote(buyer.id, noteInput);
                  setNoteInput("");
                }}
                className="mt-3 space-y-2"
              >
                <textarea
                  rows={2}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add an internal verification note or sample follow-up..."
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-xs focus:border-blue focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-navy px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-dark"
                >
                  Save note
                </button>
              </form>

              <div className="mt-4 space-y-2.5">
                {buyer.notes.length === 0 ? (
                  <p className="text-xs text-muted">No notes recorded yet.</p>
                ) : (
                  buyer.notes.map((n) => (
                    <div key={n.id} className="rounded-lg border border-slate-100 bg-bg p-3 text-xs">
                      <div className="flex justify-between text-[11px] text-muted">
                        <span className="font-semibold text-navy">{n.author}</span>
                        <span>{n.createdAt}</span>
                      </div>
                      <p className="mt-1 text-text">{n.text}</p>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Contact Status Timeline */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted" />
                <h2 className="text-base font-semibold text-navy">Contact status timeline</h2>
              </div>
              <ol className="mt-4 space-y-3 border-l-2 border-slate-200 pl-4">
                {buyer.timeline.map((event) => (
                  <li key={event.id} className="relative text-xs">
                    <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-blue" />
                    <p className="font-mono-tabular text-[11px] text-muted">{event.date}</p>
                    <p className="font-semibold text-text">{event.status}</p>
                    <p className="text-muted">{event.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
