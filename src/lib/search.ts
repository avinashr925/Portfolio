import { projectsConfig, type Project } from '@/config/projects';

export interface SearchResultItem {
  project: Project;
  similarityScore: number;
  matchedTerms: string[];
  explanation: string;
}

export interface SearchExecutionResult {
  query: string;
  results: SearchResultItem[];
  executionTimeMs: number;
}

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'in',
  'is', 'it', 'of', 'on', 'or', 'that', 'the', 'to', 'with',
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && !STOPWORDS.has(t));
}

export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  const len = Math.min(vecA.length, vecB.length);
  for (let i = 0; i < len; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

function projectDocumentTokens(project: Project): string[] {
  const parts = [
    project.title,
    project.subtitle,
    project.outcome,
    project.category,
    project.description,
    ...project.technologies,
    project.caseStudy.problem,
    project.caseStudy.approach,
    project.caseStudy.implementation,
  ];
  return tokenize(parts.join(' '));
}

/**
 * Pure in-process TF-IDF + cosine similarity ranking across portfolio projects.
 */
export function searchProjects(
  query: string,
  options?: { minScore?: number; limit?: number }
): SearchExecutionResult {
  const startTime = Date.now();
  const trimmed = query.trim();
  const queryTokens = tokenize(trimmed);

  if (!trimmed || queryTokens.length === 0) {
    return {
      query: trimmed,
      results: [],
      executionTimeMs: 0,
    };
  }

  const docs = projectsConfig.map((project) => ({
    project,
    tokens: projectDocumentTokens(project),
  }));

  const vocabSet = new Set<string>(queryTokens);
  for (const doc of docs) {
    for (const token of doc.tokens) vocabSet.add(token);
  }
  const vocab = Array.from(vocabSet);

  const docFreq = new Map<string, number>();
  for (const term of vocab) {
    let df = 0;
    for (const doc of docs) {
      if (doc.tokens.includes(term)) df += 1;
    }
    docFreq.set(term, df);
  }

  const totalDocs = docs.length;
  const idf = (term: string): number => {
    const df = docFreq.get(term) ?? 0;
    return Math.log((totalDocs + 1) / (df + 1)) + 1;
  };

  const toTfIdfVector = (tokens: string[]): number[] => {
    const counts = new Map<string, number>();
    for (const t of tokens) counts.set(t, (counts.get(t) ?? 0) + 1);
    const len = tokens.length || 1;
    return vocab.map((term) => ((counts.get(term) ?? 0) / len) * idf(term));
  };

  const queryVec = toTfIdfVector(queryTokens);

  const scored: SearchResultItem[] = docs.map(({ project, tokens }) => {
    const docVec = toTfIdfVector(tokens);
    const tokenSet = new Set(tokens);
    const matchedTerms = Array.from(
      new Set(queryTokens.filter((t) => tokenSet.has(t)))
    );

    const cosine = cosineSimilarity(queryVec, docVec);
    // Boost exact technology tag overlap while staying bounded in [0, 1]
    const tagMatchCount = project.technologies.filter((tech) =>
      queryTokens.some((qt) => tech.toLowerCase().includes(qt))
    ).length;
    const score = Math.min(1, cosine + tagMatchCount * 0.08);

    const explanation =
      matchedTerms.length > 0
        ? `TF-IDF cosine ${(cosine * 100).toFixed(0)}% · matched terms: ${matchedTerms.join(', ')}`
        : `TF-IDF cosine ${(cosine * 100).toFixed(0)}%`;

    return {
      project,
      similarityScore: Math.round(score * 100) / 100,
      matchedTerms,
      explanation,
    };
  });

  scored.sort((a, b) => b.similarityScore - a.similarityScore);

  const minScore = options?.minScore ?? 0.05;
  const limit = options?.limit ?? 3;
  const results = scored
    .filter((item) => item.similarityScore >= minScore)
    .slice(0, limit);

  return {
    query: trimmed,
    results,
    executionTimeMs: Date.now() - startTime,
  };
}
