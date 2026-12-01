"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobileClose = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    mobileClose.current?.focus();
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener("change", onDesktop);
    return () => desktop.removeEventListener("change", onDesktop);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    requestAnimationFrame(() => mobileToggle.current?.focus());
  };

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
        label: `${m.country} — ${m.product}`,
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
    <div
      className="min-h-screen bg-bg text-text"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (mobileMenuOpen) closeMobileMenu();
        setSearchFocused(false);
        setNotifOpen(false);
        setUserMenuOpen(false);
      }}
    >
      <a href="#workspace-content" className="skip-link" inert={mobileMenuOpen}>Skip to workspace content</a>
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={`workspace-sidebar fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-slate-200 bg-white transition-all duration-200 xl:flex ${
          sidebarCollapsed ? "w-[76px]" : "w-[252px]"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
              <Compass className="h-5 w-5" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight text-navy">PakTrader</p>
                <p className="truncate text-[11px] font-medium text-blue">Export intelligence</p>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((v) => !v)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-md p-1.5 text-muted hover:bg-slate-100 hover:text-navy xl:inline-flex"
          >
            {sidebarCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>

        <nav className="workspace-nav flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={sidebarCollapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue ${
                  active
                    ? "bg-light-blue/70 text-navy font-semibold"
                    : "text-muted hover:bg-slate-100 hover:text-text"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-navy" : "text-muted"}`} />
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {!sidebarCollapsed && (
          <div className="border-t border-slate-200 p-3">
            <div className="rounded-xl border border-slate-200 bg-bg p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-muted">Your export workspace</span>
                <Shield className="h-3.5 w-3.5 text-green" aria-hidden="true" />
              </div>
              <p className="mt-1 text-sm font-semibold text-navy">{activeWorkspace}</p>
              <div className="mt-1 flex items-center justify-between text-xs text-muted">
                <span>Pakistan</span>
                <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-navy border border-slate-200">
                  Demo
                </span>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex xl:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <div role="dialog" aria-modal="true" aria-label="Workspace navigation" className="relative flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-white">
                  <Compass className="h-4 w-4" />
                </div>
                <span className="text-sm font-bold text-navy">PakTrader</span>
              </div>
              <button
                type="button"
                ref={mobileClose}
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-muted hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="workspace-nav flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active ? "bg-light-blue text-navy font-semibold" : "text-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-slate-200 p-4">
              <div className="rounded-xl border border-slate-200 bg-bg p-3">
                <p className="text-[11px] font-medium text-muted">Your export workspace</p>
                <p className="mt-0.5 text-sm font-semibold text-navy">{activeWorkspace}</p>
                <p className="mt-0.5 text-xs text-muted">Pakistan · Demo workspace</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div
        inert={mobileMenuOpen}
        className={`workspace-wrapper flex min-h-screen min-w-0 flex-col transition-all duration-200 ${
          sidebarCollapsed ? "xl:pl-[76px]" : "xl:pl-[252px]"
        }`}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              ref={mobileToggle}
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-navy hover:bg-slate-50 xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Workspace / Company Selector */}
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-bg px-3 py-1.5 xl:flex">
              <Building2 className="h-4 w-4 text-navy" />
              <select
                aria-label="Select workspace"
                value={activeWorkspace}
                onChange={(e) => setActiveWorkspace(e.target.value)}
                className="bg-transparent text-xs font-semibold text-navy focus:outline-none"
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
          <div
            className="relative min-w-0 max-w-md flex-1"
            onFocus={() => setSearchFocused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setSearchFocused(false);
            }}
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search markets, HS codes, buyers"
              aria-label="Global trade search"
              className="w-full rounded-lg border border-slate-200 bg-bg py-1.5 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-light-blue"
            />
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full z-40 mt-1.5 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          router.push(item.href);
                          setSearchQuery("");
                          setSearchFocused(false);
                        }}
                        className="flex w-full flex-col rounded-lg px-3 py-2 text-left hover:bg-bg"
                      >
                        <span className="text-sm font-medium text-text">{item.label}</span>
                        <span className="text-xs text-muted">{item.sub}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="px-3 py-2 text-xs text-muted">No matching markets, buyers, or reports.</p>
                )}
              </div>
            )}
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 xl:flex">
              <Languages className="h-3.5 w-3.5 text-muted" />
              <select
                aria-label="Interface language preference"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs font-medium text-text focus:outline-none"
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
              className="hidden items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-dark sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-light-blue" />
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
                aria-expanded={notifOpen}
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-muted hover:bg-slate-50 hover:text-navy"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-[min(20rem,calc(100vw-6rem))] rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-semibold text-navy">Recent market signals</span>
                    <span className="text-[11px] text-muted">4 updates</span>
                  </div>
                  <div className="mt-2 space-y-2">
                    {MARKET_SIGNALS.map((sig) => (
                      <Link
                        key={sig.id}
                        href={sig.link}
                        onClick={() => setNotifOpen(false)}
                        className="block rounded-lg p-2 hover:bg-bg"
                      >
                        <p className="text-xs font-medium text-text">{sig.text}</p>
                        <p className="mt-0.5 text-[11px] text-muted">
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
                aria-expanded={userMenuOpen}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white py-1 pl-1.5 pr-2.5 hover:bg-slate-50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-light-blue text-xs font-bold text-navy">
                  AR
                </span>
                <span className="hidden text-left text-xs xl:block">
                  <span className="block font-semibold text-text">{companyProfile.contactName}</span>
                  <span className="block text-[10px] text-muted">{companyProfile.city}, PK</span>
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-muted" />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="text-xs font-semibold text-text">{companyProfile.contactName}</p>
                    <p className="truncate text-[11px] text-muted">{companyProfile.companyName}</p>
                    <p className="mt-1 text-[10px] text-blue">
                      Language: {activeLang.nativeLabel}
                    </p>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    <Link
                      href="/settings"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium text-text hover:bg-bg"
                    >
                      Workspace & Privacy Settings
                    </Link>
                    <Link
                      href="/onboarding"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium text-text hover:bg-bg"
                    >
                      Re-run Onboarding Wizard
                    </Link>
                    <Link
                      href="/"
                      onClick={() => setUserMenuOpen(false)}
                      className="block rounded-lg px-3 py-1.5 text-xs font-medium text-text hover:bg-bg"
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
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-medium text-red hover:bg-red-50"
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
        <main id="workspace-content" tabIndex={-1} className="workspace-main min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 xl:pb-8">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        inert={mobileMenuOpen}
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white xl:hidden"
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
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center py-2 text-[11px] font-medium ${
                active ? "bg-light-blue text-navy font-bold" : "text-muted"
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
