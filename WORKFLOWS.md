# Enhance — Developer & Content Operations Guide

_Last updated: December 14, 2026_

## 1. Project overview

Enhance is a daily image-guessing game built with React, TypeScript and Vite. Players identify a progressively pixelated image in each daily category (Animals, Landmarks and Food). Each puzzle starts at 1,000 points; an enhancement costs 200 points. The game stores daily progress locally in the player's browser.

The game is deployed through Vercel from the GitHub repository. The Google Sheets and Wikimedia integrations are local development tools, not services the live game needs to call. The production game uses the committed puzzle library, images and daily schedule.

- GitHub repository: https://github.com/katie-emmons/enhance
- Production game: https://enhance-lake.vercel.app/

## 2. Key files and folders

| Location | Purpose |
| --- | --- |
| `public/images/` | Image files served by the game. |
| `src/data/puzzles.ts` | Puzzle library: permanent IDs, categories, image paths, answers, accepted alternatives and attribution. |
| `src/data/schedule.ts` | Daily challenge assignments, using permanent puzzle IDs. |
| `scripts/importPuzzles.ts` | Reads Google Sheets, retrieves metadata, prompts for approval and adds new puzzle records. |
| `scripts/commonsMetadata.ts` | Shared Wikimedia Commons metadata retrieval and text helpers. |
| `scripts/verifyAttribution.ts` | Compares the existing puzzle credits against source metadata. |
| `scripts/validateImages.ts` | Validates image files and puzzle records. |
| `scripts/generateGallery.ts` | Generates an image gallery for visual review. |
| `scripts/extendSchedule.ts` | Plans and saves new daily challenges using unused puzzle IDs. |
| `package.json` / `package-lock.json` | npm commands and dependency configuration. |
| Google Sheets image database | Private catalog of images being prepared for import. |

**Important:** Puzzle IDs are permanent and unique across every category. Never renumber or reuse an ID. Adding a new puzzle to the library does not automatically add it to the schedule.

## 3. Workflow: Add new images

Run all commands from the Enhance project root (the folder containing `package.json`). The example workflow is for adding new puzzles, not replacing already scheduled images.

### Step 1 — Find and prepare images

- Choose images appropriate for Animals, Landmarks or Food. Ideally from Wikimedia Commons or a similar source.
- Record the the author, license, source and any specific credit or usage requirements. Save the source page link, not just the direct image download URL.
- Download images and keep originals. Crop or resize the game copies so the subject is clearly recognizable in a square frame.
- Give the final game copies clear filenames and save them in `public/images/`.

### Step 2 — Add rows to the Google Sheets image database

Add one row for each new image using the existing six columns:

| Column | What to enter |
| --- | --- |
| ID | Next unused unique puzzle ID. Keep all existing IDs unchanged. |
| Category | `Animals`, `Landmarks` or `Food` (exact spelling). |
| Answer | Primary answer, e.g. `Squirrel`. |
| Image file | Exact filename in `public/images/`, e.g. `squirrel.jpg`; not the original download filename if it was renamed. |
| Attribution | Recorded source credit for human cross-checking. |
| Link | Original Wikimedia Commons file-page URL or other source page. |

Keep the spreadsheet simple: no accepted-answer or duplicate metadata columns are needed. Accepted alternatives are entered during import. The importer reads the first tab (`Sheet1`) and columns A–F. Filename capitalization and extensions must match the saved files exactly.

### Step 3 — Import the new puzzles

```bash
npm run import-puzzles
```

The importer:

1. Reads the private spreadsheet using local read-only credentials.
2. Compares IDs with `puzzles.ts` and identifies only new entries.
3. Validates IDs, categories, required fields and image filenames.
4. Fetches author, license, title and attribution information from Wikimedia Commons.
5. Shows the retrieved metadata and original spreadsheet attribution. Review them against the source page; type `y` to approve or leave blank/type `n` to skip for manual review.
6. Shows the primary answer and asks for additional accepted answers. Enter comma-separated alternatives, e.g. `grey squirrel, gray squirrel`, or press Enter for none. The importer trims whitespace, lowercases answers and removes duplicate alternatives.
7. Previews the generated entries and checks for incomplete or unusual attribution requirements.
8. Asks for final confirmation. Only `y` saves approved entries to `src/data/puzzles.ts`. Declining leaves the file unchanged.

