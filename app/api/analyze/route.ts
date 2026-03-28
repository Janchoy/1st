import { NextRequest } from "next/server";
import { DEMO_EVIDENCE, DEMO_COMPANY, DEMO_PRODUCT } from "@/lib/demo-data";
import { performResearch } from "@/lib/research";
import { analyzeProduct } from "@/lib/analysis";
import type { ProgressEvent, AnalysisResult } from "@/lib/types";

export const maxDuration = 120;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: NextRequest) {
  const { company, product, competitors, mode } = await req.json();

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: ProgressEvent) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
        );
      };

      try {
        if (mode === "demo") {
          send({
            type: "progress",
            step: 1,
            total: 4,
            message: "Loading synthetic research dataset (Demo Mode)",
          });
          await sleep(600);

          send({
            type: "progress",
            step: 2,
            total: 4,
            message: `Processing ${DEMO_EVIDENCE.length} synthetic evidence sources`,
          });
          await sleep(800);

          send({
            type: "progress",
            step: 3,
            total: 4,
            message: "Running commercial diagnostics against evidence base",
          });

          const result = await analyzeProduct(
            DEMO_COMPANY,
            DEMO_PRODUCT,
            "HealthGrid Systems ImagingFlow Pro, Luminex Health OrchestraScan",
            DEMO_EVIDENCE,
            (msg) => {
              send({ type: "progress", step: 3, total: 4, message: msg });
            }
          );

          result.metadata.mode = "demo";
          result.metadata.company = company || DEMO_COMPANY;
          result.metadata.product = product || DEMO_PRODUCT;

          send({
            type: "progress",
            step: 4,
            total: 4,
            message: "Formatting executive brief",
          });
          await sleep(400);

          send({ type: "complete", result });
        } else {
          // Live mode
          if (!process.env.TAVILY_API_KEY) {
            throw new Error(
              "Live Mode requires a TAVILY_API_KEY. Add it to .env.local or use Demo Mode."
            );
          }

          let step = 1;
          const totalSteps = 5;

          send({
            type: "progress",
            step: step++,
            total: totalSteps,
            message: `Initiating deep research on ${company} — ${product}`,
          });

          const evidence = await performResearch(
            company,
            product,
            competitors,
            (msg) => {
              send({ type: "progress", step: 2, total: totalSteps, message: msg });
            }
          );

          if (evidence.length === 0) {
            throw new Error(
              "No public sources found for this product. Try different search terms or use Demo Mode."
            );
          }

          send({
            type: "progress",
            step: 3,
            total: totalSteps,
            message: `Analyzing ${evidence.length} evidence items`,
          });

          const result: AnalysisResult = await analyzeProduct(
            company,
            product,
            competitors,
            evidence,
            (msg) => {
              send({ type: "progress", step: 4, total: totalSteps, message: msg });
            }
          );

          send({
            type: "progress",
            step: 5,
            total: totalSteps,
            message: "Finalizing executive brief",
          });
          await sleep(300);

          send({ type: "complete", result });
        }
      } catch (err) {
        send({
          type: "error",
          message:
            err instanceof Error ? err.message : "Analysis failed unexpectedly",
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
