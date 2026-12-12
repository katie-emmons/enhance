import { writeFileSync } from "node:fs";
import { puzzles } from "../src/data/puzzles.ts";

type MetadataField = {
  value: string;
};

type ImageMetadata = Record<string, MetadataField>;

type CommonsResponse = {
  query?: {
    pages?: {
      title: string;
      imageinfo?: {
        extmetadata?: ImageMetadata;
      }[];
    }[];
  };
  error?: {
    info: string;
  };
};

function cleanText(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(value: string): string {
  return cleanText(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/©/g, "")
    .replace(/[\s-]+/g, " ")
    .trim();
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchMetadata(sourceUrl: string) {
  const url = new URL(sourceUrl);

  const filename = decodeURIComponent(
    url.pathname.replace("/wiki/", "")
  );

  const params = new URLSearchParams({
    action: "query",
    titles: filename,
    prop: "imageinfo",
    iiprop: "extmetadata",
    redirects: "1",
    format: "json",
    formatversion: "2",
    maxlag: "5",
  });

  const response = await fetch(
    `https://commons.wikimedia.org/w/api.php?${params}`,
    {
      headers: {
        "User-Agent":
          "EnhanceImageVerifier/1.0 (https://github.com/katie-emmons/enhance)",
      },
      signal: AbortSignal.timeout(30_000),
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = (await response.json()) as CommonsResponse;

  if (data.error) {
    throw new Error(data.error.info);
  }

  const page = data.query?.pages?.[0];
  const metadata = page?.imageinfo?.[0]?.extmetadata;

  if (!metadata) {
    throw new Error("No image metadata found");
  }

  return {
    filePageTitle: page?.title ?? "",
    title: cleanText(metadata.ObjectName?.value ?? ""),
    author: cleanText(metadata.Artist?.value ?? ""),
    license: cleanText(
      metadata.LicenseShortName?.value ?? ""
    ),
    licenseUrl: metadata.LicenseUrl?.value ?? "",
    credit: cleanText(metadata.Credit?.value ?? ""),
    attribution: cleanText(
      metadata.Attribution?.value ?? ""
    ),
    attributionRequired:
      metadata.AttributionRequired?.value ?? "",
    copyrightNotice: cleanText(
      metadata.CopyrightNotice?.value ?? ""
    ),
    restrictions: cleanText(
      metadata.Restrictions?.value ?? ""
    ),
  };
}

async function verifyAttribution() {
  const report = [];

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
