"use client";

import React, { useState } from "react";
import {
  Building2,
  Package,
  Globe,
  Bell,
  Users,
  Upload,
  Trash2,
  Download,
  Shield,
  CreditCard,
  Languages,
  Lock,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { useApp } from "@/context/AppContext";
import { LANGUAGE_OPTIONS } from "@/data/mockData";
import { LanguageCode } from "@/types/trade";

export default function SettingsPage() {
  const {
    companyProfile,
    updateCompanyProfile,
    language,
    setLanguage,
    uploadedFiles,
    addUploadedFile,
    deleteUploadedFile,
    exportAllWorkspaceData,
    clearPrivateData,
    showToast,
  } = useApp();

  const [companyName, setCompanyName] = useState(companyProfile.companyName);
  const [city, setCity] = useState(companyProfile.city);
  const [website, setWebsite] = useState(companyProfile.website);
  const [hsCode, setHsCode] = useState(companyProfile.hsCode);
  const [avgPrice, setAvgPrice] = useState(companyProfile.avgPriceUsd);
  const [notifySignals, setNotifySignals] = useState(true);
  const [notifyBuyers, setNotifyBuyers] = useState(true);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyProfile({
      companyName,
      city,
      website,
      hsCode,
      avgPriceUsd: avgPrice,
    });
    showToast("Workspace settings saved", "Company profile and HS preferences updated.");
  };

  const handleSimulateUpload = () => {
    addUploadedFile({
      fileName: `Export_Costing_Sheet_${new Date().getFullYear()}.xlsx`,
      sizeLabel: "214 KB",
      category: "Private FOB Costing",
    });
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17365D]">
            Workspace & Account Settings
          </h1>
          <p className="mt-1 text-sm text-[#667085]">
            Manage company details, HS codes, private document uploads, privacy controls, and
            language preferences.
          </p>
        </div>

        {/* Company Profile & Products */}
        <form
          onSubmit={handleSaveCompany}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="h-4 w-4 text-[#17365D]" />
            <h2 className="text-base font-bold text-[#17365D]">Company profile</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Company name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">City in Pakistan</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Website</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937]">Primary HS code</label>
              <input
                type="text"
                value={hsCode}
                onChange={(e) => setHsCode(e.target.value)}
                className="font-mono-tabular mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#17365D]">
                <Package className="h-3.5 w-3.5" />
                <span>Products & HS codes</span>
              </div>
              <p className="mt-1 text-xs text-[#667085]">
                Cotton Towels (6302.60) · Bed Linen (6302.31) · Home Textiles (6302.91)
              </p>
              <input
                type="text"
                value={avgPrice}
                onChange={(e) => setAvgPrice(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#17365D]">
                <Globe className="h-3.5 w-3.5" />
                <span>Monitored export markets</span>
              </div>
              <p className="mt-1 text-xs text-[#667085]">
                {companyProfile.targetCountries.join(" · ")}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-[#17365D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102642]"
            >
              Save company settings
            </button>
          </div>
        </form>

        {/* Notifications & Team */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Bell className="h-4 w-4 text-[#17365D]" />
              <h2 className="text-base font-bold text-[#17365D]">Notification preferences</h2>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <label className="flex items-center justify-between">
                <span>Weekly market & tariff access alerts</span>
                <input
                  type="checkbox"
                  checked={notifySignals}
                  onChange={(e) => setNotifySignals(e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <span>New high-confidence buyer candidate digests</span>
                <input
                  type="checkbox"
                  checked={notifyBuyers}
                  onChange={(e) => setNotifyBuyers(e.target.checked)}
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Users className="h-4 w-4 text-[#17365D]" />
              <h2 className="text-base font-bold text-[#17365D]">Team members</h2>
            </div>
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-[#F5F7FA] p-2.5">
                <div>
                  <p className="font-semibold text-[#1F2937]">{companyProfile.contactName}</p>
                  <p className="text-[#667085]">{companyProfile.email}</p>
                </div>
                <span className="rounded bg-[#D9EAF7] px-2 py-0.5 text-[11px] font-semibold text-[#17365D]">
                  Admin
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#F5F7FA] p-2.5">
                <div>
                  <p className="font-semibold text-[#1F2937]">Sana Tariq</p>
                  <p className="text-[#667085]">Compliance & Merchandising Lead</p>
                </div>
                <span className="rounded bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-[#667085]">
                  Analyst
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Private Data Uploads */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#198754]" />
              <h2 className="text-base font-bold text-[#17365D]">
                Data uploads (Private Business Data)
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSimulateUpload}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#17365D] hover:bg-[#D9EAF7]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Upload private document</span>
            </button>
          </div>

          <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/70 p-3 text-xs text-[#198754]">
            <strong>Permission notice:</strong> Uploaded catalogs, FOB pricing sheets, and audit
            PDFs stay strictly inside <strong>{companyProfile.companyName}</strong>’s private
            workspace. They are never displayed publicly or used to train shared models across
            other exporters.
          </div>

          <div className="space-y-2">
            {uploadedFiles.length === 0 ? (
              <p className="text-xs text-[#667085]">No private files currently stored.</p>
            ) : (
              uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#17365D]">{file.fileName}</p>
                    <p className="text-[11px] text-[#667085]">
                      {file.category} · {file.sizeLabel} · Uploaded {file.uploadedAt} ·{" "}
                      <span className="text-[#198754]">{file.scopeNote}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteUploadedFile(file.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#B42318] hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete file</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Privacy, Language, Subscription */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Privacy & Deletion */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#17365D]" />
              <h2 className="text-sm font-bold text-[#17365D]">Privacy & data deletion</h2>
            </div>
            <p className="text-xs text-[#667085]">
              Export your saved workspace data or permanently purge uploaded files and notes.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={exportAllWorkspaceData}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#17365D] hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export workspace data (JSON)</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-[#B42318] hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete private workspace data</span>
              </button>
            </div>
          </section>

          {/* Language Preference */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-[#17365D]" />
              <h2 className="text-sm font-bold text-[#17365D]">Language preference</h2>
            </div>
            <p className="text-xs text-[#667085]">
              English is primary; Urdu, Roman Urdu, and Arabic dictionary hooks are ready.
            </p>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </section>

          {/* Subscription */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[#17365D]" />
              <h2 className="text-sm font-bold text-[#17365D]">Subscription</h2>
            </div>
            <div className="rounded-lg bg-[#F5F7FA] p-3 text-xs">
              <p className="font-bold text-[#17365D]">Exporter Intelligence Pro</p>
              <p className="mt-0.5 text-[#667085]">PKR 45,000 / month · Active until Dec 2026</p>
            </div>
            <p className="text-[11px] text-[#667085]">
              Includes multi-country HS benchmarks, buyer verification logs, and PDF reports.
            </p>
          </section>
        </div>

        {/* Confirm Deletion Modal */}
        {confirmDeleteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <h3 className="text-base font-bold text-[#B42318]">
                Delete private workspace data?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                This will remove all uploaded company files, saved markets, and private buyer notes
                from your browser workspace. Public trade datasets remain unaffected.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteOpen(false)}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#667085]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearPrivateData();
                    setConfirmDeleteOpen(false);
                  }}
                  className="rounded-lg bg-[#B42318] px-4 py-2 text-xs font-semibold text-white hover:bg-red-800"
                >
                  Confirm delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
