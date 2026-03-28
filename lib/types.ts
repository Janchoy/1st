export interface AnalysisRequest {
  company: string;
  product: string;
  competitors?: string;
  mode: "live" | "demo";
}

export interface EvidenceItem {
  id: number;
  title: string;
  url: string;
  sourceType: string;
  date?: string;
  excerpt: string;
  relevanceTag: string;
  evidenceType: "direct" | "inference";
  fullContent?: string;
  synthetic?: boolean;
}

export interface Finding {
  title: string;
  content: string;
  citations: number[];
  type: "fact" | "inference";
}

export interface BreakdownPoint {
  title: string;
  description: string;
  citations: number[];
  severity: "critical" | "significant" | "moderate";
}

export interface Recommendation {
  title: string;
  description: string;
  type: "commercial" | "product";
  priority: "high" | "medium";
}

export interface AnalysisResult {
  executiveSummary: string;
  confidenceLevel: "High" | "Medium" | "Low";
  confidenceRationale: string;
  productOverview: string;
  findings: Finding[];
  breakdownPoints: BreakdownPoint[];
  businessImpact: string;
  commercialRecommendations: Recommendation[];
  productRecommendations: Recommendation[];
  researchScope: string;
  limitations: string;
  evidence: EvidenceItem[];
  metadata: {
    company: string;
    product: string;
    competitors?: string;
    mode: "live" | "demo";
    generatedAt: string;
    sourcesAnalyzed: number;
  };
}

export type ProgressEvent =
  | { type: "progress"; step: number; total: number; message: string }
  | { type: "complete"; result: AnalysisResult }
  | { type: "error"; message: string };