The importer will not automatically modify existing puzzle IDs or entries, even if a corresponding row changes in the spreadsheet. Non-Wikimedia sources and flagged licensing/attribution cases need manual review. A public-domain image may use its source page as the license reference when no separate license URL was provided. Do not invent a license or approve a source you have not checked.

**Duplicate check:** Run `npm run import-puzzles` again after saving. If everything was imported, `New puzzles found` should be `0`. If some entries were skipped, they will still appear as new until resolved and imported.

### Step 4 — Validate the library and review image crops

```bash
npm run validate-images
npm run verify-attribution
npm run generate-gallery
```

- Image validation checks for missing files, unused files, unsupported formats, duplicate puzzle IDs and missing attribution. Investigate unexpected results before proceeding.
- Attribution verification writes `attribution-report.json`. Review the results, especially newly added puzzles marked `needs-review`, `manual-review` or `error`. A successful API request is not proof of correct licensing; compare with the original file page. Do not automatically overwrite verified credits with API values. Known historical review flags may remain.
- Open the gallery output in the browser (use the path printed by the script) and visually check the new images, especially the crop and clarity at each enhancement level. Fix any problem image and regenerate the gallery. If a filename changes, update the corresponding puzzle reference and spreadsheet row deliberately; the importer will not modify existing IDs.

### Step 5 — Preview the extended daily schedule

```bash
npm run extend-schedule
```

Check the number of unused puzzles per category, the number of available new daily challenges, the current schedule end date and the proposed date/ID assignments.

The number of complete new daily challenges is limited by the category with the fewest unused puzzles. For example, adding three animals, three landmarks and three foods yields three new days. The preview does not save anything.

### Step 6 — Save the schedule extension

```bash
npm run extend-schedule -- --save
```

This appends new challenges to `src/data/schedule.ts` rather than changing previously assigned dates. Review the saved entries; a separate run of a shuffle-based script may choose a different order from the preview.

Re-run the preview:

```bash
npm run extend-schedule
```

Confirm that the schedule end date advanced by the expected number of days and that the remaining unused puzzle counts are correct. For a balanced batch, the remaining counts normally reach zero.

### Step 7 — Build and test locally

```bash
npm run build
npm run lint
npm run dev
```

- Resolve build errors and investigate any new lint errors before deployment.
- Open the local URL printed by Vite (usually `http://localhost:5173/`). Test the home screen, a puzzle's enhancement/guess flow, accepted answers, correct-answer reveal, Give Up, results and attribution.
- If testing a future scheduled puzzle using a temporary date override, restore the production date logic before committing.
- Stop the dev server with `Ctrl+C`.

Optional: after building, `npm run preview` serves the compiled production build locally for an additional smoke test. It is not a public deployment.

### Step 8 — Commit and deploy

Review the changes:

```bash
git status
git diff --stat
git diff -- src/data/puzzles.ts src/data/schedule.ts
```

Verify that existing puzzle IDs and scheduled assignments remain unchanged and that the new records, dates and image files are correct. Press `q` to exit Git's long-output viewer if it displays `(END)`.

Stage only the files you intend to publish. A routine content-only update typically needs:

```bash
git add src/data/puzzles.ts src/data/schedule.ts
git add public/images/
git status
git diff --cached --stat
git diff --cached --name-only
```

If scripts or dependencies also changed, stage the relevant files in `scripts/`, `package.json` and `package-lock.json` explicitly. Verify all staged files. Do not stage private documents, credentials, temporary files or generated reports unless you have deliberately decided they belong in the repository.

```bash
git commit -m "Add new images and extend daily challenge schedule"
git push
```

The connected Vercel project should build and deploy the pushed branch if automatic deployments remain enabled. Check the deployment succeeded and smoke-test the production game at https://enhance-lake.vercel.app/. A local build or Git push alone does not prove the production deployment succeeded.

## 4. Command-line reference

These are all nine npm scripts in the project as of December 14, 2026, plus the schedule save option.

