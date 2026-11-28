"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BUYER_LEADS,
  DEFAULT_COMPANY_PROFILE,
  INITIAL_REPORTS,
  INITIAL_RESEARCH_MESSAGES,
  INITIAL_UPLOADED_FILES,
  MARKET_OPPORTUNITIES,
  buildResearchAnswer,
} from "@/data/mockData";
import {
  BuyerLead,
  BuyerStatus,
  CompanyProfile,
  ExportReport,
  LanguageCode,
  MarketOpportunity,
  ResearchMessage,
  UploadedFileItem,
} from "@/types/trade";

interface ToastPayload {
  id: string;
  title: string;
  detail?: string;
  tone?: "success" | "info" | "warning";
}

interface AppContextValue {
  isAuthenticated: boolean;
  loginDemo: (email?: string) => void;
  logout: () => void;
  companyProfile: CompanyProfile;
  updateCompanyProfile: (patch: Partial<CompanyProfile>) => void;
  activeWorkspace: string;
  setActiveWorkspace: (ws: string) => void;
  selectedProduct: string;
  setSelectedProduct: (product: string) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  markets: MarketOpportunity[];
  savedMarketIds: string[];
  toggleSaveMarket: (marketId: string) => void;
  buyers: BuyerLead[];
  toggleSaveBuyer: (buyerId: string) => void;
  toggleOutreachList: (buyerId: string) => void;
  addBuyerNote: (buyerId: string, text: string) => void;
  markBuyerContacted: (buyerId: string) => void;
  updateBuyerStatus: (buyerId: string, status: BuyerStatus) => void;
  researchMessages: ResearchMessage[];
  askResearchQuestion: (question: string) => ResearchMessage;
  toggleSaveResearchAnswer: (messageId: string) => void;
  rateResearchAnswer: (messageId: string, helpful: boolean) => void;
  reportOutdatedAnswer: (messageId: string) => void;
  reports: ExportReport[];
  generateReport: (input: {
    title?: string;
    product: string;
    hsCode: string;
    countries: string[];
    reportType: ExportReport["reportType"];
    timePeriod: string;
    includeBuyerDiscovery: boolean;
    includeMarketAccess: boolean;
    includeCompetitorAnalysis: boolean;
  }) => ExportReport;
  uploadedFiles: UploadedFileItem[];
  addUploadedFile: (file: { fileName: string; sizeLabel: string; category: string }) => void;
  deleteUploadedFile: (fileId: string) => void;
  exportAllWorkspaceData: () => void;
  clearPrivateData: () => void;
  toast: ToastPayload | null;
  showToast: (title: string, detail?: string, tone?: ToastPayload["tone"]) => void;
  dismissToast: () => void;
}

