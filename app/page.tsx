import { InputForm } from "@/components/InputForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper flex flex-col">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container-page py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-ink rounded-sm" />
            <span className="font-semibold text-sm tracking-tight text-ink">
              LaunchLens
            </span>
          </div>
          <span className="text-xs text-ink-4 hidden md:block">
            MedTech Commercial Diagnostics
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="w-full max-w-xl">
          {/* Hero */}
          <div className="mb-12">
            <p className="section-label mb-5">Research Engine</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink tracking-tight leading-tight mb-5 text-balance">
              Why isn&apos;t this product selling?
            </h1>
            <p className="text-base text-ink-3 leading-relaxed max-w-md">
              Deep-research commercial diagnostics for MedTech and imaging
              products. Evidence-backed analysis with full source citations.
            </p>
          </div>

          {/* Form */}
          <InputForm />
        </div>
      </main>

      {/* How it works */}
      <section className="border-t border-border py-16 bg-white">
        <div className="container-page">
          <p className="section-label mb-10">How It Works</p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Multi-Source Research",
                desc: "Searches product pages, press releases, investor materials, case studies, and competitor sites",
              },
              {
                step: "02",
                title: "Evidence Extraction",
                desc: "Extracts and chunks 12–25 evidence passages with source metadata and relevance tagging",
              },
              {
                step: "03",
                title: "Strategic Analysis",
                desc: "Applies a senior MedTech commercialization framework to identify specific commercial gaps",
              },
              {
                step: "04",
                title: "Executive Brief",
                desc: "Produces a board-level diagnostic with inline citations, findings, and actionable recommendations",
              },
            ].map((item) => (
              <div key={item.step}>
                <div className="text-2xs font-mono font-bold text-ink-4 mb-3">
                  {item.step}
                </div>
                <h3 className="text-sm font-semibold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-3 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container-page py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-ink rounded-sm" />
            <span className="text-xs font-semibold text-ink">LaunchLens</span>
          </div>
          <p className="text-2xs text-ink-4">
            Evidence-based. No hallucinations. Cites sources throughout.
          </p>
        </div>
      </footer>
    </div>
  );
}
