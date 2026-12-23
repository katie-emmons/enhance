import { google } from "googleapis";
import { homedir } from "node:os";
import { join } from "node:path";
import {
  readFileSync,
  readdirSync,
  writeFileSync,
  renameSync,
} from "node:fs";
import { puzzles, type Puzzle } from "../src/data/puzzles.ts";
import { fetchMetadata, delay } from "./commonsMetadata.ts";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const puzzlesFile = new URL(
  "../src/data/puzzles.ts",
  import.meta.url
);

const originalPuzzlesSource = readFileSync(
  puzzlesFile,
  "utf8"
);

// Identify the spreadsheet
const SPREADSHEET_ID =
  "1Wa2XyXOKXM-zT13HHZoZZaJ6zOg4dIwaA7avUiFwLXA";

// Authenticate using our locally stored credentials
const credentials = JSON.parse(
  readFileSync(
    join(homedir(), ".config", "enhance", "service-account.json"),
    "utf8"
  )
);

const auth = new google.auth.JWT({
  email: credentials.client_email,
  key: credentials.private_key,
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets.readonly",
  ],
});

// Create a Google Sheets client
const sheets = google.sheets({
  version: "v4",
  auth,
});

// Read the spreadsheet
const response = await sheets.spreadsheets.values.get({
  spreadsheetId: SPREADSHEET_ID,
  range: "Sheet1!A:F",
});

// Separate the puzzle entries from the header row
const rows = response.data.values ?? [];

const entries = rows.slice(1).filter((row) =>
  row.some((cell) => String(cell ?? "").trim() !== "")
);

// Identify new puzzles
const existingIds = new Set(
  puzzles.map((puzzle) => puzzle.id)
);

const newEntries = entries.filter(
  (row) => !existingIds.has(Number(row[0]))
);

// Retrieve local image filenames
const imageDirectory = join(
  process.cwd(),
  "public",
  "images"
);

const imageFiles = new Set(
  readdirSync(imageDirectory, { withFileTypes: true })
    .filter((file) => file.isFile())
    .map((file) => file.name)
);

// Validation constants
const errors: string[] = [];
const seenIds = new Set<number>();

const categories = new Set(
  puzzles.map((puzzle) => puzzle.category)
);

// Validate spreadsheet IDs
for (const row of entries) {
  const id = Number(row[0]);

  if (!Number.isSafeInteger(id) || id <= 0) {
    errors.push(`Invalid puzzle ID: ${row[0]}`);
  }

  if (seenIds.has(id)) {
    errors.push(`Duplicate puzzle ID: ${id}`);
  }

  seenIds.add(id);
}

// Validate new puzzles
for (const row of newEntries) {
  const [id, category, answer, image, , sourceUrl] = row;

  if (!categories.has(category)) {
    errors.push(`Puzzle ${id}: Invalid category`);
  }

  if (!answer?.trim()) {
    errors.push(`Puzzle ${id}: Missing answer`);
  }

  if (!sourceUrl?.trim()) {
    errors.push(`Puzzle ${id}: Missing source URL`);
  }

  if (!imageFiles.has(image)) {
    errors.push(`Puzzle ${id}: Image not found — ${image}`);
  }
}

// Stop if validation fails
if (errors.length > 0) {
  console.log("\nValidation failed:");

  for (const error of errors) {
    console.log(`❌ ${error}`);
  }

  process.exit(1);
}

console.log("\n✓ All validation checks passed");

// Display the results
console.log("Enhance Puzzle Import");
console.log("--------------------------");

console.log("Spreadsheet entries:", entries.length);
console.log("Existing puzzles:", puzzles.length);
console.log("New puzzles found:", newEntries.length);

console.table(
  newEntries.map((row) => ({
    ID: Number(row[0]),
    Category: row[1],
    Answer: row[2],
    Image: row[3],
  }))
);

// Store reviewed puzzles
type ReviewedPuzzle = {
  id: number;
  category: string;
  answer: string;
  image: string;
  sourceUrl: string;
  acceptedAnswers: string[];
  metadata: Awaited<ReturnType<typeof fetchMetadata>>;
};