const STORAGE_KEY = "pakistan-export-copilot-state-v1";

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>(DEFAULT_COMPANY_PROFILE);
  const [activeWorkspace, setActiveWorkspace] = useState("Textile and Home Goods");
  const [selectedProduct, setSelectedProduct] = useState("Cotton Towels");
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [savedMarketIds, setSavedMarketIds] = useState<string[]>(["de-towels", "uk-bed-linen"]);
  const [buyers, setBuyers] = useState<BuyerLead[]>(BUYER_LEADS);
  const [researchMessages, setResearchMessages] = useState<ResearchMessage[]>(INITIAL_RESEARCH_MESSAGES);
  const [reports, setReports] = useState<ExportReport[]>(INITIAL_REPORTS);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileItem[]>(INITIAL_UPLOADED_FILES);
  const [toast, setToast] = useState<ToastPayload | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.isAuthenticated === "boolean") setIsAuthenticated(parsed.isAuthenticated);
        if (parsed.companyProfile) setCompanyProfile(parsed.companyProfile);
        if (parsed.activeWorkspace) setActiveWorkspace(parsed.activeWorkspace);
        if (parsed.selectedProduct) setSelectedProduct(parsed.selectedProduct);
        if (parsed.language) setLanguage(parsed.language);
        if (Array.isArray(parsed.savedMarketIds)) setSavedMarketIds(parsed.savedMarketIds);
        if (Array.isArray(parsed.buyers)) setBuyers(parsed.buyers);
        if (Array.isArray(parsed.researchMessages)) setResearchMessages(parsed.researchMessages);
        if (Array.isArray(parsed.reports)) setReports(parsed.reports);
        if (Array.isArray(parsed.uploadedFiles)) setUploadedFiles(parsed.uploadedFiles);
      }
    } catch {
      // Ignore invalid persisted state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isAuthenticated,
          companyProfile,
          activeWorkspace,
          selectedProduct,
          language,
          savedMarketIds,
          buyers,
          researchMessages,
          reports,
          uploadedFiles,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    isAuthenticated,
    companyProfile,
    activeWorkspace,
    selectedProduct,
    language,
    savedMarketIds,
    buyers,
    researchMessages,
    reports,
    uploadedFiles,
  ]);

  const showToast = (title: string, detail?: string, tone: ToastPayload["tone"] = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToast({ id, title, detail, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 4000);
  };

  const dismissToast = () => setToast(null);

  const loginDemo = (email?: string) => {
    setIsAuthenticated(true);
    if (email) {
      setCompanyProfile((prev) => ({ ...prev, email }));
    }
    showToast("Signed in to Faisalabad Terry Mills workspace", "Session initialized with illustrative trade data.");
  };

  const logout = () => {
    setIsAuthenticated(false);
    showToast("Signed out", "Workspace session closed.", "info");
  };

  const updateCompanyProfile = (patch: Partial<CompanyProfile>) => {
    setCompanyProfile((prev) => ({ ...prev, ...patch }));
  };

  const toggleSaveMarket = (marketId: string) => {
    const market = MARKET_OPPORTUNITIES.find((m) => m.id === marketId);
    setSavedMarketIds((prev) => {
      const exists = prev.includes(marketId);
      const next = exists ? prev.filter((id) => id !== marketId) : [...prev, marketId];
      showToast(
        exists ? `Removed ${market?.country ?? "market"} from saved` : `Saved ${market?.country ?? "market"}`,
        exists ? "You can re-add it anytime from Market Opportunity Finder." : "Available in Saved Markets & Buyers."
      );
      return next;
    });
  };

  const toggleSaveBuyer = (buyerId: string) => {
    setBuyers((prev) =>
      prev.map((b) => {
        if (b.id !== buyerId) return b;
        const nextStatus: BuyerStatus = b.status === "Saved" ? "Researching" : "Saved";
        showToast(
          nextStatus === "Saved" ? `Saved ${b.companyName}` : `Moved ${b.companyName} to Researching`,
          "Saved buyers appear in your Saved Items workspace."
        );
        return {
          ...b,
          status: nextStatus,
          timeline: [
            {
              id: `tl-${Date.now()}`,
              date: "28 Nov 2026",
              status: nextStatus === "Saved" ? "Saved buyer" : "Removed from Saved",
              detail: `Status updated by ${companyProfile.contactName}.`,
            },
            ...b.timeline,
          ],
        };
      })
    );
  };

  const toggleOutreachList = (buyerId: string) => {
    setBuyers((prev) =>
      prev.map((b) => {
        if (b.id !== buyerId) return b;
        const next = !b.inOutreachList;
        showToast(
          next ? `Added ${b.companyName} to Outreach List` : `Removed ${b.companyName} from Outreach List`,
          "Verify buying activity and contact details before commercial outreach."
        );
        return {
          ...b,
          inOutreachList: next,
          status: next && b.status === "New" ? "Outreach List" : b.status,
          timeline: [
            {
              id: `tl-${Date.now()}`,
              date: "28 Nov 2026",
              status: next ? "Added to Outreach List" : "Removed from Outreach List",
              detail: "Outreach shortlist updated.",
            },
            ...b.timeline,
          ],
        };
      })
    );
  };

  const addBuyerNote = (buyerId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setBuyers((prev) =>
      prev.map((b) => {
        if (b.id !== buyerId) return b;
        return {
          ...b,
          notes: [
            {
              id: `note-${Date.now()}`,
              author: companyProfile.contactName,
              createdAt: "28 Nov 2026",
              text: trimmed,
            },
            ...b.notes,
          ],
          timeline: [
            {
              id: `tl-${Date.now()}`,
              date: "28 Nov 2026",
              status: "Note added",
              detail: trimmed,
            },
            ...b.timeline,
          ],
        };
      })
    );
    showToast("Note saved to buyer profile");
  };

  const markBuyerContacted = (buyerId: string) => {
    setBuyers((prev) =>
      prev.map((b) => {
        if (b.id !== buyerId) return b;
        return {
          ...b,
          status: "Contacted",
          timeline: [
            {
              id: `tl-${Date.now()}`,
              date: "28 Nov 2026",
              status: "Marked as Contacted",
              detail: `Initial commercial outreach logged by ${companyProfile.contactName}.`,
            },
            ...b.timeline,
          ],
        };
      })
    );
    showToast("Marked buyer as Contacted", "Logged in contact status timeline.");
  };

  const updateBuyerStatus = (buyerId: string, status: BuyerStatus) => {
    setBuyers((prev) =>
      prev.map((b) =>
        b.id === buyerId
          ? {
              ...b,
              status,
              timeline: [
                {
                  id: `tl-${Date.now()}`,
                  date: "28 Nov 2026",
                  status: `Status changed to ${status}`,
                  detail: `Updated by ${companyProfile.contactName}.`,
                },
                ...b.timeline,
              ],
            }
          : b
      )
    );
    showToast(`Buyer status updated to ${status}`);
  };

  const askResearchQuestion = (question: string) => {
    const userMsg: ResearchMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      timestamp: "Just now",
      question,
    };
    const assistantMsg = buildResearchAnswer(question);
    setResearchMessages((prev) => [...prev, userMsg, assistantMsg]);
    return assistantMsg;
  };

  const toggleSaveResearchAnswer = (messageId: string) => {
    setResearchMessages((prev) =>
      prev.map((m) => {
        if (m.id !== messageId) return m;
        const next = !m.saved;
        showToast(
          next ? "Research answer saved" : "Removed from saved research",
          next ? "Accessible anytime under Saved Items." : undefined
        );
        return { ...m, saved: next };
      })
    );
  };

  const rateResearchAnswer = (messageId: string, helpful: boolean) => {
    setResearchMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, helpful } : m))
    );
    showToast(helpful ? "Marked answer useful" : "Feedback recorded", "Thank you for helping calibrate Copilot.");
  };

  const reportOutdatedAnswer = (messageId: string) => {
    setResearchMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, reportedOutdated: true } : m))
    );
    showToast("Outdated data flag logged", "Flagged for source freshness review.", "warning");
  };

  const generateReport: AppContextValue["generateReport"] = (input) => {
    const created: ExportReport = {
      id: `rep-${Date.now()}`,
      title:
        input.title?.trim() ||
        `${input.product} ${input.reportType.toLowerCase()} report (${input.countries.slice(0, 2).join(", ")})`,
      reportType: input.reportType,
      product: input.product,
      hsCode: input.hsCode,
      countries: input.countries.length ? input.countries : ["Germany"],
      createdDate: "28 Nov 2026",
      updatedDate: "28 Nov 2026",
      confidence: "High",
      status: "Ready",
      summary: `Structured ${input.reportType.toLowerCase()} analysis for ${input.product} (HS ${input.hsCode}) across ${input.countries.join(", ")} covering ${input.timePeriod}.`,
      keyFindings: [
        `Evaluated demand scale, 3-year growth, and Pakistani export share for ${input.product} (HS ${input.hsCode}).`,
        input.includeMarketAccess
          ? "Included tariff preference checks (EU GSP+ / UK DCTS / GCC) and certification prerequisites."
          : "Focused on core demand and price realization metrics.",
        input.includeBuyerDiscovery
          ? "Attached illustrative buyer candidate shortlist with verification dates and outreach angles."
          : "Buyer discovery appendix omitted by user configuration.",
      ],
      includedSections: {
        buyerDiscovery: input.includeBuyerDiscovery,
        marketAccess: input.includeMarketAccess,
        competitorAnalysis: input.includeCompetitorAnalysis,
      },
      sources: ["UN Comtrade", "Pakistan Bureau of Statistics", "WTO Tariff & Trade Data", "ITC Trade Map"],
      dataLimitation: `Generated from illustrative workspace dataset (${input.timePeriod}). Validate buyer contacts and live tariffs prior to commercial offers.`,
    };
    setReports((prev) => [created, ...prev]);
    showToast("Export report generated", created.title);
    return created;
  };

  const addUploadedFile = (file: { fileName: string; sizeLabel: string; category: string }) => {
    const newItem: UploadedFileItem = {
      id: `up-${Date.now()}`,
      fileName: file.fileName,
      uploadedAt: "28 Nov 2026",
      sizeLabel: file.sizeLabel,
      category: file.category,
      scopeNote: `Private to ${companyProfile.companyName} workspace only — never shared publicly`,
    };
    setUploadedFiles((prev) => [newItem, ...prev]);
    showToast("Private document uploaded", "Scoped exclusively to your company workspace.");
  };

  const deleteUploadedFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
    showToast("Uploaded file deleted", "Removed from workspace storage.", "info");
  };

  const exportAllWorkspaceData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      companyProfile,
      savedMarketIds,
      buyers: buyers.map((b) => ({
        id: b.id,
        companyName: b.companyName,
        status: b.status,
        notes: b.notes,
      })),
      reports,
      uploadedFiles,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pakistan-export-copilot-workspace-export.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Workspace data exported", "Downloaded JSON archive of your private workspace.");
  };

  const clearPrivateData = () => {
    setUploadedFiles([]);
    setSavedMarketIds([]);
    setBuyers((prev) => prev.map((b) => ({ ...b, notes: [], inOutreachList: false, status: "New" })));
    showToast("Private workspace uploads & notes cleared", "Public market reference datasets remain available.", "info");
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        loginDemo,
        logout,
        companyProfile,
        updateCompanyProfile,
        activeWorkspace,
        setActiveWorkspace,
        selectedProduct,
        setSelectedProduct,
        language,
        setLanguage,
        markets: MARKET_OPPORTUNITIES,
        savedMarketIds,
        toggleSaveMarket,
        buyers,
        toggleSaveBuyer,
        toggleOutreachList,
        addBuyerNote,
        markBuyerContacted,
        updateBuyerStatus,
        researchMessages,
        askResearchQuestion,
        toggleSaveResearchAnswer,
        rateResearchAnswer,
        reportOutdatedAnswer,
        reports,
        generateReport,
        uploadedFiles,
        addUploadedFile,
        deleteUploadedFile,
        exportAllWorkspaceData,
        clearPrivateData,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
