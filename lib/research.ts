import type { EvidenceItem } from "./types";

interface TavilyResult {
  title: string;
  url: string;
  content: string;
  raw_content?: string;
  score: number;
  published_date?: string;
}

function classifySourceType(url: string, title: string): string {
  const urlLower = url.toLowerCase();
  const titleLower = title.toLowerCase();

  if (
    urlLower.includes("investor") ||
    urlLower.includes("/ir/") ||
    urlLower.includes("sec.gov") ||
    titleLower.includes("investor")
  )
    return "Investor Materials";
  if (
    urlLower.includes("press-release") ||
    urlLower.includes("newsroom") ||
    urlLower.includes("/news/") ||
    titleLower.includes("press release") ||
    titleLower.includes("announces")
  )
    return "Press Release";
  if (
    urlLower.includes("case-study") ||
    urlLower.includes("customer-story") ||
    titleLower.includes("case study")
  )
    return "Case Study";
  if (urlLower.endsWith(".pdf") || urlLower.includes("/pdf/"))
    return "PDF Document";
  if (
    urlLower.includes("/product") ||
    urlLower.includes("/solutions") ||
    urlLower.includes("/platform")
  )
    return "Product Page";
  if (
    urlLower.includes("earnings") ||
    titleLower.includes("earnings") ||
    titleLower.includes("quarterly")
  )
    return "Earnings/Financial";
  if (
    titleLower.includes("analyst") ||
    titleLower.includes("report") ||
    titleLower.includes("market")
  )
    return "Analyst/Market Report";

  return "Web Source";
}

function inferEvidenceType(content: string): "direct" | "inference" {
  const inferenceKeywords = [
    "suggest",
    "may indicate",
    "likely",
    "appears to",
    "could mean",
    "implies",
  ];
  const lower = content.toLowerCase();
  return inferenceKeywords.some((kw) => lower.includes(kw))
    ? "inference"
    : "direct";
}

function truncateExcerpt(text: string, maxLength = 400): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).replace(/\s\S*$/, "") + "...";
}

async function tavilySearch(
  query: string,
  apiKey: string
): Promise<TavilyResult[]> {
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      query,
      search_depth: "advanced",
      include_answer: false,
      include_raw_content: false,
      max_results: 5,
    }),
  });

  if (!response.ok) {
    throw new Error(`Tavily search failed: ${response.status}`);
  }

  const data = await response.json();
  return data.results || [];
}

function generateQueries(
  company: string,
  product: string,
  competitors?: string
): string[] {
  const queries = [
    `${company} ${product} product overview`,
    `${company} ${product} press release announcement`,
    `${company} ${product} case study clinical results`,
    `${company} imaging workflow commercial performance revenue`,
    `${product} workflow integration radiology`,
    `${company} investor relations funding`,
  ];

  if (competitors) {
    const competitorList = competitors
      .split(/[,;]/)
      .map((c) => c.trim())
      .slice(0, 2);
    for (const comp of competitorList) {
      queries.push(`${comp} radiology workflow platform comparison`);
    }
  } else {
    queries.push(`radiology workflow software market competition 2024`);
    queries.push(`${product} alternatives competitors imaging`);
  }

  return queries;
}

export async function performResearch(
  company: string,
  product: string,
  competitors: string | undefined,
  onProgress: (msg: string) => void
): Promise<EvidenceItem[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) {
    throw new Error(
      "TAVILY_API_KEY is not configured. Please add it to your .env.local file to use Live Mode."
    );
  }

  const queries = generateQueries(company, product, competitors);
  onProgress(`Searching ${queries.length} query vectors across public sources`);

  const allResults: TavilyResult[] = [];
  const seenUrls = new Set<string>();

  for (let i = 0; i < queries.length; i++) {
    onProgress(
      `Retrieving sources (${i + 1}/${queries.length}): "${queries[i]}"`
    );
    try {
      const results = await tavilySearch(queries[i], apiKey);
      for (const r of results) {
        if (!seenUrls.has(r.url)) {
          seenUrls.add(r.url);
          allResults.push(r);
        }
      }
    } catch {
      // Continue if one query fails
    }
  }

  onProgress(
    `Retrieved ${allResults.length} unique sources — extracting evidence`
  );

  const evidence: EvidenceItem[] = allResults
    .slice(0, 25)
    .map((result, index) => {
      const content = result.raw_content || result.content || "";
      return {
        id: index + 1,
        title: result.title,
        url: result.url,
        sourceType: classifySourceType(result.url, result.title),
        date: result.published_date,
        excerpt: truncateExcerpt(content),
        relevanceTag: classifySourceType(result.url, result.title),
        evidenceType: inferEvidenceType(content),
        fullContent: content.substring(0, 2000),
        synthetic: false,
      };
    });

  onProgress(`Extracted ${evidence.length} evidence items — beginning analysis`);
  return evidence;
}