const reviewedPuzzles: ReviewedPuzzle[] = [];

// Create the command-line interface
const rl = createInterface({
  input: stdin,
  output: stdout,
});

console.log("\nRetrieving attribution metadata...");
console.log("--------------------------------");

try {
  for (const row of newEntries) {
    const [
      id,
      category,
      answer,
      image,
      spreadsheetAttribution,
      sourceUrl,
    ] = row;

    console.log(`\nPuzzle ${id}: ${answer}`);

    try {
      if (
        new URL(sourceUrl).hostname !==
        "commons.wikimedia.org"
      ) {
        console.log(
          "⚠ Non-Wikimedia source: manual review required"
        );
        continue;
      }

      // Retrieve Wikimedia metadata
      const metadata = await fetchMetadata(sourceUrl);

      console.log("Author:", metadata.author);
      console.log("License:", metadata.license);
      console.log("License URL:", metadata.licenseUrl);
      console.log("Title:", metadata.title);
      console.log("Credit:", metadata.credit);
      console.log("Attribution:", metadata.attribution);
      console.log("Copyright notice:", metadata.copyrightNotice);
      console.log("Restrictions:", metadata.restrictions);

      console.log(
        "Spreadsheet attribution:",
        spreadsheetAttribution
      );

      console.log("Source:", sourceUrl);

      // Review required credit for Free Art License images
if (/^(FAL|Free Art License)( 1\.3)?$/i.test(
  metadata.license.trim()
)) {
  const preferredCredit = await rl.question(
    "Required author credit (Enter to keep existing): "
  );

  if (preferredCredit.trim()) {
    metadata.author = preferredCredit.trim();
    metadata.attribution = preferredCredit.trim();
  }

  console.log(
    "Attribution to save:",
    metadata.attribution || metadata.author
  );
}

      // Review attribution
      const approval = await rl.question(
        "\nApprove attribution? (y/N): "
      );

      if (approval.trim().toLowerCase() !== "y") {
        console.log("Puzzle skipped for manual review.");
        continue;
      }

      // Collect additional accepted answers
      console.log(`\nPrimary answer: ${answer}`);

const additionalAnswers = await rl.question(
  "Additional accepted answers (comma-separated, Enter to skip): "
);

      const acceptedAnswers = [
        ...new Set(
          additionalAnswers
            .split(",")
            .map((answer) => answer.trim().toLowerCase())
            .filter(Boolean)
        ),
      ];

      // Store the reviewed puzzle
      reviewedPuzzles.push({
        id: Number(id),
        category,
        answer: answer.trim().toLowerCase(),
        image,
        sourceUrl,
        acceptedAnswers,
        metadata,
      });

      console.log("✓ Puzzle ready for import");

    } catch (error) {
      console.log(`❌ Puzzle review failed: ${error}`);
    } finally {
      await delay(1000);
    }
  }
} finally {
  rl.close();
}

// Display the final import preview
console.log("\nImport Preview");
console.log("--------------------------");

console.log(
  "Puzzles approved:",
  reviewedPuzzles.length
);

console.table(
  reviewedPuzzles.map((puzzle) => ({
    ID: puzzle.id,
    Answer: puzzle.answer,
    AcceptedAnswers: puzzle.acceptedAnswers.join(", "),
    License: puzzle.metadata.license,
  }))
);

const newPuzzles: Puzzle[] = reviewedPuzzles.map((reviewed) => {
  const metadata = reviewed.metadata;

  // Use specific attribution if provided
  const creditName = metadata.attribution || metadata.author;

  // Handle public-domain images without a license URL
  const licenseUrl =
    metadata.licenseUrl ||
    (metadata.license.toLowerCase() === "public domain"
      ? reviewed.sourceUrl
      : "");

  return {
    id: reviewed.id,
    category: reviewed.category,
    image: `/images/${reviewed.image}`,
    answer: reviewed.answer,
    acceptedAnswers: reviewed.acceptedAnswers,

    attribution: {
      author: metadata.author || "",
      license: metadata.license,
      licenseUrl,
      sourceUrl: reviewed.sourceUrl,
      creditText: [
  creditName,
  metadata.license,
  "via Wikimedia Commons",
]
  .filter(Boolean)
  .join(", "),
      title: metadata.title,
      modifications:
        "Displayed with a square crop as needed and progressively pixelated during gameplay.",
    },
  };
});

