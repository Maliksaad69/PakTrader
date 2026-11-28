"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Info, SearchX, X, Inbox } from "lucide-react";

export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="h-8 w-8 rounded-lg bg-slate-200" />
      </div>
      <div className="mt-4 h-7 w-16 rounded bg-slate-200" />
      <div className="mt-2 h-3 w-36 rounded bg-slate-100" />
    </div>
  );
}

export function SkeletonTable({ rows = 4 }: { rows?: number }) {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="mb-4 h-5 w-48 rounded bg-slate-200" />
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="grid grid-cols-5 gap-4 border-t border-slate-100 pt-3">
            <div className="h-4 rounded bg-slate-200" />
            <div className="h-4 rounded bg-slate-100" />
            <div className="h-4 rounded bg-slate-200" />
            <div className="h-4 rounded bg-slate-100" />
            <div className="h-4 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9EAF7] text-[#17365D]">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#1F2937]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#667085]">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 rounded-lg bg-[#17365D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#102642] focus:outline-none focus:ring-2 focus:ring-[#2F75B5]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function NoResultsState({
  query,
  onReset,
}: {
  query?: string;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xs">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#667085]">
        <SearchX className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#1F2937]">No matching records found</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#667085]">
        {query
          ? `No verified entries matched "${query}" under your active filters. Broaden the region, confidence level, or HS code filter.`
          : "No records matched your current filter combination. Reset filters to inspect all verified markets or buyer candidates."}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#17365D] transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#2F75B5]"
      >
        Reset all filters
      </button>
    </div>
  );
}

export function ErrorBanner({
  title = "Unable to load live trade feed",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B42318]" />
        <div>
          <h4 className="text-sm font-semibold text-[#B42318]">{title}</h4>
          <p className="text-sm text-red-800">{message}</p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-[#B42318] hover:bg-red-100"
        >
          Retry check
        </button>
      )}
    </div>
  );
}

export function ToastBanner({
  title,
  detail,
  tone = "success",
  onDismiss,
}: {
  title: string;
  detail?: string;
  tone?: "success" | "info" | "warning";
  onDismiss: () => void;
}) {
  const toneClasses = {
    success: "border-[#A7F3D0] bg-white text-[#1F2937]",
    info: "border-[#B6D4EC] bg-white text-[#1F2937]",
    warning: "border-[#FDE68A] bg-white text-[#1F2937]",
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-20 right-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lg md:bottom-6 ${toneClasses[tone]}`}
    >
      {tone === "success" && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#198754]" />}
      {tone === "info" && <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2F75B5]" />}
      {tone === "warning" && <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C69214]" />}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#1F2937]">{title}</p>
        {detail && <p className="mt-0.5 text-xs text-[#667085]">{detail}</p>}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="rounded p-1 text-[#667085] hover:bg-slate-100 hover:text-[#1F2937]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
