import Anthropic from "@anthropic-ai/sdk";
import type { EvidenceItem, AnalysisResult } from "./types";

const client = new Anthropic();

const SYSTEM_PROMPT = `You are a senior MedTech product and commercialization strategist with deep expertise in imaging systems, workflow integration, and portfolio strategy. You produce evidence-based analysis for board-level decision-making.

Your analysis:
- Distinguishes clearly between FACT (directly evidenced), INFERENCE (reasonably derived from evidence), and RECOMMENDATION
- Cites evidence inline using [N] markers referencing the numbered evidence list
- Does not hallucinate or invent facts
- States "Based on available public evidence" when drawing inferences
- Is direct, specific, and commercially actionable

You must respond with valid JSON only — no markdown, no prose outside the JSON.`;

function buildEvidenceSummary(evidence: EvidenceItem[]): string {
  return evidence
    .map(
      (e) =>
        `[${e.id}] ${e.title} (${e.sourceType}${e.date ? `, ${e.date}` : ""})\nURL: ${e.url}\nExcerpt: ${e.excerpt}`
    )
    .join("\n\n");
}

function buildPrompt(
  company: string,
  product: string,
  competitors: string | undefined,
  evidence: EvidenceItem[]
): string {
  return `Perform a commercial diagnostic analysis for the following product.

PRODUCT: ${product}
COMPANY: ${company}
${competitors ? `KNOWN COMPETITORS: ${competitors}` : ""}

EVIDENCE BASE (${evidence.length} items):
${buildEvidenceSummary(evidence)}

Produce a structured JSON analysis following this exact schema. Use [N] citation markers inline within text fields to reference evidence items. Distinguish FACT vs INFERENCE clearly.

Required JSON structure:
{
  "executiveSummary": "2-3 sentences summarizing why this product may be underperforming commercially. Include [N] citations. Be specific.",
  "confidenceLevel": "High|Medium|Low",
  "confidenceRationale": "1-2 sentences explaining the confidence level based on evidence quality and quantity",
  "productOverview": "Paragraph describing what the product is, what it claims to do, and how it positions itself. Use [N] citations.",
  "findings": [
    {
      "title": "Short finding title",
      "content": "2-3 sentence finding with [N] citations. Label as FACT: or INFERENCE: at the start.",
      "citations": [1, 2],
      "type": "fact|inference"
    }
  ],
  "breakdownPoints": [
    {
      "title": "Short breakdown point title",
      "description": "Specific description of where commercial execution is failing, with [N] citations",
      "citations": [1, 2],
      "severity": "critical|significant|moderate"
    }
  ],
  "businessImpact": "Paragraph on the business consequences of these commercial gaps. Include financial, strategic, and competitive implications. Use [N] citations.",
  "commercialRecommendations": [
    {
      "title": "Recommendation title",
      "description": "Specific, actionable recommendation",
      "type": "commercial",
      "priority": "high|medium"
    }
  ],
  "productRecommendations": [
    {
      "title": "Recommendation title",
      "description": "Specific, actionable recommendation",
      "type": "product",
      "priority": "high|medium"
    }
  ],
  "researchScope": "What sources were found and what they cover",
  "limitations": "What evidence was missing, weak, or unavailable that limits analysis confidence"
}

Requirements:
- findings: 4-6 items covering positioning, workflow integration, commercial clarity, competitive context
- breakdownPoints: 3-5 items, at least one "critical"
- commercialRecommendations: exactly 3 items
- productRecommendations: exactly 2 items
- All [N] citations must reference valid evidence IDs from the list above
- Do not invent facts not present in the evidence`;
}

export async function analyzeProduct(
  company: string,
  product: string,
  competitors: string | undefined,
  evidence: EvidenceItem[],
  onProgress: (msg: string) => void
): Promise<AnalysisResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not configured. Please add it to your .env.local file."
    );
  }

  onProgress("Synthesizing evidence with commercial strategy framework");

  const prompt = buildPrompt(company, product, competitors, evidence);

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });

  onProgress("Structuring executive brief");

  const rawText =
    message.content[0].type === "text" ? message.content[0].text : "";

  let parsed;
  try {
    // Strip any markdown code fences if present
    const cleaned = rawText
      .replace(/^```json\n?/, "")
      .replace(/\n?```$/, "")
      .trim();
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("Failed to parse analysis response. Please try again.");
  }

  return {
    executiveSummary: parsed.executiveSummary || "",
    confidenceLevel: parsed.confidenceLevel || "Medium",
    confidenceRationale: parsed.confidenceRationale || "",
    productOverview: parsed.productOverview || "",
    findings: parsed.findings || [],
    breakdownPoints: parsed.breakdownPoints || [],
    businessImpact: parsed.businessImpact || "",
    commercialRecommendations: parsed.commercialRecommendations || [],
    productRecommendations: parsed.productRecommendations || [],
    researchScope: parsed.researchScope || "",
    limitations: parsed.limitations || "",
    evidence,
    metadata: {
      company,
      product,
      competitors,
      mode: "live",
      generatedAt: new Date().toISOString(),
      sourcesAnalyzed: evidence.length,
    },
  };
}
