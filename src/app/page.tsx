"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  Globe,
  Users,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Lock,
  Languages,
  ExternalLink,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { ConfidenceBadge, AccessBadge, IllustrativeTag } from "@/components/ui/Badges";
import { LANGUAGE_OPTIONS, MARKET_OPPORTUNITIES, BUYER_LEADS } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { LanguageCode } from "@/types/trade";

const DEMO_COMPARISON_DATA = [
  { country: "Germany", totalImports: 482.5, pakistanExports: 64.8 },
  { country: "UK", totalImports: 418.0, pakistanExports: 78.4 },
  { country: "Netherlands", totalImports: 295.4, pakistanExports: 31.2 },
  { country: "Saudi Arabia", totalImports: 164.2, pakistanExports: 18.9 },
];

export default function LandingPage() {
  const { language, setLanguage } = useApp();
  const [previewTab, setPreviewTab] = useState<"overview" | "buyers" | "copilot">("overview");
  const topMarkets = MARKET_OPPORTUNITIES.slice(0, 3);
  const sampleBuyers = BUYER_LEADS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1F2937]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#17365D] text-white">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-[#17365D]">
                Pakistan Export Copilot
              </span>
              <span className="block text-[11px] text-[#667085]">
                Evidence-led trade intelligence
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#667085] md:flex">
            <a href="#features" className="hover:text-[#17365D]">
              Capabilities
            </a>
            <a href="#workflow" className="hover:text-[#17365D]">
              Workflow
            </a>
            <a href="#preview" className="hover:text-[#17365D]">
              Product Demo
            </a>
            <Link href="/sources" className="hover:text-[#17365D]">
              Data Sources
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-[#F5F7FA] px-2.5 py-1.5 sm:flex">
              <Languages className="h-3.5 w-3.5 text-[#667085]" />
              <select
                aria-label="Select language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-[#1F2937] focus:outline-none"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>
            <Link
              href="/login"
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
            >
              Log in
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
            >
              Explore Export Opportunities
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B6D4EC] bg-[#D9EAF7]/50 px-3 py-1 text-xs font-medium text-[#17365D]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#198754]" />
                <span>Find better markets. Discover relevant buyers. Export with evidence.</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#17365D] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Find your next export market with evidence.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#667085]">
                Pakistan Export Copilot helps exporters discover promising international markets,
                identify relevant buyers, and understand trade conditions using trusted data and AI
                analysis.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#17365D] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#102642]"
                >
                  <span>Explore Export Opportunities</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#preview"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#17365D] transition-colors hover:bg-slate-50"
                >
                  <span>View Product Demo</span>
                </a>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <p className="text-sm font-semibold text-[#17365D]">
                  Built for Pakistani exporters, manufacturers, and trade professionals.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#667085]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#198754]" />
                    PBS & UN Comtrade citations
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#198754]" />
                    Transparent confidence scores
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#2F75B5]" />
                    Private company workspaces
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Hero Dashboard Preview */}
            <div id="preview" className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F5F7FA] shadow-md">
                {/* Preview Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#17365D]">
                      Workspace: Cotton Towels (HS 6302.60)
                    </span>
                    <IllustrativeTag label="Illustrative demo" />
                  </div>
                  <div className="flex rounded-lg border border-slate-200 bg-[#F5F7FA] p-0.5 text-xs">
                    {(
                      [
                        { id: "overview", label: "Markets & Chart" },
                        { id: "buyers", label: "Buyer Table" },
                        { id: "copilot", label: "AI Analysis" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPreviewTab(tab.id)}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                          previewTab === tab.id
                            ? "bg-white text-[#17365D] shadow-2xs"
                            : "text-[#667085] hover:text-[#1F2937]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 p-4 sm:p-5">
                  {/* Opportunity Score Cards */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    {topMarkets.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#1F2937]">
                            {m.flag} {m.country}
                          </span>
                          <span className="font-mono-tabular rounded bg-[#D9EAF7] px-2 py-0.5 text-xs font-bold text-[#17365D]">
                            {m.opportunityScore}/100
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline justify-between">
                          <span className="font-mono-tabular text-sm font-semibold text-[#198754]">
                            +{m.threeYearGrowthPct}%
                          </span>
                          <span className="text-[11px] text-[#667085]">
                            ${m.importValueUsdM}M market
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <AccessBadge level={m.accessLevel} />
                          <span className="text-[11px] text-[#667085]">
                            PK share {m.pakistanMarketSharePct}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {previewTab === "overview" && (
                    <div className="grid gap-4 lg:grid-cols-12">
                      {/* Country Comparison Chart */}
                      <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-7">
                        <div className="mb-2 flex items-center justify-between">
                          <div>
                            <h3 className="text-xs font-semibold text-[#17365D]">
                              Market size vs Pakistan exports (USD Millions)
                            </h3>
                            <p className="text-[11px] text-[#667085]">
                              HS 6302.60 · Source: UN Comtrade & PBS (2025)
                            </p>
                          </div>
                        </div>
                        <div className="h-44 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DEMO_COMPARISON_DATA} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis dataKey="country" tick={{ fontSize: 11, fill: "#667085" }} />
                              <YAxis tick={{ fontSize: 11, fill: "#667085" }} />
                              <Tooltip
                                contentStyle={{
                                  fontSize: "12px",
                                  borderRadius: "8px",
                                  borderColor: "#E2E8F0",
                                }}
                              />
                              <Bar dataKey="totalImports" name="Total Imports ($M)" fill="#17365D" radius={[4, 4, 0, 0]} />
                              <Bar dataKey="pakistanExports" name="Pakistan Exports ($M)" fill="#2F75B5" radius={[4, 4, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* AI Recommendation Panel */}
                      <div className="flex flex-col justify-between rounded-xl border border-[#B6D4EC] bg-white p-4 lg:col-span-5">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17365D]">
                              <Sparkles className="h-3.5 w-3.5 text-[#2F75B5]" />
                              Copilot recommendation
                            </span>
                            <ConfidenceBadge level="Medium" showLabel={false} />
                          </div>
                          <p className="mt-2.5 text-xs leading-relaxed text-[#1F2937]">
                            Germany and the Netherlands show the strongest combination of market size,
                            recent cotton-towel import growth, and existing Pakistani export activity.
                            Verify certification requirements before outreach.
                          </p>
                        </div>
                        <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-[#667085]">
                          <p>Evidence: 12 recent observations · Updated 2 days ago</p>
                          <Link
                            href="/opportunities?country=Germany"
                            className="mt-2 inline-flex items-center gap-1 font-semibold text-[#2F75B5] hover:underline"
                          >
                            <span>View full analysis</span>
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {previewTab === "buyers" && (
                    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-200 bg-[#F5F7FA] text-[#667085]">
                          <tr>
                            <th className="px-3.5 py-2.5 font-semibold">Company (Illustrative)</th>
                            <th className="px-3.5 py-2.5 font-semibold">Country</th>
                            <th className="px-3.5 py-2.5 font-semibold">Type</th>
                            <th className="px-3.5 py-2.5 font-semibold">Verified</th>
                            <th className="px-3.5 py-2.5 font-semibold">Confidence</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sampleBuyers.map((b) => (
                            <tr key={b.id} className="hover:bg-slate-50">
                              <td className="px-3.5 py-2.5 font-semibold text-[#17365D]">
                                {b.companyName}
                              </td>
                              <td className="px-3.5 py-2.5">
                                {b.flag} {b.country}
                              </td>
                              <td className="px-3.5 py-2.5 text-[#667085]">{b.buyerType}</td>
                              <td className="px-3.5 py-2.5 font-mono-tabular text-[#667085]">
                                {b.lastVerified}
                              </td>
                              <td className="px-3.5 py-2.5">
                                <ConfidenceBadge level={b.confidence} showLabel={false} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {previewTab === "copilot" && (
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <span className="text-xs font-semibold text-[#17365D]">
                          Question: Why does Germany rank 82/100 for Pakistani cotton towels?
                        </span>
                        <ConfidenceBadge level="High" />
                      </div>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#1F2937]">
                        <li>• $482.5M annual import market with +8.4% 3-year growth (UN Comtrade).</li>
                        <li>• Pakistan supplies $64.8M (PKR 18.0B) at $6.85/kg average unit value.</li>
                        <li>• 0% EU GSP+ tariff advantage vs 12% MFN paid by non-preferential peers.</li>
                      </ul>
                      <p className="mt-3 rounded-lg bg-[#FEF9E7] px-3 py-2 text-[11px] text-[#9A6F09]">
                        <strong>What this does not prove:</strong> Macro import growth does not guarantee open buyer RFQs. Validate OEKO-TEX & REX status before outreach.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#17365D] sm:text-3xl">
            Structured export intelligence without guesswork
          </h2>
          <p className="mt-2 text-sm text-[#667085]">
            Every score, buyer lead, and AI brief separates verified statistics from interpretation
            and shows clear validation steps.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe,
              title: "Market Opportunity Finder",
              desc: "Discover countries where demand is growing and Pakistan has a realistic export fit.",
              href: "/opportunities",
            },
            {
              icon: Users,
              title: "International Buyer Discovery",
              desc: "Find relevant importers, distributors, retailers, and sourcing companies with evidence.",
              href: "/buyers",
            },
            {
              icon: Sparkles,
              title: "AI Trade Research Assistant",
              desc: "Ask trade questions and receive clear answers with sources, dates, and confidence.",
              href: "/assistant",
            },
            {
              icon: FileSearch,
              title: "Market Access Intelligence",
              desc: "Understand tariffs, trade arrangements, certification signals, and market risks.",
              href: "/compare",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                href={feat.href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-[#2F75B5]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D9EAF7] text-[#17365D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#17365D] group-hover:text-[#2F75B5]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">{feat.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2F75B5]">
                  <span>Open module</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5-Step Workflow Section */}
      <section id="workflow" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#17365D]">
              From HS code to vetted buyer outreach in five steps
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Designed around how Pakistani textile, surgical, leather, and agri exporters evaluate new corridors.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { step: "1", title: "Enter your product", detail: "Select HS code, FOB pricing in PKR/USD, and MOQ capacity." },
              { step: "2", title: "Compare international markets", detail: "Benchmark growth, Pakistan share, tariffs, and competitors." },
              { step: "3", title: "Discover buyer candidates", detail: "Filter importers & distributors ranked by verified evidence." },
              { step: "4", title: "Contact the right companies", detail: "Review certification checks and tailored outreach angles." },
              { step: "5", title: "Track your export research", detail: "Save markets, log buyer notes, and generate PDF-ready reports." },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#17365D] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-[#17365D]">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#17365D] px-6 py-10 text-white sm:px-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Turn trade data into your next business decision.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#D9EAF7]">
              Launch the interactive Faisalabad Terry Mills demo workspace or customize your own
              product profile in the 4-step onboarding wizard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              Start Onboarding
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#17365D] hover:bg-[#D9EAF7]"
            >
              <span>Open Live Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 text-xs text-[#667085] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-semibold text-[#17365D]">Pakistan Export Copilot</p>
            <p className="mt-0.5">
              Illustrative trade intelligence prototype. Mock buyer profiles are examples and do not
              guarantee active purchasing intent.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/sources" className="hover:text-[#17365D]">
              Data Sources & Freshness
            </Link>
            <Link href="/login" className="hover:text-[#17365D]">
              Sign in
            </Link>
            <Link href="/signup" className="hover:text-[#17365D]">
              Create Account
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
