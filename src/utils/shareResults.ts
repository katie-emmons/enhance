export function scoreToSquares(score: number): string {
  const greenSquares = score / 200;
  const whiteSquares = 5 - greenSquares;

  return "🟩".repeat(greenSquares) + "⬜".repeat(whiteSquares);
}
export function generateShareText(
  scores: Record<string, number>,
  challengeDate: string
): string {
  const header = `ENHANCE | ${challengeDate}`;

  const rows = Object.entries(scores).map(
    ([category, score]) =>
      `${category} ${scoreToSquares(score)}`
  );

  return [header, "", ...rows].join("\n");
}

