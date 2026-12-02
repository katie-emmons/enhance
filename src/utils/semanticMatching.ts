import { pipeline } from "@huggingface/transformers";

const modelPromise = pipeline(
  "feature-extraction",
  "Xenova/all-MiniLM-L6-v2",
  { dtype: "q8" }
);

export async function getEmbedding(text: string): Promise<number[]> {
  const model = await modelPromise;

  const output = await model(text, {
    pooling: "mean",
    normalize: true,
  });

  return Array.from(output.data);
}
export function cosineSimilarity(
  a: number[],
  b: number[]
): number {
  if (a.length !== b.length || a.length === 0) {
    throw new Error("Embedding dimensions must match.");
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    magnitudeA += a[i] ** 2;
    magnitudeB += b[i] ** 2;
  }

  return dotProduct / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB));
}
export async function semanticSimilarity(
  textA: string,
  textB: string
): Promise<number> {
  const [embeddingA, embeddingB] = await Promise.all([
    getEmbedding(textA),
    getEmbedding(textB),
  ]);

  return cosineSimilarity(embeddingA, embeddingB);
}
