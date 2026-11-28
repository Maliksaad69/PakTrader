export type ConfidenceLevel = "High" | "Medium" | "Low";
export type AccessLevel = "Good" | "Moderate" | "Restricted";
export type FitLevel = "Strong" | "Medium" | "Developing";
export type FreshnessStatus = "Fresh" | "Aging" | "Expired";
export type LanguageCode = "en" | "ur" | "roman-ur" | "ar";

export type BuyerType =
  | "Importer"
  | "Distributor"
  | "Wholesaler"
  | "Retailer Sourcing"
  | "Hospitality Importer";

export type BuyerStatus = "New" | "Researching" | "Saved" | "Outreach List" | "Contacted";

export interface ScoreFactor {
  label: string;
  weightPct: number;
  score: number;
  maxScore: number;
  rationale: string;
}

export interface SourceCitation {
  name: string;
  type: "Official Statistics" | "International Database" | "Tariff & Regulatory" | "Company & Directory" | "User Data";
  collectedDate: string;
  publishedDate?: string;
  url: string;
}

export interface MarketOpportunity {
  id: string;
  country: string;
  countryCode: string;
  flag: string;
  region: "Europe" | "Gulf countries" | "North America" | "Southeast Asia" | "Africa" | "Central Asia";
  product: string;
  hsCode: string;
  opportunityScore: number;
  importValueUsdM: number;
  threeYearGrowthPct: number;
  pakistanExportUsdM: number;
  pakistanExportPkrB: number;
  pakistanMarketSharePct: number;
  avgUnitValueUsdKg: number;
  pakistanFit: FitLevel;
  accessLevel: AccessLevel;
  tariffIndicator: string;
  competitionLevel: "Moderate" | "High" | "Low";
  topCompetitors: { country: string; sharePct: number }[];
  confidence: ConfidenceLevel;
  evidenceCount: number;
  lastUpdated: string;
  isNewThisWeek?: boolean;
  scoreExplanation: string[];
  scoreFactors: ScoreFactor[];
  radarScores: {
    demandSize: number;
    growthMomentum: number;
    pakistanFit: number;
    marketAccess: number;
    priceRealization: number;
  };
  accessNotes: string[];
  dataLimitations: string;
  suggestedValidationStep: string;
  sources: SourceCitation[];
  yearlyTrend: { year: string; totalImportsUsdM: number; pakistanExportsUsdM: number }[];
  monthlyDemand: { month: string; demandIndex: number; pakistanVolumeTons: number }[];
}

export interface BuyerNote {
  id: string;
  author: string;
  createdAt: string;
  text: string;
}

export interface ContactTimelineEvent {
  id: string;
  date: string;
  status: string;
  detail: string;
}

export interface BuyerLead {
  id: string;
  companyName: string;
  isIllustrative: boolean;
  country: string;
  countryCode: string;
  flag: string;
  city: string;
  website: string;
  buyerType: BuyerType;
  companySize: "SME (20-100)" | "Mid-market (100-500)" | "Enterprise (500+)";
  productCategories: string[];
  hsFocus: string[];
  productRelevance: "High" | "Medium" | "Low";
  relevanceScore: number;
  confidence: ConfidenceLevel;
  confidenceScore: number;
  evidenceSummary: string;
  evidenceFreshness: FreshnessStatus;
  lastVerified: string;
  status: BuyerStatus;
  inOutreachList: boolean;
  whyRelevant: string[];
  questionsToVerify: string[];
  suggestedOutreachAngle: string;
  dataLimitations: string;
  sources: SourceCitation[];
  notes: BuyerNote[];
  timeline: ContactTimelineEvent[];
}

export interface ResearchAnswerSection {
  title: string;
  content: string;
  bullets?: string[];
}

export interface ResearchMessage {
  id: string;
  role: "user" | "assistant";
  timestamp: string;
  question?: string;
  summaryTitle?: string;
  sections?: {
    recommendation: string;
    countryComparison: { country: string; score: number; growth: string; access: string; note: string }[];
    evidence: string[];
    accessConsiderations: string[];
    competitorContext: string;
    risks: string[];
    suggestedNextSteps: string[];
  };
  sources?: SourceCitation[];
  dataDates?: string;
  confidence?: ConfidenceLevel;
  whatThisDoesNotProve?: string;
  suggestedValidationStep?: string;
  helpful?: boolean | null;
  reportedOutdated?: boolean;
  saved?: boolean;
}

export interface ExportReport {
  id: string;
  title: string;
  reportType: "Market Opportunity" | "Buyer Discovery" | "Market Access" | "Export Trend" | "Competitor Comparison";
  product: string;
  hsCode: string;
  countries: string[];
  createdDate: string;
  updatedDate: string;
  confidence: ConfidenceLevel;
  status: "Ready" | "Updated this week" | "Draft";
  summary: string;
  keyFindings: string[];
  includedSections: {
    buyerDiscovery: boolean;
    marketAccess: boolean;
    competitorAnalysis: boolean;
  };
  sources: string[];
  dataLimitation: string;
}

export interface DataSourceItem {
  id: string;
  name: string;
  category:
    | "Pakistan official trade statistics"
    | "International trade databases"
    | "Tariff and market-access sources"
    | "Industry reports"
    | "Company and buyer sources"
    | "User-provided business data";
  lastUpdated: string;
  expectedCadence: string;
  coverage: string;
  reliability: ConfidenceLevel;
  freshness: FreshnessStatus;
  permissionNote: string;
  url: string;
  isPrivateUserUpload?: boolean;
}

export interface CompanyProfile {
  companyName: string;
  industry: string;
  city: string;
  website: string;
  exportExperience: string;
  contactName: string;
  contactRole: string;
  email: string;
  primaryProduct: string;
  hsCode: string;
  productCategory: string;
  currentExportCountries: string[];
  avgPriceUsd: string;
  avgPricePkr: string;
  moq: string;
  productionCapacity: string;
  objectives: string[];
  targetRegions: string[];
  targetCountries: string[];
  onboardingCompleted: boolean;
}

export interface UploadedFileItem {
  id: string;
  fileName: string;
  uploadedAt: string;
  sizeLabel: string;
  category: string;
  scopeNote: string;
}
