import { readdirSync } from "node:fs";
import { puzzles } from "../src/data/puzzles.ts";

// Read the contents of the image directory
const imageDirectory = new URL(
  "../public/images/",
  import.meta.url
);

const actualFiles = new Set(
  readdirSync(imageDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
);

// Track validation results
const missingImages: string[] = [];
const referencedFiles = new Set<string>();

// Check each puzzle
for (const puzzle of puzzles) {
  const filename = puzzle.image.replace("/images/", "");

  referencedFiles.add(filename);

  if (!actualFiles.has(filename)) {
    missingImages.push(
      `Puzzle ${puzzle.id}: ${filename}`
    );
  }
}

// Identify unused image files
const unusedImages = [...actualFiles].filter(
  (filename) =>
    !referencedFiles.has(filename) &&
    !filename.startsWith(".")
);

// Check for unsupported image formats
const supportedFormats = /\.(jpg|jpeg|png|webp)$/i;

const unsupportedImages = puzzles.filter(
  (puzzle) => !supportedFormats.test(puzzle.image)
);

// Check for duplicate puzzle IDs
const seenIds = new Set<number>();
const duplicateIds = new Set<number>();

for (const puzzle of puzzles) {
  if (seenIds.has(puzzle.id)) {
    duplicateIds.add(puzzle.id);
  }

  seenIds.add(puzzle.id);
}

// Check for missing attribution information
const missingAttribution = puzzles.filter((puzzle) => {
  const attribution = puzzle.attribution;

  if (!attribution) return true;

  const license = attribution.license?.trim() || "";

  const isPublicDomain = /^Public domain$/i.test(license);
  const isCC0 = /^CC0( 1\.0)?$/i.test(license);

  const requiresAuthor = !isPublicDomain && !isCC0;
  const requiresLicenseUrl = !isPublicDomain;

  return (
    (requiresAuthor && !attribution.author?.trim()) ||
    !license ||
    (requiresLicenseUrl && !attribution.licenseUrl?.trim()) ||
    !attribution.sourceUrl?.trim() ||
    !attribution.creditText?.trim()
  );
});

// Display validation results
console.log("\nEnhance Image Validation");
console.log("--------------------------");

console.log(`Total puzzles: ${puzzles.length}`);
console.log(
  `Images found: ${puzzles.length - missingImages.length}`
);
console.log(`Missing images: ${missingImages.length}`);
console.log(`Unused image files: ${unusedImages.length}`);

if (missingImages.length > 0) {
  console.log("\nMissing images:");
  missingImages.forEach((image) => console.log(image));
}

if (unusedImages.length > 0) {
  console.log("\nUnused image files:");
  unusedImages.forEach((image) => console.log(image));
}

console.log(
  `Unsupported image formats: ${unsupportedImages.length}`
);

console.log(
  `Duplicate puzzle IDs: ${duplicateIds.size}`
);

console.log(
  `Missing attribution: ${missingAttribution.length}`
);

if (unsupportedImages.length > 0) {
  console.log("\nUnsupported images:");
  unsupportedImages.forEach((puzzle) =>
    console.log(puzzle.image)
  );
}

if (duplicateIds.size > 0) {
  console.log("\nDuplicate puzzle IDs:");
  duplicateIds.forEach((id) => console.log(id));
}

if (missingAttribution.length > 0) {
  console.log("\nPuzzles with missing attribution:");
  missingAttribution.forEach((puzzle) =>
    console.log(`${puzzle.id}: ${puzzle.image}`)
  );
}

const validationPassed =
  missingImages.length === 0 &&
  unsupportedImages.length === 0 &&
  duplicateIds.size === 0 &&
  missingAttribution.length === 0;

if (validationPassed) {
  console.log("\nAll image validation checks passed!");
} else {
  console.log("\nImage validation failed.");
  process.exitCode = 1;
}