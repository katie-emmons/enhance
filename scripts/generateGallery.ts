import { writeFileSync } from "node:fs";
import { puzzles } from "../src/data/puzzles.ts";

const categories = [
  ...new Set(puzzles.map((puzzle) => puzzle.category)),
];

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const sections = categories.map((category) => {
  const categoryPuzzles = puzzles.filter(
    (puzzle) => puzzle.category === category
  );

  const cards = categoryPuzzles.map((puzzle) => `
    <article class="puzzle-card">
      <h3>${puzzle.id}: ${escapeHtml(puzzle.answer)}</h3>

      <div class="image-pair">
        <div>
          <img
            class="original"
            src="./public${escapeHtml(puzzle.image)}"
            alt="${escapeHtml(puzzle.answer)}"
          />
          <p>Original</p>
        </div>

        <div>
          <img
            class="cropped"
            src="./public${escapeHtml(puzzle.image)}"
            alt="${escapeHtml(puzzle.answer)}"
          />
          <p>Square crop</p>
        </div>
      </div>

      <p class="filename">${escapeHtml(puzzle.image)}</p>
    </article>
  `).join("");

  return `
    <section>
      <h2>${escapeHtml(category)} (${categoryPuzzles.length})</h2>
      <div class="gallery">
        ${cards}
      </div>
    </section>
  `;
}).join("");

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Enhance Image Gallery</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      background: #F7F5EF;
      color: #25372C;
      padding: 24px;
    }

    .gallery {
      display: grid;
      grid-template-columns: repeat(
        auto-fit, minmax(min(100%, 340px), 1fr)
      );
      gap: 16px;
    }

    .puzzle-card {
      background: white;
      border: 1px solid #D7D9D0;
      border-radius: 12px;
      padding: 16px;
    }

    .image-pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      text-align: center;
    }

    img {
      display: block;
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: 8px;
      background: #E0DFD7;
    }

    .original {
      object-fit: contain;
    }

    .cropped {
      object-fit: cover;
    }

    .filename {
      font-size: 12px;
      color: #666B62;
      overflow-wrap: anywhere;
    }

    section {
      margin-bottom: 40px;
    }
  </style>
</head>

<body>
  <h1>Enhance Image Gallery</h1>
  <p>Total puzzles: ${puzzles.length}</p>
  ${sections}
</body>
</html>
`;

writeFileSync(
  new URL("../image-gallery.html", import.meta.url),
  html,
  "utf8"
);

console.log("Image gallery generated successfully!");
console.log("Open image-gallery.html to review your puzzles.");
