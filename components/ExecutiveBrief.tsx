"use client";

import { useState } from "react";
import {
  AlertTriangle,
  TrendingDown,
  Target,
  BarChart2,
  BookOpen,
  ExternalLink,
  Printer,
  ChevronRight,
} from "lucide-react";
import type { AnalysisResult, EvidenceItem } from "@/lib/types";
import { renderWithCitations } from "./CitationLink";
import { EvidenceModal } from "./EvidenceModal";

interface ExecutiveBriefProps {
  result: AnalysisResult;
}

function ConfidenceBadge({ level }: { level: string }) {
  const styles = {
    High: "bg-positive-light text-positive border-green-200",
    Medium: "bg-warning-light text-warning border-amber-200",
    Low: "bg-critical-light text-critical border-red-200",
  };
  const style = styles[level as keyof typeof styles] || styles.Medium;
  return (
    <span
      className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded border ${style}`}
    >
      {level} Confidence
    </span>
  );
}

function SeverityBadge({ severity }: { severity: string }) {
  if (severity === "critical") return <span className="badge-critical">Critical</span>;
  if (severity === "significant") return <span className="badge-significant">Significant</span>;
  return <span className="badge-moderate">Moderate</span>;
}

function TypeBadge({ type }: { type: string }) {
  if (type === "fact") return <span className="badge-fact">Fact</span>;
  return <span className="badge-inference">Inference</span>;
}

export function ExecutiveBrief({ result }: ExecutiveBriefProps) {
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(null);

  const onCitationClick = (id: number) => {
    const item = result.evidence.find((e) => e.id === id);
    if (item) setSelectedEvidence(item);
  };

  const generatedDate = new Date(result.metadata.generatedAt).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <>
      <div className="min-h-screen bg-paper pb-24">
        {/* Header */}
        <header className="border-b border-border bg-white sticky top-0 z-10 no-print">
          <div className="container-page py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-ink rounded-sm" />
              <span className="font-semibold text-sm tracking-tight text-ink">
                LaunchLens
              </span>
            </div>
            <div className="flex items-center gap-3">
              {result.metadata.mode === "demo" && (
                <span className="text-xs font-medium px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded">
                  Demo Mode — Synthetic Data
                </span>
              )}
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 text-xs text-ink-3 hover:text-ink px-3 py-1.5 border border-border hover:border-border-strong transition-colors"
              >
                <Printer size={13} />
                Print / PDF
              </button>
              <a
                href="/"
                className="flex items-center gap-2 text-xs font-medium bg-ink text-white px-3 py-1.5 hover:bg-ink-2 transition-colors"
              >
                New Analysis
              </a>
            </div>
          </div>
        </header>

        {/* Demo Mode Banner */}
        {result.metadata.mode === "demo" && (
          <div className="bg-amber-50 border-b border-amber-200 no-print">
            <div className="container-page py-3">
              <p className="text-xs text-amber-800 font-medium">
                Demo Mode — Synthetic Example Data. This analysis is based on a
                fictional company (NorthBridge Imaging) and product (FlowScan
                Connect) created to demonstrate output quality. All sources are
                synthetic.
              </p>
            </div>
          </div>
        )}

        <div className="container-page pt-12">
          {/* Document header */}
          <div className="mb-12 pb-8 border-b border-border">
            <p className="section-label mb-4">Executive Diagnostic Brief</p>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight mb-2">
                  {result.metadata.product}
                </h1>
                <p className="text-ink-3 text-base">{result.metadata.company}</p>
                {result.metadata.competitors && (
                  <p className="text-ink-4 text-xs mt-1">
                    Competitive context: {result.metadata.competitors}
                  </p>
                )}
              </div>
              <div className="flex flex-col items-start md:items-end gap-2 flex-shrink-0">
                <ConfidenceBadge level={result.confidenceLevel} />
                <p className="text-2xs text-ink-4">
                  {result.metadata.sourcesAnalyzed} sources analyzed
                </p>
                <p className="text-2xs text-ink-4">{generatedDate}</p>
              </div>
            </div>
          </div>

          {/* 1. Executive Summary */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">1</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Executive Summary
              </h2>
            </div>
            <div className="pl-8">
              <div className="bg-white border border-border p-6">
                <p className="text-base text-ink leading-relaxed">
                  {renderWithCitations(result.executiveSummary, onCitationClick)}
                </p>
                {result.confidenceRationale && (
                  <p className="text-xs text-ink-3 mt-4 pt-4 border-t border-border">
                    <span className="font-medium text-ink-2">Confidence basis:</span>{" "}
                    {result.confidenceRationale}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 2. Product Overview */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">2</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Product Overview
              </h2>
            </div>
            <div className="pl-8">
              <p className="text-sm text-ink-2 leading-relaxed">
                {renderWithCitations(result.productOverview, onCitationClick)}
              </p>
            </div>
          </section>

          {/* 3. Evidence-Based Findings */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">3</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Evidence-Based Findings
              </h2>
            </div>
            <div className="pl-8 space-y-4">
              {result.findings.map((finding, i) => (
                <div key={i} className="card p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-sm font-semibold text-ink">
                      {finding.title}
                    </h3>
                    <TypeBadge type={finding.type} />
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    {renderWithCitations(finding.content, onCitationClick)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Where It Likely Breaks Down */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">4</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Where It Likely Breaks Down
              </h2>
            </div>
            <div className="pl-8 space-y-4">
              {result.breakdownPoints.map((point, i) => (
                <div key={i} className="card p-5 border-l-2 border-l-critical">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle size={14} className="text-critical flex-shrink-0 mt-0.5" />
                      <h3 className="text-sm font-semibold text-ink">
                        {point.title}
                      </h3>
                    </div>
                    <SeverityBadge severity={point.severity} />
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed pl-5">
                    {renderWithCitations(point.description, onCitationClick)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Business Impact */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">5</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Business Impact
              </h2>
            </div>
            <div className="pl-8">
              <div className="flex items-start gap-3">
                <TrendingDown size={16} className="text-critical flex-shrink-0 mt-0.5" />
                <p className="text-sm text-ink-2 leading-relaxed">
                  {renderWithCitations(result.businessImpact, onCitationClick)}
                </p>
              </div>
            </div>
          </section>

          {/* 6. Recommendations */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">6</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Recommendations
              </h2>
            </div>
            <div className="pl-8">
              {result.commercialRecommendations.length > 0 && (
                <div className="mb-6">
                  <p className="section-label mb-3 flex items-center gap-2">
                    <Target size={12} />
                    Commercial
                  </p>
                  <div className="space-y-3">
                    {result.commercialRecommendations.map((rec, i) => (
                      <div key={i} className="card p-4 flex items-start gap-4">
                        <div className="flex-shrink-0 w-6 h-6 bg-accent-light border border-blue-200 flex items-center justify-center">
                          <span className="text-2xs font-bold text-accent">{i + 1}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-ink">
                              {rec.title}
                            </h4>
                            {rec.priority === "high" && (
                              <span className="text-2xs font-semibold text-accent bg-accent-light px-1.5 py-0.5 border border-blue-200 rounded">
                                Priority
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-ink-2 leading-relaxed">
                            {rec.description}
                          </p>
                        </div>
                        <ChevronRight size={14} className="text-ink-4 flex-shrink-0 mt-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.productRecommendations.length > 0 && (
                <div>
                  <p className="section-label mb-3 flex items-center gap-2">
                    <BarChart2 size={12} />
                    Product / Workflow
                  </p>
                  <div className="space-y-3">
                    {result.productRecommendations.map((rec, i) => (
                      <div key={i} className="card p-4 flex items-start gap-4">
                        <div className="flex-shrink-0 w-6 h-6 bg-paper-dark border border-border flex items-center justify-center">
                          <span className="text-2xs font-bold text-ink-3">{i + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-ink mb-1">
                            {rec.title}
                          </h4>
                          <p className="text-sm text-ink-2 leading-relaxed">
                            {rec.description}
                          </p>
                        </div>
                        <ChevronRight size={14} className="text-ink-4 flex-shrink-0 mt-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 7. Supporting Evidence Trail */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">7</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Supporting Evidence Trail
              </h2>
            </div>
            <div className="pl-8">
              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-paper border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-ink-3 w-8">#</th>
                        <th className="text-left py-3 px-4 font-semibold text-ink-3">Title</th>
                        <th className="text-left py-3 px-4 font-semibold text-ink-3 hidden md:table-cell">
                          Source Type
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-ink-3 hidden lg:table-cell">
                          Date
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-ink-3 hidden md:table-cell">
                          Relevance
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-ink-3 hidden lg:table-cell">
                          Type
                        </th>
                        <th className="py-3 px-4 w-8" />
                      </tr>
                    </thead>
                    <tbody>
                      {result.evidence.map((item, i) => (
                        <tr
                          key={item.id}
                          className={`border-b border-border cursor-pointer hover:bg-accent-light transition-colors ${
                            i % 2 === 0 ? "bg-white" : "bg-paper/50"
                          }`}
                          onClick={() => setSelectedEvidence(item)}
                        >
                          <td className="py-3 px-4 font-mono text-ink-4">{item.id}</td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-ink leading-snug mb-0.5 line-clamp-1">
                                {item.title}
                              </p>
                              <p className="text-ink-4 line-clamp-2 leading-snug">
                                {item.excerpt.substring(0, 120)}...
                              </p>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-ink-3 hidden md:table-cell whitespace-nowrap">
                            {item.sourceType}
                          </td>
                          <td className="py-3 px-4 text-ink-4 hidden lg:table-cell whitespace-nowrap">
                            {item.date || "—"}
                          </td>
                          <td className="py-3 px-4 text-ink-3 hidden md:table-cell">
                            {item.relevanceTag}
                          </td>
                          <td className="py-3 px-4 hidden lg:table-cell">
                            {item.evidenceType === "direct" ? (
                              <span className="badge-fact">Direct</span>
                            ) : (
                              <span className="badge-inference">Inference</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            {item.synthetic ? (
                              <span className="text-amber-500" title="Synthetic source">
                                <BookOpen size={12} />
                              </span>
                            ) : (
                              <ExternalLink size={12} className="text-ink-4" />
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* 8. Research Scope and Limits */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xs font-bold text-ink-4 w-5 text-right">8</span>
              <h2 className="text-xs font-bold tracking-widest uppercase text-ink-3">
                Research Scope and Limits
              </h2>
            </div>
            <div className="pl-8 grid md:grid-cols-2 gap-4">
              <div className="card p-5">
                <p className="section-label mb-3">Sources Analyzed</p>
                <p className="text-sm text-ink-2 leading-relaxed">
                  {result.researchScope}
                </p>
              </div>
              <div className="card p-5">
                <p className="section-label mb-3">Limitations</p>
                <p className="text-sm text-ink-2 leading-relaxed">
                  {result.limitations}
                </p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-border pt-8 text-2xs text-ink-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <p>
                LaunchLens — Evidence-based commercial diagnostics
              </p>
              <p>
                Generated {generatedDate} ·{" "}
                {result.metadata.mode === "demo" ? "Demo Mode" : "Live Research"} ·{" "}
                {result.metadata.sourcesAnalyzed} sources
              </p>
            </div>
            <p className="mt-2 leading-relaxed max-w-3xl">
              This analysis is based on publicly available information and
              AI-assisted synthesis. It reflects available evidence at time of
              generation and should be treated as a research starting point, not
              a definitive business audit. Consult primary sources and domain
              experts for strategic decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Evidence Modal */}
      <EvidenceModal
        evidence={selectedEvidence}
        onClose={() => setSelectedEvidence(null)}
      />
    </>
  );
}
