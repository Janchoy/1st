"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, FlaskConical, Globe, ChevronDown } from "lucide-react";

export function InputForm() {
  const router = useRouter();
  const [company, setCompany] = useState("");
  const [product, setProduct] = useState("");
  const [competitors, setCompetitors] = useState("");
  const [mode, setMode] = useState<"live" | "demo">("live");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !product.trim()) return;

    const params = new URLSearchParams({
      company: company.trim(),
      product: product.trim(),
      mode,
    });
    if (competitors.trim()) {
      params.set("competitors", competitors.trim());
    }

    router.push(`/analysis?${params.toString()}`);
  };

  const isValid = company.trim() && product.trim();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-1 bg-paper-dark border border-border inline-flex w-full">
        <button
          type="button"
          onClick={() => setMode("live")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all ${
            mode === "live"
              ? "bg-white text-ink border border-border shadow-sm"
              : "text-ink-3 hover:text-ink"
          }`}
        >
          <Globe size={14} />
          Live Public Research
        </button>
        <button
          type="button"
          onClick={() => setMode("demo")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all ${
            mode === "demo"
              ? "bg-white text-ink border border-border shadow-sm"
              : "text-ink-3 hover:text-ink"
          }`}
        >
          <FlaskConical size={14} />
          Demo Mode
        </button>
      </div>

      {mode === "demo" && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-4 py-3">
          Demo Mode uses a synthetic NorthBridge Imaging / FlowScan Connect
          dataset to show expected output quality. No live search is performed.
        </div>
      )}

      {mode === "live" && (
        <div className="text-xs text-ink-3 bg-paper-dark border border-border px-4 py-3">
          Live Mode retrieves and analyzes public web sources about your
          product. Requires TAVILY_API_KEY and ANTHROPIC_API_KEY configured in
          .env.local.
        </div>
      )}

      {/* Company */}
      <div>
        <label className="block text-xs font-semibold text-ink mb-2">
          Company Name <span className="text-critical">*</span>
        </label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder={mode === "demo" ? "e.g. NorthBridge Imaging" : "e.g. Siemens Healthineers"}
          className="w-full px-4 py-3 text-sm bg-white border border-border text-ink placeholder:text-ink-4 focus:outline-none focus:border-accent transition-colors"
          required
        />
      </div>

      {/* Product */}
      <div>
        <label className="block text-xs font-semibold text-ink mb-2">
          Product / Platform Name <span className="text-critical">*</span>
        </label>
        <input
          type="text"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder={mode === "demo" ? "e.g. FlowScan Connect" : "e.g. AI-Rad Companion"}
          className="w-full px-4 py-3 text-sm bg-white border border-border text-ink placeholder:text-ink-4 focus:outline-none focus:border-accent transition-colors"
          required
        />
      </div>

      {/* Advanced: Competitors */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-1.5 text-xs text-ink-3 hover:text-ink transition-colors"
        >
          <ChevronDown
            size={13}
            className={`transition-transform ${showAdvanced ? "rotate-180" : ""}`}
          />
          {showAdvanced ? "Hide" : "Add"} optional context
        </button>

        {showAdvanced && (
          <div className="mt-3">
            <label className="block text-xs font-semibold text-ink mb-2">
              Known Competitors{" "}
              <span className="text-ink-4 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={competitors}
              onChange={(e) => setCompetitors(e.target.value)}
              placeholder="e.g. Philips HealthSuite, GE Command Center"
              className="w-full px-4 py-3 text-sm bg-white border border-border text-ink placeholder:text-ink-4 focus:outline-none focus:border-accent transition-colors"
            />
            <p className="text-2xs text-ink-4 mt-1.5">
              Separate multiple competitors with commas
            </p>
          </div>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!isValid}
        className="w-full flex items-center justify-center gap-3 py-4 bg-ink text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ink-2 transition-colors group"
      >
        Generate Deep Research Brief
        <ArrowRight
          size={15}
          className="group-hover:translate-x-0.5 transition-transform"
        />
      </button>

      <p className="text-2xs text-ink-4 text-center">
        Analysis uses public sources and cites evidence throughout. No data is
        stored.
      </p>
    </form>
  );
}
