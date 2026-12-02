import type { Puzzle } from "../data/puzzles";

export function normalizeAnswer(answer: string): string {
  return answer
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function isCorrectGuess(
  guess: string,
  puzzle: Puzzle
): boolean {
  const normalizedGuess = normalizeAnswer(guess);

  if (normalizedGuess === "") {
    return false;
  }

  const validAnswers = [
    puzzle.answer,
    ...(puzzle.acceptedAnswers ?? [])
  ];

  return validAnswers.some(
    answer => normalizeAnswer(answer) === normalizedGuess
  );
}
