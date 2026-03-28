"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import { LoadingState } from "@/components/LoadingState";
import { ExecutiveBrief } from "@/components/ExecutiveBrief";
import type { AnalysisResult, ProgressEvent } from "@/lib/types";

interface ProgressStep {
  step: number;
  total: number;
  message: string;
}

function AnalysisContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const company = searchParams.get("company") || "";
  const product = searchParams.get("product") || "";
  const competitors = searchParams.get("competitors") || undefined;
  const mode = (searchParams.get("mode") || "live") as "live" | "demo";

  const [steps, setSteps] = useState<ProgressStep[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!company || !product) {
      router.replace("/");
      return;
    }

    if (started.current) return;
    started.current = true;

    let buffer = "";

    async function runAnalysis() {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ company, product, competitors, mode }),
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const jsonStr = line.slice(6).trim();
            if (!jsonStr) continue;

            try {
              const event: ProgressEvent = JSON.parse(jsonStr);

              if (event.type === "progress") {
                setSteps((prev) => [
                  ...prev,
                  {
                    step: event.step,
                    total: event.total,
                    message: event.message,
                  },
                ]);
              } else if (event.type === "complete") {
                setResult(event.result);
              } else if (event.type === "error") {
                setError(event.message);
              }
            } catch {
              // Skip malformed JSON
            }
          }
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Analysis failed unexpectedly"
        );
      }
    }

    runAnalysis();
  }, [company, product, competitors, mode, router]);

  if (error) {
    return (
      <div className="min-h-screen bg-paper flex flex-col">
        <header className="border-b border-border">
          <div className="container-page py-5 flex items-center gap-3">
            <div className="w-6 h-6 bg-ink rounded-sm" />
            <span className="font-semibold text-sm tracking-tight text-ink">
              LaunchLens
            </span>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-md w-full">
            <div className="bg-critical-light border border-red-200 p-6 mb-6">
              <p className="text-xs font-semibold text-critical uppercase tracking-wider mb-2">
                Analysis Error
              </p>
              <p className="text-sm text-ink-2 leading-relaxed">{error}</p>
            </div>
            <a
              href="/"
              className="block w-full text-center py-3 bg-ink text-white text-sm font-medium hover:bg-ink-2 transition-colors"
            >
              Start New Analysis
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (result) {
    return <ExecutiveBrief result={result} />;
  }

  return (
    <LoadingState
      company={company}
      product={product}
      mode={mode}
      steps={
        steps.length > 0
          ? steps
          : [{ step: 0, total: 4, message: "Initializing research engine..." }]
      }
    />
  );
}

export default function AnalysisPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper flex items-center justify-center">
          <div className="text-sm text-ink-3">Loading...</div>
        </div>
      }
    >
      <AnalysisContent />
    </Suspense>
  );
}
