"use client";

import React, { useState } from "react";
import { HelpCircle, ShieldCheck, AlertTriangle, Info, Clock } from "lucide-react";
import { AccessLevel, ConfidenceLevel, FitLevel, FreshnessStatus } from "@/types/trade";

const CONFIDENCE_COPY: Record<ConfidenceLevel, string> = {
  High: "High confidence: multiple recent reliable sources agree.",
  Medium: "Medium confidence: useful evidence exists but coverage is incomplete.",
  Low: "Low confidence: directional signal only; validate before acting.",
};

export function ConfidenceBadge({
  level,
  showLabel = true,
}: {
  level: ConfidenceLevel;
  showLabel?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const styles: Record<ConfidenceLevel, string> = {
    High: "bg-[#ECFDF5] text-[#198754] border-[#A7F3D0]",
    Medium: "bg-[#FEF9E7] text-[#9A6F09] border-[#FDE68A]",
    Low: "bg-[#FEF2F2] text-[#B42318] border-[#FECACA]",
  };

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={CONFIDENCE_COPY[level]}
        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#2F75B5] ${styles[level]}`}
      >
        {level === "High" && <ShieldCheck className="h-3.5 w-3.5" />}
        {level === "Medium" && <Info className="h-3.5 w-3.5" />}
        {level === "Low" && <AlertTriangle className="h-3.5 w-3.5" />}
        <span>{showLabel ? `${level} confidence` : level}</span>
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-60 -translate-x-1/2 rounded-lg border border-slate-200 bg-[#17365D] px-3 py-2 text-left text-xs font-normal text-white shadow-lg"
        >
          {CONFIDENCE_COPY[level]}
        </span>
      )}
    </span>
  );
}

export function AccessBadge({ level }: { level: AccessLevel }) {
  const styles: Record<AccessLevel, string> = {
    Good: "bg-[#ECFDF5] text-[#198754] border-[#A7F3D0]",
    Moderate: "bg-[#FEF9E7] text-[#9A6F09] border-[#FDE68A]",
    Restricted: "bg-[#FEF2F2] text-[#B42318] border-[#FECACA]",
  };

  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${styles[level]}`}>
      {level}
    </span>
  );
}

export function FitBadge({ level }: { level: FitLevel }) {
  const styles: Record<FitLevel, string> = {
    Strong: "bg-[#D9EAF7] text-[#17365D] border-[#B6D4EC]",
    Medium: "bg-slate-100 text-slate-700 border-slate-200",
    Developing: "bg-[#FEF9E7] text-[#9A6F09] border-[#FDE68A]",
  };

  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${styles[level]}`}>
      {level}
    </span>
  );
}

export function FreshnessBadge({ status }: { status: FreshnessStatus }) {
  const styles: Record<FreshnessStatus, string> = {
    Fresh: "bg-[#ECFDF5] text-[#198754] border-[#A7F3D0]",
    Aging: "bg-[#FEF9E7] text-[#9A6F09] border-[#FDE68A]",
    Expired: "bg-[#FEF2F2] text-[#B42318] border-[#FECACA]",
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status]}`}>
      <Clock className="h-3 w-3" />
      <span>{status}</span>
    </span>
  );
}

export function IllustrativeTag({ label = "Illustrative data" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-[#667085]">
      {label}
    </span>
  );
}

const TRADE_GLOSSARY: Record<string, string> = {
  "HS Code":
    "Harmonized System 6-digit international product classification code (e.g., 6302.60 for cotton terry toilet & kitchen linen).",
  "EU GSP+":
    "EU Special Incentive Arrangement granting Pakistan 0% preferential customs duty on eligible textile lines, contingent on conventions & REX origin.",
  REX: "Registered Exporter system required by EU customs to claim 0% GSP+ duty on consignments above EUR 6,000.",
  "UK DCTS":
    "UK Developing Countries Trading Scheme providing Enhanced Preferences (0% duty) for eligible Pakistani textile exports.",
  "OEKO-TEX":
    "Independent textile safety certification verifying products are free from harmful chemical levels (widely required in Germany & EU).",
  "SASO SABER":
    "Saudi Standards, Metrology and Quality Organization electronic conformity platform required for customs clearance into Saudi Arabia.",
  FOB: "Free On Board (e.g., Karachi / Port Qasim): seller clears export customs and loads goods onto the vessel.",
  MFN: "Most-Favoured-Nation standard tariff rate charged to countries without a preferential trade agreement.",
};

export function TradeTermTooltip({ term }: { term: keyof typeof TRADE_GLOSSARY | string }) {
  const [open, setOpen] = useState(false);
  const definition = TRADE_GLOSSARY[term] || "Standard international trade & customs compliance term.";

  return (
    <span
      className="relative inline-flex items-center gap-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className="border-b border-dotted border-slate-400">{term}</span>
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={`Explain ${term}`}
        className="text-[#667085] hover:text-[#17365D] focus:outline-none focus:ring-1 focus:ring-[#2F75B5] rounded"
      >
        <HelpCircle className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-lg border border-slate-200 bg-[#17365D] p-2.5 text-left text-xs font-normal leading-relaxed text-white shadow-lg"
        >
          <span className="block font-semibold text-[#D9EAF7]">{term}</span>
          {definition}
        </span>
      )}
    </span>
  );
}
