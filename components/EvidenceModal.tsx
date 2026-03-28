"use client";

import { useEffect } from "react";
import { X, ExternalLink, Tag, Calendar, Database } from "lucide-react";
import type { EvidenceItem } from "@/lib/types";

interface EvidenceModalProps {
  evidence: EvidenceItem | null;
  onClose: () => void;
}

export function EvidenceModal({ evidence, onClose }: EvidenceModalProps) {
  useEffect(() => {
    if (!evidence) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [evidence, onClose]);

  if (!evidence) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white border border-border w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div className="flex-1 pr-4">
            <div className="section-label mb-2">
              Source {evidence.id}
              {evidence.synthetic && (
                <span className="ml-2 text-amber-600">— Synthetic</span>
              )}
            </div>
            <h3 className="text-base font-semibold text-ink leading-snug">
              {evidence.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1.5 text-ink-4 hover:text-ink hover:bg-paper-dark rounded transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Metadata strip */}
        <div className="flex flex-wrap gap-4 px-6 py-3 border-b border-border bg-paper text-xs text-ink-3">
          <span className="flex items-center gap-1.5">
            <Database size={12} />
            {evidence.sourceType}
          </span>
          {evidence.date && (
            <span className="flex items-center gap-1.5">
              <Calendar size={12} />
              {evidence.date}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Tag size={12} />
            {evidence.relevanceTag}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className={
                evidence.evidenceType === "direct"
                  ? "badge-fact"
                  : "badge-inference"
              }
            >
              {evidence.evidenceType === "direct" ? "Direct Evidence" : "Inference"}
            </span>
          </span>
        </div>

        {/* URL */}
        <div className="px-6 py-3 border-b border-border bg-paper">
          {evidence.synthetic ? (
            <span className="text-xs font-mono text-ink-4 break-all">
              {evidence.url}
            </span>
          ) : (
            <a
              href={evidence.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-accent hover:underline break-all flex items-center gap-1"
            >
              {evidence.url}
              <ExternalLink size={11} className="flex-shrink-0" />
            </a>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {evidence.fullContent ? (
            <div>
              <p className="section-label mb-3">Full Source Content</p>
              <div className="text-sm text-ink-2 leading-relaxed whitespace-pre-wrap font-mono bg-paper p-4 border border-border text-[12px]">
                {evidence.fullContent}
              </div>
            </div>
          ) : (
            <div>
              <p className="section-label mb-3">Excerpt</p>
              <p className="text-sm text-ink-2 leading-relaxed">
                {evidence.excerpt}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        {evidence.synthetic && (
          <div className="px-6 py-3 border-t border-border bg-amber-50">
            <p className="text-xs text-amber-700 font-medium">
              This is synthetic data created for demonstration purposes. It does
              not represent real companies, products, or events.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
