"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Globe,
  GitCompareArrows,
  Users,
  Sparkles,
  FileText,
  Bookmark,
  Database,
  Settings,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  Building2,
  Shield,
  LogOut,
  Languages,
  PanelLeftClose,
  PanelLeftOpen,
  Compass,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LANGUAGE_OPTIONS, MARKET_SIGNALS } from "@/data/mockData";
import { ToastBanner } from "@/components/ui/States";
import { LanguageCode } from "@/types/trade";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Market Opportunities", href: "/opportunities", icon: Globe },
  { label: "Country Comparison", href: "/compare", icon: GitCompareArrows },
  { label: "Buyer Discovery", href: "/buyers", icon: Users },
  { label: "AI Research Assistant", href: "/assistant", icon: Sparkles },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Saved Items", href: "/saved", icon: Bookmark },
  { label: "Data Sources", href: "/sources", icon: Database },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    companyProfile,
    activeWorkspace,
    setActiveWorkspace,
    language,
    setLanguage,
    markets,
    buyers,
    reports,
    toast,
    dismissToast,
    logout,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const marketMatches = markets
      .filter(
        (m) =>
          m.country.toLowerCase().includes(q) ||
          m.product.toLowerCase().includes(q) ||
          m.hsCode.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((m) => ({
        id: m.id,
        label: `${m.flag} ${m.country} — ${m.product}`,
        sub: `HS ${m.hsCode} · Score ${m.opportunityScore}/100`,
        href: `/opportunities?country=${encodeURIComponent(m.country)}`,
      }));
    const buyerMatches = buyers
      .filter((b) => b.companyName.toLowerCase().includes(q) || b.country.toLowerCase().includes(q))
      .slice(0, 3)
      .map((b) => ({
        id: b.id,
        label: b.companyName,
        sub: `${b.country} · ${b.buyerType} · Illustrative`,
        href: `/buyers/${b.id}`,
      }));
    const reportMatches = reports
      .filter((r) => r.title.toLowerCase().includes(q))
      .slice(0, 2)
      .map((r) => ({
        id: r.id,
        label: r.title,
        sub: `Report · ${r.updatedDate}`,
        href: "/reports",
      }));
    return [...marketMatches, ...buyerMatches, ...reportMatches];
  }, [searchQuery, markets, buyers, reports]);

  const activeLang = LANGUAGE_OPTIONS.find((l) => l.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1F2937]">
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-slate-200 bg-white transition-all duration-200 md:flex ${
          sidebarCollapsed ? "w-[76px]" : "w-[252px]"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#17365D] text-white">
              <Compass className="h-5 w-5" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight text-[#17365D]">Pakistan Export</p>
                <p className="truncate text-[11px] font-medium text-[#2F75B5]">Copilot Intelligence</p>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((v) => !v)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-md p-1.5 text-[#667085] hover:bg-slate-100 hover:text-[#17365D] md:inline-flex"
          >
            {sidebarCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                title={sidebarCollapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#2F75B5] ${
                  active
                    ? "bg-[#D9EAF7]/70 text-[#17365D] font-semibold"
                    : "text-[#667085] hover:bg-slate-100 hover:text-[#1F2937]"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#17365D]" : "text-[#667085]"}`} />
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {!sidebarCollapsed && (
          <div className="border-t border-slate-200 p-3">
            <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#667085]">Your export workspace</span>
                <Shield className="h-3.5 w-3.5 text-[#198754]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-sm font-semibold text-[#17365D]">{activeWorkspace}</p>
              <div className="mt-1 flex items-center justify-between text-xs text-[#667085]">
                <span>Pakistan</span>
                <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#17365D] border border-slate-200">
                  Private
                </span>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#17365D] text-white">
                  <Compass className="h-4 w-4" />
                </div>
                <span className="text-sm font-bold text-[#17365D]">Pakistan Export Copilot</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-[#667085] hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active ? "bg-[#D9EAF7] text-[#17365D] font-semibold" : "text-[#667085]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-slate-200 p-4">
              <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3">
                <p className="text-[11px] font-medium text-[#667085]">Your export workspace</p>
                <p className="mt-0.5 text-sm font-semibold text-[#17365D]">{activeWorkspace}</p>
                <p className="mt-0.5 text-xs text-[#667085]">Pakistan · Private Tenant</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div
        className={`flex min-h-screen flex-col transition-all duration-200 ${
          sidebarCollapsed ? "md:pl-[76px]" : "md:pl-[252px]"
        }`}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-[#17365D] hover:bg-slate-50 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Workspace / Company Selector */}
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-1.5 sm:flex">
              <Building2 className="h-4 w-4 text-[#17365D]" />
              <select
                aria-label="Select workspace"
                value={activeWorkspace}
                onChange={(e) => setActiveWorkspace(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#17365D] focus:outline-none"
              >
                <option value="Textile and Home Goods">
                  {companyProfile.companyName.split(" Pvt.")[0]} · Textile and Home Goods
                </option>
                <option value="Hospitality & Institutional Linen">
                  {companyProfile.companyName.split(" Pvt.")[0]} · Institutional Linen
                </option>
              </select>
            </div>
          </div>

          {/* Global Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search countries, HS codes (6302.60), buyers..."
              aria-label="Global trade search"
              className="w-full rounded-lg border border-slate-200 bg-[#F5F7FA] py-1.5 pl-9 pr-3 text-sm text-[#1F2937] placeholder:text-[#667085] focus:border-[#2F75B5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
            />
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full z-40 mt-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={() => {
                          router.push(item.href);
                          setSearchQuery("");
                        }}
                        className="flex w-full flex-col rounded-lg px-3 py-2 text-left hover:bg-[#F5F7FA]"
                      >
                        <span className="text-sm font-medium text-[#1F2937]">{item.label}</span>
                        <span className="text-xs text-[#667085]">{item.sub}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="px-3 py-2 text-xs text-[#667085]">No matching markets, buyers, or reports.</p>
                )}
              </div>
            )}
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 lg:flex">
              <Languages className="h-3.5 w-3.5 text-[#667085]" />
              <select
                aria-label="Interface language preference"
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

            {/* Ask Copilot Button */}
            <Link
              href="/assistant"
              className="hidden items-center gap-1.5 rounded-lg bg-[#17365D] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#102642] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D9EAF7]" />
              <span>Ask Copilot</span>
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setUserMenuOpen(false);
                }}
                aria-label="Market notifications"
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-[#667085] hover:bg-slate-50 hover:text-[#17365D]"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#2F75B5]" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-semibold text-[#17365D]">Recent market signals</span>
                    <span className="text-[11px] text-[#667085]">4 updates</span>
                  </div>
                  <div className="mt-2 space-y-2">
                    {MARKET_SIGNALS.map((sig) => (
                      <Link
                        key={sig.id}
                        href={sig.link}
                        onClick={() => setNotifOpen(false)}
                        className="block rounded-lg p-2 hover:bg-[#F5F7FA]"
                      >
                        <p className="text-xs font-medium text-[#1F2937]">{sig.text}</p>
                        <p className="mt-0.5 text-[11px] text-[#667085]">
                          {sig.type} · {sig.date}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Avatar Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setUserMenuOpen((o) => !o);
                  setNotifOpen(false);
                }}
                aria-label="User account menu"
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white py-1 pl-1.5 pr-2.5 hover:bg-slate-50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#D9EAF7] text-xs font-bold text-[#17365D]">
                  AR
                </span>
                <span className="hidden text-left text-xs lg:block">
                  <span className="block font-semibold text-[#1F2937]">{companyProfile.contactName}</span>
                  <span className="block text-[10px] text-[#667085]">{companyProfile.city}, PK</span>
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#667085]" />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="text-xs font-semibold text-[#1F2937]">{companyProfile.contactName}</p>
                    <p className="truncate text-[11px] text-[#667085]">{companyProfile.companyName}</p>
                    <p className="mt-1 text-[10px] text-[#2F75B5]">
                      Language: {activeLang.nativeLabel}
                    </p>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <Link
                      href="/settings"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#1F2937] hover:bg-[#F5F7FA]"
                    >
                      Workspace & Privacy Settings
                    </Link>
                    <Link
                      href="/onboarding"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#1F2937] hover:bg-[#F5F7FA]"
                    >
                      Re-run Onboarding Wizard
                    </Link>
                    <Link
                      href="/"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#1F2937] hover:bg-[#F5F7FA]"
                    >
                      Public Landing Page
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        logout();
                        router.push("/login");
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium text-[#B42318] hover:bg-red-50"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 md:pb-8">{children}</main>
      </div>

      {/* Sticky Mobile Ask Copilot Button */}
      <Link
        href="/assistant"
        className="fixed bottom-16 right-4 z-30 inline-flex items-center gap-1.5 rounded-full bg-[#17365D] px-4 py-2.5 text-xs font-semibold text-white shadow-lg md:hidden"
      >
        <Sparkles className="h-4 w-4 text-[#D9EAF7]" />
        <span>Ask Copilot</span>
      </Link>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white md:hidden"
      >
        {[
          { label: "Home", href: "/dashboard", icon: LayoutDashboard },
          { label: "Markets", href: "/opportunities", icon: Globe },
          { label: "Buyers", href: "/buyers", icon: Users },
          { label: "Copilot", href: "/assistant", icon: Sparkles },
          { label: "Saved", href: "/saved", icon: Bookmark },
        ].map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 text-[11px] font-medium ${
                active ? "text-[#17365D] font-semibold" : "text-[#667085]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {toast && (
        <ToastBanner
          title={toast.title}
          detail={toast.detail}
          tone={toast.tone}
          onDismiss={dismissToast}
        />
      )}
    </div>
  );
}
