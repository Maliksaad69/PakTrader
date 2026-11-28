"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Send,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  FileText,
  Printer,
  CornerDownRight,
  ThumbsUp,
  Flag,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ConfidenceBadge, IllustrativeTag } from "@/components/ui/Badges";
import { useApp } from "@/context/AppContext";
import { SUGGESTED_RESEARCH_QUESTIONS } from "@/data/mockData";
import { ResearchMessage } from "@/types/trade";

export default function AssistantPage() {
  const router = useRouter();
  const {
    researchMessages,
    askResearchQuestion,
    toggleSaveResearchAnswer,
    rateResearchAnswer,
    reportOutdatedAnswer,
    generateReport,
    selectedProduct,
  } = useApp();

  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    setInput("");
    setIsThinking(true);
    window.setTimeout(() => {
      askResearchQuestion(trimmed);
      setIsThinking(false);
    }, 300);
  };

  const handleGenerateReportFromAnswer = (msg: ResearchMessage) => {
    generateReport({
      title: msg.summaryTitle || `Copilot brief — ${selectedProduct}`,
      product: selectedProduct,
      hsCode: "6302.60",
      countries: msg.sections?.countryComparison.map((c) => c.country) ?? ["Germany"],
      reportType: "Market Opportunity",
      timePeriod: "Next 12 months",
      includeBuyerDiscovery: true,
      includeMarketAccess: true,
      includeCompetitorAnalysis: true,
    });
    router.push("/reports");
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
                AI Trade Research Assistant
              </h1>
              <IllustrativeTag label="Evidence-cited analyst mode" />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Ask questions about markets, buyers, tariffs, competitors, and export opportunities.
            </p>
          </div>
          <span className="text-xs text-[#667085]">
            Active workspace product:{" "}
            <strong className="text-[#17365D]">{selectedProduct}</strong>
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Panel: Suggested Questions */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-sm font-semibold text-[#17365D]">Suggested research questions</h2>
              <p className="mt-1 text-xs text-[#667085]">
                Click any analyst prompt to run a cited trade check.
              </p>
              <div className="mt-3 space-y-2">
                {SUGGESTED_RESEARCH_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => submitQuestion(q)}
                    className="flex w-full items-start gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] p-3 text-left text-xs font-medium text-[#1F2937] transition-colors hover:border-[#2F75B5] hover:bg-white hover:text-[#17365D]"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F75B5]" />
                    <span>{q}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-[#667085]">
              <div className="flex items-center gap-1.5 font-semibold text-[#17365D]">
                <ShieldCheck className="h-4 w-4 text-[#198754]" />
                <span>Analyst standards</span>
              </div>
              <p className="mt-1.5 leading-relaxed">
                Every Copilot brief separates official trade statistics from AI synthesis, lists
                source collection dates, and states what the evidence does not prove.
              </p>
            </div>
          </aside>

          {/* Main Analyst Thread */}
          <div className="flex flex-col space-y-5 lg:col-span-8">
            <div className="space-y-5">
              {researchMessages.map((msg) => {
                if (msg.role === "user") {
                  return (
                    <div
                      key={msg.id}
                      className="rounded-xl border border-slate-200 bg-[#17365D] p-4 text-white shadow-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#D9EAF7]">
                        <span className="font-semibold">Research Question · Ahmed Raza</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium">{msg.question}</p>
                    </div>
                  );
                }

                return (
                  <article
                    key={msg.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-base font-bold text-[#17365D]">{msg.summaryTitle}</h3>
                        <p className="mt-0.5 text-[11px] text-[#667085]">
                          Data dates: {msg.dataDates}
                        </p>
                      </div>
                      {msg.confidence && <ConfidenceBadge level={msg.confidence} />}
                    </div>

                    {msg.sections && (
                      <div className="mt-5 space-y-5 text-sm">
                        {/* 1. Recommendation */}
                        <div>
                          <h4 className="text-xs font-bold text-[#17365D]">1. Recommendation</h4>
                          <p className="mt-1.5 leading-relaxed text-[#1F2937]">
                            {msg.sections.recommendation}
                          </p>
                        </div>

                        {/* 2. Country Comparison */}
                        <div>
                          <h4 className="text-xs font-bold text-[#17365D]">
                            2. Country comparison
                          </h4>
                          <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
                            <table className="w-full min-w-[520px] text-left text-xs">
                              <thead className="bg-[#F5F7FA] text-[#667085]">
                                <tr>
                                  <th className="px-3 py-2 font-semibold">Country</th>
                                  <th className="px-3 py-2 font-semibold">Score / Relevance</th>
                                  <th className="px-3 py-2 font-semibold">Growth / Signal</th>
                                  <th className="px-3 py-2 font-semibold">Access / Status</th>
                                  <th className="px-3 py-2 font-semibold">Analyst Note</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {msg.sections.countryComparison.map((row) => (
                                  <tr key={row.country}>
                                    <td className="px-3 py-2 font-semibold text-[#17365D]">
                                      {row.country}
                                    </td>
                                    <td className="font-mono-tabular px-3 py-2 font-semibold">
                                      {row.score}/100
                                    </td>
                                    <td className="font-mono-tabular px-3 py-2 text-[#198754]">
                                      {row.growth}
                                    </td>
                                    <td className="px-3 py-2 text-[#1F2937]">{row.access}</td>
                                    <td className="px-3 py-2 text-[#667085]">{row.note}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* 3. Evidence & 4. Access considerations */}
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="rounded-lg bg-[#F5F7FA] p-4">
                            <h4 className="text-xs font-bold text-[#17365D]">3. Evidence</h4>
                            <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
                              {msg.sections.evidence.map((item) => (
                                <li key={item}>• {item}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-lg bg-[#F5F7FA] p-4">
                            <h4 className="text-xs font-bold text-[#17365D]">
                              4. Access considerations
                            </h4>
                            <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
                              {msg.sections.accessConsiderations.map((item) => (
                                <li key={item}>• {item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* 5. Competitor context */}
                        <div>
                          <h4 className="text-xs font-bold text-[#17365D]">
                            5. Competitor context
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-[#1F2937]">
                            {msg.sections.competitorContext}
                          </p>
                        </div>

                        {/* 6. Risks & 7. Suggested next steps */}
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="rounded-lg border border-red-200 bg-red-50/50 p-4">
                            <h4 className="text-xs font-bold text-[#B42318]">6. Risks</h4>
                            <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
                              {msg.sections.risks.map((r) => (
                                <li key={r}>• {r}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 p-4">
                            <h4 className="text-xs font-bold text-[#198754]">
                              7. Suggested next steps
                            </h4>
                            <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
                              {msg.sections.suggestedNextSteps.map((step) => (
                                <li key={step} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#198754]" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Trust Footer: What this does not prove + Suggested validation step + Sources */}
                    <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-xs">
                      <div className="rounded-lg border border-[#FDE68A] bg-[#FEF9E7] p-3.5">
                        <p className="flex items-center gap-1.5 font-semibold text-[#9A6F09]">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>What this does not prove</span>
                        </p>
                        <p className="mt-1 text-[#9A6F09]">{msg.whatThisDoesNotProve}</p>
                        <p className="mt-2 font-semibold text-[#1F2937]">
                          Suggested validation step:
                        </p>
                        <p className="mt-0.5 text-[#1F2937]">{msg.suggestedValidationStep}</p>
                      </div>

                      {msg.sources && (
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#667085]">
                          <span className="font-semibold text-[#17365D]">Sources:</span>
                          {msg.sources.map((src) => (
                            <a
                              key={src.name}
                              href={src.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded border border-slate-200 bg-[#F5F7FA] px-2 py-0.5 font-medium text-[#2F75B5] hover:underline"
                            >
                              <span>
                                {src.name} ({src.collectedDate})
                              </span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Response Actions */}
                    <div className="no-print mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => toggleSaveResearchAnswer(msg.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          msg.saved
                            ? "border-[#198754] bg-[#ECFDF5] text-[#198754]"
                            : "border-slate-200 text-[#17365D] hover:bg-slate-50"
                        }`}
                      >
                        {msg.saved ? (
                          <BookmarkCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Bookmark className="h-3.5 w-3.5" />
                        )}
                        <span>{msg.saved ? "Saved answer" : "Save answer"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleGenerateReportFromAnswer(msg)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#17365D] hover:bg-slate-50"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Generate report</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#17365D] hover:bg-slate-50"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Export PDF</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setInput("What certifications and buyers should I prioritize first for Germany?")}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#17365D] hover:bg-slate-50"
                      >
                        <CornerDownRight className="h-3.5 w-3.5" />
                        <span>Ask follow-up</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => rateResearchAnswer(msg.id, true)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          msg.helpful === true
                            ? "border-[#198754] bg-[#ECFDF5] text-[#198754]"
                            : "border-slate-200 text-[#667085] hover:text-[#17365D]"
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span>{msg.helpful ? "Useful" : "Mark answer useful"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => reportOutdatedAnswer(msg.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          msg.reportedOutdated
                            ? "border-[#C69214] bg-[#FEF9E7] text-[#9A6F09]"
                            : "border-slate-200 text-[#667085] hover:text-[#B42318]"
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                        <span>
                          {msg.reportedOutdated ? "Flagged for review" : "Report outdated info"}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}

              {isThinking && (
                <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5">
                  <div className="h-4 w-56 rounded bg-slate-200" />
                  <div className="mt-3 h-3 w-full rounded bg-slate-100" />
                  <div className="mt-2 h-3 w-3/4 rounded bg-slate-100" />
                </div>
              )}
            </div>

            {/* Question Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitQuestion(input);
              }}
              className="no-print sticky bottom-16 z-10 rounded-xl border border-slate-300 bg-white p-3 shadow-md md:bottom-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about a market, HS code, tariff barrier, or why Germany is recommended..."
                  aria-label="Ask AI Trade Research Assistant"
                  className="flex-1 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#2F75B5] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#17365D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#102642]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Run analysis</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
