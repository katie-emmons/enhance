import { writeFileSync } from "node:fs";
import { puzzles, type Puzzle } from "../src/data/puzzles.ts";import {
  normalize,
  delay,
  fetchMetadata,
} from "./commonsMetadata.ts";

type AttributionReportEntry = {
  id: number;
  answer: string;
  status: "matched" | "needs-review" | "manual-review" | "error";
  existing: Puzzle["attribution"];
  flags?: string[];
  retrieved?: Awaited<ReturnType<typeof fetchMetadata>>;
  reason?: string;
  error?: string;
};

async function verifyAttribution() {
  const report: AttributionReportEntry[] = [];

  let matched = 0;
  let needsReview = 0;
  let manualReview = 0;
  let errors = 0;

  console.log("\nEnhance Attribution Verification");
  console.log("--------------------------------");

  for (const puzzle of puzzles) {
    const existing = puzzle.attribution;

    console.log(`\n${puzzle.id}: ${puzzle.answer}`);

    if (
      new URL(existing.sourceUrl).hostname !==
      "commons.wikimedia.org"
    ) {
      manualReview++;

      report.push({
        id: puzzle.id,
        answer: puzzle.answer,
        status: "manual-review",
        existing,
        reason: "Non-Wikimedia source",
      });

      console.log("  Manual review required");
      continue;
    }

    try {
      const metadata = await fetchMetadata(
        existing.sourceUrl
      );

      const authorMatches =
        normalize(existing.author) ===
        normalize(metadata.author);

      const licenseMatches =
        normalize(existing.license) ===
        normalize(metadata.license);

      const flags: string[] = [];

      if (!authorMatches) {
        flags.push("Author differs");
      }

      if (!licenseMatches) {
        flags.push("License differs");
      }

      if (metadata.restrictions) {
        flags.push("Additional restrictions reported");
      }

      if (metadata.attribution) {
        flags.push("Specific attribution supplied");
      }

      if (metadata.copyrightNotice) {
        flags.push("Copyright notice supplied");
      }

      const status =
        flags.length === 0 ? "matched" : "needs-review";

      if (status === "matched") {
        matched++;
      } else {
        needsReview++;
      }

      report.push({
        id: puzzle.id,
        answer: puzzle.answer,
        status,
        flags,
        existing,
        retrieved: metadata,
      });

      console.log(
        `  Author: ${authorMatches ? "Match" : "Review"}`
      );

      console.log(
        `  License: ${licenseMatches ? "Match" : "Review"}`
      );

      console.log(
        `  Title: ${metadata.title || "Not provided"}`
      );

      flags.forEach((flag) =>
        console.log(`  Flag: ${flag}`)
      );
    } catch (error) {
      errors++;

      report.push({
        id: puzzle.id,
        answer: puzzle.answer,
        status: "error",
        existing,
        error: String(error),
      });

      console.log(`  Error: ${error}`);
    }

    // Avoid sending requests too quickly.
    await delay(1000);
  }

  writeFileSync(
    new URL("../attribution-report.json", import.meta.url),
    JSON.stringify(report, null, 2),
    "utf8"
  );

  console.log("\nVerification Summary");
  console.log("--------------------");
  console.log(`Total puzzles: ${puzzles.length}`);
  console.log(`Matched: ${matched}`);
  console.log(`Needs review: ${needsReview}`);
  console.log(`Manual review: ${manualReview}`);
  console.log(`Errors: ${errors}`);
  console.log("\nReport saved to attribution-report.json");

  if (errors > 0) {
    process.exitCode = 1;
  }
}

await verifyAttribution();
