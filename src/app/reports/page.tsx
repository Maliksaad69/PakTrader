"use client";

import React, { useState } from "react";
import {
  FileText,
  Download,
  Share2,
  Eye,
  Plus,
  X,
  ShieldAlert,
  CheckCircle2,
  Printer,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ConfidenceBadge, IllustrativeTag } from "@/components/ui/Badges";
import { useApp } from "@/context/AppContext";
import { ExportReport } from "@/types/trade";

export default function ReportsPage() {
  const { reports, generateReport, showToast } = useApp();

  const [showBuilder, setShowBuilder] = useState(false);
  const [viewingReport, setViewingReport] = useState<ExportReport | null>(null);
  const [sharingReport, setSharingReport] = useState<ExportReport | null>(null);
  const [shareRecipient, setShareRecipient] = useState("");

  // Generator form state
  const [product, setProduct] = useState("Cotton Towels");
  const [hsCode, setHsCode] = useState("6302.60");
  const [selectedCountries, setSelectedCountries] = useState<string[]>([
    "Germany",
    "Netherlands",
    "United Kingdom",
  ]);
  const [reportType, setReportType] =
    useState<ExportReport["reportType"]>("Market Opportunity");
  const [timePeriod, setTimePeriod] = useState("2023–2026 (3-year outlook)");
  const [includeBuyerDiscovery, setIncludeBuyerDiscovery] = useState(true);
  const [includeMarketAccess, setIncludeMarketAccess] = useState(true);
  const [includeCompetitorAnalysis, setIncludeCompetitorAnalysis] = useState(true);

  const toggleCountry = (c: string) => {
    setSelectedCountries((prev) =>
      prev.includes(c) ? prev.filter((item) => item !== c) : [...prev, c]
    );
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const created = generateReport({
      product,
      hsCode,
      countries: selectedCountries.length ? selectedCountries : ["Germany"],
      reportType,
      timePeriod,
      includeBuyerDiscovery,
      includeMarketAccess,
      includeCompetitorAnalysis,
    });
    setShowBuilder(false);
    setViewingReport(created);
  };

  const handleDownload = (report: ExportReport) => {
    const content = [
      `PAKISTAN EXPORT COPILOT — ${report.title.toUpperCase()}`,
      `Product: ${report.product} (HS ${report.hsCode})`,
      `Countries: ${report.countries.join(", ")}`,
      `Created: ${report.createdDate} | Updated: ${report.updatedDate}`,
      `Confidence: ${report.confidence}`,
      "",
      "SUMMARY",
      report.summary,
      "",
      "KEY FINDINGS",
      ...report.keyFindings.map((f) => `- ${f}`),
      "",
      `Sources: ${report.sources.join(", ")}`,
      `Data Limitations: ${report.dataLimitation}`,
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.title.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Report downloaded", report.title);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">Export Reports</h1>
              <IllustrativeTag />
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Structured market, buyer, and compliance intelligence reports ready for leadership
              review.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowBuilder((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#102642]"
          >
            <Plus className="h-4 w-4" />
            <span>Generate new report</span>
          </button>
        </div>

        {/* Report Generation Form */}
        {showBuilder && (
          <form
            onSubmit={handleGenerate}
            className="rounded-xl border border-[#B6D4EC] bg-white p-6 shadow-xs space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-[#17365D]">Generate new export report</h2>
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="rounded p-1 text-[#667085] hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">Product</label>
                <select
                  value={product}
                  onChange={(e) => {
                    setProduct(e.target.value);
                    setHsCode(
                      e.target.value === "Bed Linen"
                        ? "6302.31"
                        : e.target.value === "Home Textiles"
                        ? "6302.91"
                        : "6302.60"
                    );
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option value="Cotton Towels">Cotton Towels</option>
                  <option value="Bed Linen">Bed Linen</option>
                  <option value="Home Textiles">Home Textiles</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">HS code</label>
                <input
                  type="text"
                  value={hsCode}
                  onChange={(e) => setHsCode(e.target.value)}
                  className="font-mono-tabular mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">Report type</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value as ExportReport["reportType"])}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option value="Market Opportunity">Market Opportunity</option>
                  <option value="Buyer Discovery">Buyer Discovery</option>
                  <option value="Market Access">Market Access</option>
                  <option value="Export Trend">Export Trend</option>
                  <option value="Competitor Comparison">Competitor Comparison</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">Time period</label>
                <select
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option>2023–2026 (3-year outlook)</option>
                  <option>Last 12 months</option>
                  <option>2027 Q1–Q4 Forecast</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1F2937]">Countries</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Germany", "Netherlands", "United Kingdom", "Saudi Arabia", "United States", "United Arab Emirates"].map(
                  (c) => {
                    const active = selectedCountries.includes(c);
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => toggleCountry(c)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium ${
                          active
                            ? "border-[#17365D] bg-[#17365D] text-white"
                            : "border-slate-200 bg-[#F5F7FA] text-[#1F2937]"
                        }`}
                      >
                        {c}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-5 text-xs font-medium text-[#1F2937]">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeBuyerDiscovery}
                  onChange={(e) => setIncludeBuyerDiscovery(e.target.checked)}
                />
                <span>Include buyer discovery</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeMarketAccess}
                  onChange={(e) => setIncludeMarketAccess(e.target.checked)}
                />
                <span>Include market-access analysis</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeCompetitorAnalysis}
                  onChange={(e) => setIncludeCompetitorAnalysis(e.target.checked)}
                />
                <span>Include competitor analysis</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#667085]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#198754] px-5 py-2 text-xs font-semibold text-white hover:bg-[#146c43]"
              >
                Create report
              </button>
            </div>
          </form>
        )}

        {/* Report Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <article
              key={report.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#D9EAF7]/60 px-2.5 py-1 text-[11px] font-semibold text-[#17365D]">
                    <FileText className="h-3.5 w-3.5" />
                    <span>{report.reportType}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      report.status === "Updated this week"
                        ? "bg-[#ECFDF5] text-[#198754]"
                        : "bg-slate-100 text-[#667085]"
                    }`}
                  >
                    {report.status}
                  </span>
                </div>

                <h2 className="mt-3 text-base font-bold text-[#17365D]">{report.title}</h2>
                <p className="mt-1 text-xs text-[#667085]">
                  {report.product} (HS {report.hsCode})
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {report.countries.map((c) => (
                    <span
                      key={c}
                      className="rounded border border-slate-200 bg-[#F5F7FA] px-2 py-0.5 text-[11px] font-medium text-[#1F2937]"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <p className="mt-3 line-clamp-2 text-xs text-[#667085]">{report.summary}</p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between text-[11px] text-[#667085]">
                  <span>Created: {report.createdDate}</span>
                  <span>Updated: {report.updatedDate}</span>
                </div>

                <div className="mt-2.5 flex items-center justify-between">
                  <ConfidenceBadge level={report.confidence} showLabel={false} />
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setViewingReport(report)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(report)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSharingReport(report);
                        setShareRecipient("");
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
                    >
                      <Share2 className="h-3 w-3" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Report Preview Modal */}
        {viewingReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-semibold text-[#2F75B5]">
                    {viewingReport.reportType} · HS {viewingReport.hsCode}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#17365D]">{viewingReport.title}</h3>
                  <p className="mt-1 text-xs text-[#667085]">
                    Countries: {viewingReport.countries.join(", ")} · Updated{" "}
                    {viewingReport.updatedDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setViewingReport(null)}
                  className="rounded-lg p-1.5 text-[#667085] hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <ConfidenceBadge level={viewingReport.confidence} />
                  <IllustrativeTag />
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#17365D]">Executive Summary</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#1F2937]">
                    {viewingReport.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#17365D]">Key Findings</h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#1F2937]">
                    {viewingReport.keyFindings.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#198754]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-[#F5F7FA] p-3.5 text-xs">
                  <p className="font-semibold text-[#17365D]">Included Modules</p>
                  <p className="mt-1 text-[#667085]">
                    Buyer Discovery:{" "}
                    {viewingReport.includedSections.buyerDiscovery ? "Included" : "Omitted"} ·
                    Market Access:{" "}
                    {viewingReport.includedSections.marketAccess ? "Included" : "Omitted"} ·
                    Competitor Analysis:{" "}
                    {viewingReport.includedSections.competitorAnalysis ? "Included" : "Omitted"}
                  </p>
                </div>

                <div className="rounded-lg border border-[#FDE68A] bg-[#FEF9E7] p-3.5 text-xs text-[#9A6F09]">
                  <strong>Data Limitation:</strong> {viewingReport.dataLimitation}
                </div>

                <div className="text-xs text-[#667085]">
                  <strong>Sources:</strong> {viewingReport.sources.join(" · ")}
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#17365D]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(viewingReport)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download report</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation Before Sharing Modal */}
        {sharingReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF9E7] text-[#C69214]">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#17365D]">
                    Confirm before sharing report
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                    You are about to share <strong>{sharingReport.title}</strong>. Private company
                    pricing sheets and internal buyer notes are excluded automatically, but please
                    confirm the recipient is authorized within your organization.
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Recipient email (team or advisor)
                </label>
                <input
                  type="email"
                  value={shareRecipient}
                  onChange={(e) => setShareRecipient(e.target.value)}
                  placeholder="director@faisalabadterry.example.pk"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2F75B5] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSharingReport(null)}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#667085]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    showToast(
                      "Report link shared securely",
                      `Sent read-only copy to ${shareRecipient || "authorized team member"}.`
                    );
                    setSharingReport(null);
                  }}
                  className="rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
                >
                  Confirm & share
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
