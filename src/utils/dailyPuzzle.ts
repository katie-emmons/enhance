import type { Puzzle } from "../data/puzzles";
import { schedule } from "../data/schedule";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Fixed fallback schedule
const FALLBACK_START = "2026-12-10";
const FALLBACK_LENGTH = 20;

export function getDailyPuzzle(
  puzzles: Puzzle[],
  category: string,
  date: string
): Puzzle | undefined {
  // Look up the scheduled puzzle
  let puzzleId = schedule[date]?.[category];

  // Use the fallback if no puzzle is scheduled
  if (puzzleId === undefined) {
    const start = Date.parse(`${FALLBACK_START}T00:00:00Z`);
    const current = Date.parse(`${date}T00:00:00Z`);

    const dayIndex = Math.floor(
      (current - start) / MS_PER_DAY
    );

    const fallbackIndex =
      ((dayIndex % FALLBACK_LENGTH) + FALLBACK_LENGTH) %
      FALLBACK_LENGTH;

    const fallbackDate = new Date(
      start + fallbackIndex * MS_PER_DAY
    ).toISOString().slice(0, 10);

    puzzleId = schedule[fallbackDate]?.[category];
  }

  // Find the corresponding puzzle
  return puzzles.find(
    (puzzle) =>
      puzzle.id === puzzleId &&
      puzzle.category === category
  );
}