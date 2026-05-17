# Releases Guide

## What to distribute

For this extension, the release artifact is the compiled `dist/` output from:

```bash
npm run build
```

## Recommended release format

Use a zip file containing the **contents of `dist/`** (not a zip with `dist` as a nested folder).

Why: users can directly extract it and load the folder in Chrome via **Load unpacked**.

## One-command release package

Run:

```bash
npm run release:zip
```

This creates:

- `releases/upwork-job-scout-v<version>.zip`

## How users install from release zip

1. Extract the zip to any local folder
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the extracted folder (the one containing `manifest.json`)

## Note about extension formats

- For private/manual installs, **Load unpacked** is the simplest path.
- `.crx` packaging is optional and usually not needed unless you are handling enterprise-style distribution.