console.log("\nGenerated Puzzle Entries");
console.log("--------------------------");

console.log(JSON.stringify(newPuzzles, null, 2));

const importErrors: string[] = [];

for (const puzzle of newPuzzles) {
  const attribution = puzzle.attribution;
  const license = attribution.license.trim();

  const isPublicDomain = /^Public domain$/i.test(license);
  const isCC0 = /^CC0( 1\.0)?$/i.test(license);

  const requiresAuthor = !isPublicDomain && !isCC0;
  const requiresLicenseUrl = !isPublicDomain;

  if (
    (requiresAuthor && !attribution.author.trim()) ||
    !license ||
    (requiresLicenseUrl && !attribution.licenseUrl.trim()) ||
    !attribution.sourceUrl.trim() ||
    !attribution.creditText.trim()
  ) {
    importErrors.push(
      `Puzzle ${puzzle.id}: Incomplete attribution`
    );
  }

  const allowedLicense =
    /^(CC BY(-SA)? \d+\.\d+|CC0( 1\.0)?|Public domain|FAL( 1\.3)?|Free Art License( 1\.3)?)$/i;

  if (!allowedLicense.test(license)) {
    importErrors.push(
      `Puzzle ${puzzle.id}: License requires manual review`
    );
  }
}

for (const reviewed of reviewedPuzzles) {
  if (
    reviewed.metadata.restrictions ||
    reviewed.metadata.copyrightNotice
  ) {
    importErrors.push(
      `Puzzle ${reviewed.id}: Special attribution requirements need review`
    );
  }
}

if (importErrors.length > 0) {
  console.log("\nImport blocked:");

  importErrors.forEach((error) =>
    console.log(`❌ ${error}`)
  );

  process.exit(1);
}

if (newPuzzles.length === 0) {
  console.log("No approved puzzles to save.");
  process.exit(0);
}

const confirmation = createInterface({
  input: stdin,
  output: stdout,
});

const save = await confirmation
  .question(
    `\nSave ${newPuzzles.length} approved puzzles to puzzles.ts? (y/N): `
  )
  .finally(() => confirmation.close());

if (save.trim().toLowerCase() !== "y") {
  console.log("Import cancelled. No files changed.");
  process.exit(0);
}

// Ensure puzzles.ts has not changed during the import
if (readFileSync(puzzlesFile, "utf8") !== originalPuzzlesSource) {
  throw new Error(
    "puzzles.ts changed during import. Please restart."
  );
}

// Find the end of the existing puzzles array
const insertPosition = originalPuzzlesSource.lastIndexOf("];");

const existingContent = originalPuzzlesSource.slice(
  0,
  insertPosition
);

if (
  insertPosition === -1 ||
  originalPuzzlesSource.slice(insertPosition + 2).trim() !== "" ||
  !existingContent.trimEnd().endsWith(",")
) {
  throw new Error("Unexpected puzzles.ts format.");
}

// Format new puzzle entries
const newContent = newPuzzles
  .map((puzzle) =>
    JSON.stringify(puzzle, null, 2)
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n") + ","
  )
  .join("\n");

// Insert new entries before the closing array bracket
const updatedSource =
  existingContent.trimEnd() +
  "\n" +
  newContent +
  "\n" +
  originalPuzzlesSource.slice(insertPosition);

// Write to a temporary file first
const tempFile = new URL(
  "../src/data/puzzles.ts.tmp",
  import.meta.url
);

writeFileSync(tempFile, updatedSource, {
  encoding: "utf8",
  flag: "wx",
});

renameSync(tempFile, puzzlesFile);

console.log(
  `\n✓ Successfully imported ${newPuzzles.length} puzzles!`
);
console.log("Total puzzles:", puzzles.length + newPuzzles.length);