| Command | What it does | Changes files? |
| --- | --- | --- |
| `npm run dev` | Starts the local Vite development server with live reload. | No source changes. |
| `npm run build` | Runs TypeScript build/type checks for the configured projects, then builds the game for production with Vite. | Generates build output (e.g. `dist/`). |
| `npm run lint` | Runs ESLint across the project to identify code-quality issues. | No automatic fixes. |
| `npm run preview` | Serves the previously built production bundle locally. Run `build` first. | No source changes. |
| `npm run import-puzzles` | Imports new Google Sheets rows, gets source metadata, prompts for accepted answers and previews puzzle entries. | Updates `puzzles.ts` only after final approval. |
| `npm run validate-images` | Checks local images, puzzle IDs, file formats, unused or missing files and attribution completeness. | Does not modify puzzle records. |
| `npm run generate-gallery` | Creates a visual gallery of game images for crop and enhancement review. | Creates or refreshes gallery output; does not change puzzle records. |
| `npm run verify-attribution` | Compares stored attributions against Wikimedia metadata and flags discrepancies or sources needing manual review. | Writes `attribution-report.json`; does not edit `puzzles.ts`. |
| `npm run extend-schedule` | Shows remaining unused images and proposes new dated challenges. | Preview only. |
| `npm run extend-schedule -- --save` | Appends new challenges to the existing fixed schedule. | Updates `schedule.ts`. |

### General maintenance commands

| Command | Purpose |
| --- | --- |
| `npm run` or `npm pkg get scripts` | List the currently configured npm commands. |
| `npm install` | Install or restore project dependencies as defined in the package files. |
| `npm audit` | Report known dependency vulnerabilities. |
| `npm audit --omit=dev` | Audit the production dependency tree separately. Development vulnerabilities still require review. |
| `npm audit fix` | Attempt compatible dependency updates after reviewing the audit. Rebuild and test afterward; avoid blindly using `--force`. |
| `git status` | Show modified, untracked and staged files. |
| `git diff` | Review unstaged changes. |
| `git diff --cached` | Review staged changes before committing. |
| `git add <path>` | Stage selected changes for the next commit. |
| `git commit -m "message"` | Create a local version-history checkpoint. |
| `git push` | Upload committed changes to GitHub and trigger the connected deployment if configured. |

## 5. Credentials and troubleshooting

The private Google Sheets service account is granted Viewer access to the database. Its downloaded JSON key is stored locally at `~/.config/enhance/service-account.json` with restrictive file permissions. It must never be committed, uploaded to Vercel, shared, or placed in browser-accessible source code. The script needs network access to Google Sheets and Wikimedia Commons; the game itself does not need these credentials.

| Problem | What to check |
| --- | --- |
| Google Sheets returns 403 / permission denied | Google Sheets API is enabled; service account has Viewer access; local credential file is correct. Do not paste its private contents into chat. |
| File not found / blank image | Check `public/images/`, exact spelling, case and `.jpg` vs `.jpeg` or other extension. |
| Import shows zero new entries | The IDs already exist in `puzzles.ts`. The importer is deliberately append-only. |
| New image appears unused | The puzzle has not yet been scheduled, or the category with the fewest unused images limits the available days. |
| Attribution retrieval fails | Verify the original file-page URL, connection, and API response. Check non-Wikimedia sources manually and retry transient errors later. |
| Import is blocked for review | Resolve missing or special licensing/attribution requirements before saving. Do not downgrade the license or force the import. |
| Schedule preview differs from saved order | The planning script may shuffle unused IDs on a new run. Review the actual saved dates. |
| Build or deployment fails | Read the error output, check dependency and source changes, run `npm run build` locally, then check Vercel build logs. |
| Terminal displays `(END)` | Press `q` to exit the Git pager. Use `Ctrl+C` to stop a running Vite server. |

## 6. Routine update checklist

- [ ] Images licensed, recorded, copied, cropped and named correctly.
- [ ] New unique IDs and exact local filenames added to the Google Sheet.
- [ ] Import approved and saved; no unexpected new IDs on rerun.
- [ ] Image validation, attribution review and gallery inspection complete.
- [ ] Schedule preview reviewed, saved and verified.
- [ ] Build and local smoke test passed; date overrides removed.
- [ ] Git diff and staged files reviewed; credentials and private docs excluded.
- [ ] Changes committed and pushed.
- [ ] Vercel deployment completed and production game smoke-tested.
