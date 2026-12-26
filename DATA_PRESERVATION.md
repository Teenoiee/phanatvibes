# PhanatVibes Data Preservation & Daily Backup Contract

> **CRITICAL INSTRUCTION FOR ALL FUTURE AI AGENTS & DEVELOPERS**
> Never overwrite, reset, or delete the live persistent data files under `site-data/` when updating UI, styles, scripts, or translations!

## Protected Persistent Data Files
1. `site-data/live-cms.json` — Canonical public CMS datasets (`districts`, `spots`, `culinaryDirectory`, `fieldReports`, `quizQuestions`, `gallery`, `socialHighlights`, `youthReels`) including admin edits and quiz modifications.
2. `site-data/live-analytics.json` — Cumulative website visitor analytics (`totalViews`, `uniqueSessions`, per-day `daily` breakdown by page, language, and device).
3. `site-data/backups/manifest.json` & `site-data/backups/backup-YYYY-MM-DD.json` — Automated daily snapshots maintained by `.github/workflows/daily-backup.yml` (runs daily at 00:00 ICT / 17:00 UTC).

## Privacy Boundary (Public Repo Safety)
- `site-data/` is served publicly on GitHub Pages, so it ONLY stores **public cultural CMS datasets** and **anonymized aggregate visitor statistics**.
- Private data (`subscribers` emails and `securityLogs`) must NEVER be committed into `site-data/`. Those remain strictly inside private Google Sheets (`BackendApi.gs`) and private Admin local backups.

## Lossless Runtime Continuity Rules
- `backup-manager.js` automatically loads `site-data/live-cms.json` and `site-data/live-analytics.json` on startup, merges them losslessly with `GAS_API_URL` (Google Sheets) and browser `localStorage` (preserving newer `updatedAt` CMS edits and taking per-date maximums for visit statistics), and migrates any legacy storage keys without deleting data.
- Whenever modifying `index.html`, `media.html`, `styles.css`, `i18n.js`, `app.js`, or `security-analytics.js`, keep `site-data/` intact and never rename `STORAGE_KEYS` without adding migration support in `backup-manager.js`.
