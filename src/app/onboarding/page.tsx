"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Compass, Check, ArrowLeft, ArrowRight, Building2, Package, Target, Globe } from "lucide-react";
import { useApp } from "@/context/AppContext";

const OBJECTIVE_OPTIONS = [
  "Find new export markets",
  "Find international buyers",
  "Compare competitors",
  "Understand tariffs",
  "Create a market report",
  "Monitor export trends",
];

const REGION_OPTIONS = [
  "Europe",
  "Gulf countries",
  "North America",
  "Southeast Asia",
  "Africa",
  "Central Asia",
];

const SPECIFIC_COUNTRIES = [
  "Germany",
  "Netherlands",
  "United Kingdom",
  "Saudi Arabia",
  "United States",
  "United Arab Emirates",
  "Spain",
  "Poland",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { companyProfile, updateCompanyProfile, setSelectedProduct, showToast } = useApp();
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    companyName: companyProfile.companyName,
    industry: companyProfile.industry,
    city: companyProfile.city,
    website: companyProfile.website,
    exportExperience: companyProfile.exportExperience,
    primaryProduct: companyProfile.primaryProduct,
    hsCode: companyProfile.hsCode,
    productCategory: companyProfile.productCategory,
    currentExportCountriesText: companyProfile.currentExportCountries.join(", "),
    avgPriceUsd: companyProfile.avgPriceUsd,
    moq: companyProfile.moq,
    productionCapacity: companyProfile.productionCapacity,
    objectives: companyProfile.objectives,
    targetRegions: companyProfile.targetRegions,
    targetCountries: companyProfile.targetCountries,
  });

  const toggleArrayItem = (field: "objectives" | "targetRegions" | "targetCountries", value: string) => {
    setForm((prev) => {
      const current = prev[field];
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const handleFinish = () => {
    updateCompanyProfile({
      companyName: form.companyName,
      industry: form.industry,
      city: form.city,
      website: form.website,
      exportExperience: form.exportExperience,
      primaryProduct: form.primaryProduct,
      hsCode: form.hsCode,
      productCategory: form.productCategory,
      currentExportCountries: form.currentExportCountriesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      avgPriceUsd: form.avgPriceUsd,
      moq: form.moq,
      productionCapacity: form.productionCapacity,
      objectives: form.objectives,
      targetRegions: form.targetRegions,
      targetCountries: form.targetCountries,
      onboardingCompleted: true,
    });
    setSelectedProduct(form.primaryProduct);
    showToast("Export workspace built", `${form.companyName} configured for ${form.primaryProduct}.`);
    router.push("/dashboard");
  };

  const stepsMeta = [
    { num: 1, title: "Business information", icon: Building2 },
    { num: 2, title: "Product information", icon: Package },
    { num: 3, title: "Business objective", icon: Target },
    { num: 4, title: "Target markets", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#17365D] text-white">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold text-[#17365D]">Pakistan Export Copilot</span>
              <span className="block text-[11px] text-[#667085]">Workspace Setup</span>
            </div>
          </Link>
          <Link href="/dashboard" className="text-xs font-medium text-[#667085] hover:text-[#17365D]">
            Skip to dashboard
          </Link>
        </div>

        {/* Stepper */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stepsMeta.map((s) => {
            const Icon = s.icon;
            const done = step > s.num;
            const current = step === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setStep(s.num)}
                className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                  current
                    ? "border-[#2F75B5] bg-white shadow-xs"
                    : done
                    ? "border-[#A7F3D0] bg-[#ECFDF5]/60"
                    : "border-slate-200 bg-white/60"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    done
                      ? "bg-[#198754] text-white"
                      : current
                      ? "bg-[#17365D] text-white"
                      : "bg-slate-200 text-[#667085]"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : s.num}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-[#667085]">Step {s.num}</p>
                  <p className="truncate text-xs font-semibold text-[#17365D]">{s.title}</p>
                </div>
                <Icon className="hidden" />
              </button>
            );
          })}
        </div>

        {/* Form Card */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#17365D]">Step 1: Business information</h1>
                <p className="mt-1 text-sm text-[#667085]">
                  Tell Copilot about your Pakistani manufacturing or exporting company.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">Company name</label>
                  <input
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">Industry</label>
                  <select
                    value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  >
                    <option>Textiles & Home Linen Manufacturing</option>
                    <option>Apparel & Knitwear</option>
                    <option>Surgical Instruments</option>
                    <option>Leather & Footwear</option>
                    <option>Sports Goods</option>
                    <option>Agri & Food Processing (Basmati / Mango)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">City in Pakistan</label>
                  <select
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  >
                    <option>Faisalabad</option>
                    <option>Karachi</option>
                    <option>Lahore</option>
                    <option>Sialkot</option>
                    <option>Multan</option>
                    <option>Gujranwala</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">Website</label>
                  <input
                    type="url"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">Export experience</label>
                <select
                  value={form.exportExperience}
                  onChange={(e) => setForm({ ...form, exportExperience: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                >
                  <option>New to direct exporting</option>
                  <option>1–4 years exporting regionally</option>
                  <option>5–10 years exporting to UK & Gulf</option>
                  <option>10+ years established global exporter</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#17365D]">Step 2: Product information</h1>
                <p className="mt-1 text-sm text-[#667085]">
                  Specify your primary product and HS code so we match real import volumes and unit values.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">Product name</label>
                  <select
                    value={form.primaryProduct}
                    onChange={(e) => {
                      const val = e.target.value;
                      const hs =
                        val === "Cotton Towels"
                          ? "6302.60"
                          : val === "Bed Linen"
                          ? "6302.31"
                          : "6302.91";
                      setForm({ ...form, primaryProduct: val, hsCode: hs });
                    }}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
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
                    value={form.hsCode}
                    onChange={(e) => setForm({ ...form, hsCode: e.target.value })}
                    className="font-mono-tabular mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">Product category</label>
                  <input
                    type="text"
                    value={form.productCategory}
                    onChange={(e) => setForm({ ...form, productCategory: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">
                    Current export countries
                  </label>
                  <input
                    type="text"
                    value={form.currentExportCountriesText}
                    onChange={(e) => setForm({ ...form, currentExportCountriesText: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">
                    Average product price (USD / PKR ref)
                  </label>
                  <input
                    type="text"
                    value={form.avgPriceUsd}
                    onChange={(e) => setForm({ ...form, avgPriceUsd: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937]">
                    Minimum order quantity (MOQ)
                  </label>
                  <input
                    type="text"
                    value={form.moq}
                    onChange={(e) => setForm({ ...form, moq: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1F2937]">
                  Production capacity
                </label>
                <input
                  type="text"
                  value={form.productionCapacity}
                  onChange={(e) => setForm({ ...form, productionCapacity: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-[#17365D]">Step 3: Business objective</h1>
                <p className="mt-1 text-sm text-[#667085]">
                  Select your primary goals for the next 12 months.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {OBJECTIVE_OPTIONS.map((obj) => {
                  const active = form.objectives.includes(obj);
                  return (
                    <button
                      key={obj}
                      type="button"
                      onClick={() => toggleArrayItem("objectives", obj)}
                      className={`flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-colors ${
                        active
                          ? "border-[#17365D] bg-[#D9EAF7]/50 text-[#17365D]"
                          : "border-slate-200 bg-white text-[#1F2937] hover:bg-slate-50"
                      }`}
                    >
                      <span>{obj}</span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded border ${
                          active
                            ? "border-[#17365D] bg-[#17365D] text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-bold text-[#17365D]">Step 4: Target markets</h1>
                <p className="mt-1 text-sm text-[#667085]">
                  Choose regions and priority countries to prioritize in Market Opportunity Finder.
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1F2937]">Priority regions</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {REGION_OPTIONS.map((reg) => {
                    const active = form.targetRegions.includes(reg);
                    return (
                      <button
                        key={reg}
                        type="button"
                        onClick={() => toggleArrayItem("targetRegions", reg)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#17365D] bg-[#17365D] text-white"
                            : "border-slate-200 bg-[#F5F7FA] text-[#1F2937] hover:bg-slate-100"
                        }`}
                      >
                        {reg}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1F2937]">Specific countries</p>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {SPECIFIC_COUNTRIES.map((country) => {
                    const active = form.targetCountries.includes(country);
                    return (
                      <button
                        key={country}
                        type="button"
                        onClick={() => toggleArrayItem("targetCountries", country)}
                        className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#2F75B5] bg-[#D9EAF7]/50 text-[#17365D]"
                            : "border-slate-200 bg-white text-[#1F2937] hover:bg-slate-50"
                        }`}
                      >
                        <span>{country}</span>
                        {active && <Check className="h-3.5 w-3.5 text-[#17365D]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Footer Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#17365D] disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365D] px-5 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 rounded-lg bg-[#198754] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#146c43]"
              >
                <span>Build my export workspace</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
