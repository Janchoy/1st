"use client";

interface LoadingStateProps {
  company: string;
  product: string;
  mode: "live" | "demo";
  steps: Array<{ step: number; total: number; message: string }>;
}

export function LoadingState({
  company,
  product,
  mode,
  steps,
}: LoadingStateProps) {
  const latest = steps[steps.length - 1];
  const progress = latest ? (latest.step / latest.total) * 100 : 0;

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
          {mode === "demo" && (
            <span className="text-xs font-medium px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded">
              Demo Mode
            </span>
          )}
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-lg px-6 py-16">
          {/* Animated indicator */}
          <div className="flex items-center gap-3 mb-10">
            <div className="relative w-4 h-4">
              <span className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40" />
              <span className="relative block w-4 h-4 bg-accent rounded-full" />
            </div>
            <span className="section-label">Research in progress</span>
          </div>

          {/* Product context */}
          <div className="mb-10">
            <h1 className="text-2xl font-semibold text-ink tracking-tight mb-1">
              {product}
            </h1>
            <p className="text-ink-3 text-sm">{company}</p>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="h-0.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-700 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Steps log */}
          <div className="space-y-3">
            {steps.map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-0.5">
                  {i < steps.length - 1 ? (
                    <span className="block w-4 h-4 rounded-full bg-positive flex items-center justify-center">
                      <svg
                        width="8"
                        height="8"
                        viewBox="0 0 8 8"
                        fill="none"
                        className="text-white"
                      >
                        <path
                          d="M1 4l2 2 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  ) : (
                    <span className="block w-4 h-4 rounded-full border-2 border-accent bg-accent-light" />
                  )}
                </span>
                <p
                  className={`text-sm leading-snug ${
                    i === steps.length - 1
                      ? "text-ink font-medium"
                      : "text-ink-4 line-through decoration-ink-4/40"
                  }`}
                >
                  {s.message}
                </p>
              </div>
            ))}

            {/* Pending indicator */}
            <div className="flex items-start gap-3 opacity-40">
              <span className="block flex-shrink-0 mt-0.5 w-4 h-4 rounded-full border-2 border-border" />
              <p className="text-sm text-ink-4">Compiling executive brief...</p>
            </div>
          </div>

          {/* Mode note */}
          <p className="text-2xs text-ink-4 mt-10">
            {mode === "demo"
              ? "Using synthetic NorthBridge Imaging / FlowScan Connect dataset"
              : "Retrieving and analyzing live public sources"}
          </p>
        </div>
      </div>
    </div>
  );
}
