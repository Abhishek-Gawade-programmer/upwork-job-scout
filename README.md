# Upwork Job Scout

Chrome MV3 extension that helps freelancers decide whether to apply to an Upwork job now or wait for a better timing window.

It evaluates job posts using three timing levers and outputs a clear verdict:

- `GO` (good timing)
- `WAIT` (timing can improve)
- `SKIP` (weak timing window)

## Idea credit

This project's strategy and scoring idea are inspired by this YouTube video:

- [How To Bid On Upwork (47% Of Bids Lose For THIS Reason)](https://www.youtube.com/watch?v=PwOMVHmkjvA)

See also: `docs/VIDEO_REFERENCE.md`

## What this extension does

- Scans Upwork job detail pages (`/nx/s/job-details-viewer/jobs/~...`)
- Extracts visible signals from rendered page content
- Calculates timing score using:
  - day-of-week advantage
  - client local time window
  - posting freshness
- Shows result in:
  - in-page floating card
  - extension popup
- Shows client risk warnings (informational only in v1)

## Tech stack

- Manifest V3
- TypeScript
- Vite + `@crxjs/vite-plugin`
- Vitest + jsdom
- ESLint + Prettier

## Project structure

- `src/content`: scraper, overlay UI, page bootstrap
- `src/scoring`: scoring rules, thresholds, warnings
- `src/background`: service worker and message routing
- `src/popup`: popup UI
- `src/options`: settings page (weights + explanation)
- `tests`: unit tests + scraper tests

## Scoring rules (v1)

The final score is:

`final = 0.4 * day + 0.4 * timeWindow + 0.2 * postingAge`

### Lever 1: Day advantage

- Tue/Wed/Thu: strongest
- Sun: good secondary day
- Mon/Fri: moderate
- Sat: weakest

### Lever 2: Client-time fit

- Best: 9:00-11:30 AM in client local time
- Adjacent windows: moderate
- Night windows: weak

### Lever 3: Posting freshness

- 2-4 hours after posting: strongest
- Very early rush window: weaker
- Old posts: weaker

### Verdict thresholds

- `GO`: score >= 0.75
- `WAIT`: score 0.50-0.74
- `SKIP`: score < 0.50

## Warnings (not part of score in v1)

Warnings help users understand job/client risk but do not directly change the verdict:

- payment verification
- phone verification
- hire-rate context
- member history context
- region/timezone mapping confidence
- high connect pressure note

## Install and run

```bash
npm install
```

## How to use this extension (end-user steps)

1. Build the extension:
   ```bash
   npm run build
   ```
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the `dist/` folder
6. Open any Upwork job details page
7. Read the in-page verdict card:
   - `GO`: timing is favorable now
   - `WAIT`: timing can improve (recommended to wait for better client-time/day window)
   - `SKIP`: low timing quality for now
8. Click extension icon for popup details
9. Use **Open settings** to tune weights and see formula explanation

## Development

```bash
npm run dev
```

## Build for Chrome

```bash
npm run build
```

Load extension:

1. Open `chrome://extensions`
2. Enable Developer mode
3. Click **Load unpacked**
4. Select `dist/`

## Releases and packaging

You can distribute this extension as:

- **Unpacked folder** (`dist/`) for direct local loading, or
- **Release zip** for easier sharing.

Create release zip:

```bash
npm run release:zip
```

Output:

- `releases/upwork-job-scout-v<version>.zip`

Release details are documented in:

- `docs/RELEASES.md`

## Quality checks

```bash
npm run typecheck
npm run lint
npm run test
```

## Test fixture refresh

To update `tests/fixtures/job-page.html`:

1. Open real Upwork job detail page while logged in
2. Run in DevTools console:
   ```js
   copy(document.documentElement.outerHTML);
   ```
3. Paste into `tests/fixtures/job-page.html`
4. Optionally save `#__NUXT_DATA__` into `tests/fixtures/__NUXT_DATA__.json`
5. Run tests again

Important: remove private user/account identifiers before committing fixtures.
