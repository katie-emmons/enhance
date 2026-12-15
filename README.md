# Enhance

**A daily image-guessing game built using React, TypeScript and Vite**

Play three daily puzzles across Animals, Food and Landmarks. Each image starts heavily pixelated, and every enhancement reveals a little more detail. The fewer enhancements you use, the higher your score. 

**[Play Enhance Here](https://enhance-lake.vercel.app/)**

## How to play

1. Choose a category from today's challenge.
2. Guess what the pixelated image shows.
3. Enhance the image if you need another clue. Each puzzle starts at 1,000 points and each enhancement costs 200 points.
4. Guess correctly to reveal the full image, or give up at the final enhancement level to see the answer.
5. Complete all three categories to view and share your daily results.

Daily progress is saved locally in your browser. A new set of puzzles becomes available each day.

## Features

- Date-based daily challenges with a shared, preassigned puzzle schedule
- Five progressive image clarity levels with score-based gameplay
- Flexible answer matching with normalization and accepted alternatives
- Persistent daily scores and shareable, spoiler-free results
- Responsive layouts for desktop and mobile
- Automated content import from Google Sheets, with Wikimedia Commons metadata retrieval, image validation and schedule management

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | User interface and gameplay state |
| TypeScript | Type-safe game logic and development tooling |
| Vite | Local development and production builds |
| HTML Canvas | Progressive image pixelation |
| Browser localStorage | Persistent player progress |
| Node.js | Command-line content management scripts |
| Google Sheets API and Wikimedia Commons API | Puzzle catalog import and attribution retrieval |
| GitHub and Vercel | Version control and deployment |

## Deploy Locally

If you're so inclined you can run the game locally. You'll need Node.js and npm. The project was developed with Node.js 26.

```bash
git clone https://github.com/katie-emmons/enhance.git
cd enhance
npm install
npm run dev
```

Open the local URL displayed in your terminal.

### Development commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and build the production game |
| `npm run lint` | Check source code with ESLint |
| `npm run preview` | Preview the production build locally |

## Content management

Enhance uses a fixed daily puzzle schedule, so new images can be added without changing existing daily challenges. The puzzle catalog is maintained with a set of local scripts that read the image database, validate new content, retrieve attribution metadata, and generate future challenge assignments.

| Command | Description |
| --- | --- |
| `npm run import-puzzles` | Preview and import approved new puzzles from Google Sheets |
| `npm run validate-images` | Validate puzzle records and local image files |
| `npm run verify-attribution` | Review stored image attributions against source metadata |
| `npm run generate-gallery` | Generate an image gallery for visual review |
| `npm run extend-schedule` | Preview additional daily challenges |
| `npm run extend-schedule -- --save` | Save new dates to the challenge schedule |

The import script requires authorized access to the maintainer's private spreadsheet. Its credentials are stored locally, outside the repository, and are not required by the deployed game.

## Project Documentation

See the [Developer and Content Management Guide](ENHANCE_WORKFLOWS.md)
for detailed workflows, command-line reference, and deployment instructions.

## Image credits

Enhance uses real images from freely licensed sources, primarily Wikimedia Commons. Each image has its own attribution and license information. Credits are available when a puzzle is revealed and through the in-game Image Credits page.

Image credits may contain puzzle spoilers. Images retain their individual licensing terms; no blanket image license is implied by this repository.

## About the project

Enhance is an independent personal project exploring interactive web development, game design, incremental image processing and automated content management.

