import { puzzles } from "../src/data/puzzles.ts";
import { schedule } from "../src/data/schedule.ts";
import type { Puzzle } from "../src/data/puzzles.ts";
import { writeFileSync } from "node:fs";

const categories = ["Animals", "Landmarks", "Food"];

function getUnusedPuzzles(): Record<string, Puzzle[]> {
  // Collect all previously scheduled puzzle IDs
  const scheduledIds = new Set(
    Object.values(schedule).flatMap(
      (challenge) => Object.values(challenge)
    )
  );

  // Group unused puzzles by category
  const unusedPuzzles: Record<string, Puzzle[]> = {};

  for (const category of categories) {
    unusedPuzzles[category] = puzzles.filter(
      (puzzle) =>
        puzzle.category === category &&
        !scheduledIds.has(puzzle.id)
    );
  }

  return unusedPuzzles;
}

function shufflePuzzles(puzzles: Puzzle[]): Puzzle[] {
  const shuffled = [...puzzles];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  return shuffled;
}

function addDays(date: string, days: number): string {
  const result = new Date(`${date}T00:00:00Z`);

  result.setUTCDate(result.getUTCDate() + days);

  return result.toISOString().slice(0, 10);
}

function getNextAvailableDate(): string {
  const scheduledDates = Object.keys(schedule).sort();

  const lastScheduledDate =
    scheduledDates[scheduledDates.length - 1];

  // Find the latest calendar date anywhere in the world
  const latestPlayerDate = new Date(
    Date.now() + 14 * 60 * 60 * 1000
  ).toISOString().slice(0, 10);

  // Protect existing and currently playable challenges
  const cutoffDate =
    lastScheduledDate &&
    lastScheduledDate > latestPlayerDate
      ? lastScheduledDate
      : latestPlayerDate;

  return addDays(cutoffDate, 1);
}

function generateNewChallenges(
  shuffledPuzzles: Record<string, Puzzle[]>,
  availableDays: number
): Record<string, Record<string, number>> {
  const newChallenges: Record<
    string,
    Record<string, number>
  > = {};

  const startDate = getNextAvailableDate();

  for (let i = 0; i < availableDays; i++) {
    const date = addDays(startDate, i);

    newChallenges[date] = {};

    for (const category of categories) {
      newChallenges[date][category] =
        shuffledPuzzles[category][i].id;
    }
  }

  return newChallenges;
}

function saveSchedule(
  newChallenges: Record<string, Record<string, number>>
): void {
  // Prevent existing challenges from being overwritten
  for (const date of Object.keys(newChallenges)) {
    if (Object.hasOwn(schedule, date)) {
      throw new Error(
        `A challenge already exists for ${date}`
      );
    }

    if (date < getNextAvailableDate()) {
      throw new Error(
        `Cannot modify a protected date: ${date}`
      );
    }
  }

  // Combine existing and new challenges
  const updatedSchedule = {
    ...schedule,
    ...newChallenges,
  };

  // Convert the schedule into TypeScript source code
  const content =
    "// Published dates must not be changed.\n" +
    "// Append new dates at the end.\n\n" +
    "export const schedule: Record<string, Record<string, number>> = " +
    JSON.stringify(updatedSchedule, null, 2) +
    ";\n";

  // Save the updated schedule
  writeFileSync(
    new URL("../src/data/schedule.ts", import.meta.url),
    content,
    "utf8"
  );
}

// Display available puzzles
const unusedPuzzles = getUnusedPuzzles();

console.log("\nEnhance Schedule Extension");
console.log("--------------------------");

for (const category of categories) {
  console.log(
    `Unused ${category} puzzles: ${unusedPuzzles[category].length}`
  );
}

const availableDays = Math.min(
  ...categories.map(
    (category) => unusedPuzzles[category].length
  )
);

console.log(`\nNew challenges available: ${availableDays}`);

const scheduledDates = Object.keys(schedule).sort();
const lastScheduledDate =
  scheduledDates[scheduledDates.length - 1];

console.log(
  `\nCurrent schedule ends: ${lastScheduledDate ?? "Not yet scheduled"}`
);

console.log(
  `Earliest date for new puzzles: ${getNextAvailableDate()}`
);

const shuffledPuzzles = Object.fromEntries(
  categories.map((category) => [
    category,
    shufflePuzzles(unusedPuzzles[category]),
  ])
);

console.log("\nShuffled unused puzzle IDs:");

for (const category of categories) {
  console.log(
    category,
    shuffledPuzzles[category].map((puzzle) => puzzle.id)
  );
}

const newChallenges = generateNewChallenges(
  shuffledPuzzles,
  availableDays
);

console.log("\nProposed new challenges:");

if (availableDays === 0) {
  console.log("No new challenges to schedule.");
} else {
  console.table(newChallenges);
}

const shouldSave = process.argv.includes("--save");

if (availableDays > 0) {
  if (shouldSave) {
    saveSchedule(newChallenges);

    console.log(
      `\nSuccessfully scheduled ${availableDays} new challenges.`
    );

    console.log("Existing challenges unchanged.");
  } else {
    console.log("\nPreview only. No changes saved.");
    console.log(
      "Run npm run extend-schedule -- --save to save."
    );
  }
}