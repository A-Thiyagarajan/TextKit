# TextKit

TextKit is a static, browser-based text utilities studio. It keeps the existing cream canvas, teal workspace accents, warm sidebar, original illustration, responsive layout, and typography. Text processing runs in the browser; there is no backend, account, analytics, or text-processing API.

## Run locally

Start the dependency-free development server with:

```sh
npm run dev
```

Then open `http://127.0.0.1:5173`. Set `PORT` to use another port. Drafts, theme, favorites, recently opened tools, and editor preferences are saved in browser LocalStorage. Text session snapshots are opt-in and can be cleared from the page.

## Tools

The app has 92 browser-side utilities in six groups: case conversion (12), counters and analysis (10), formatting and cleaning (24), comparison (6), encoding and developer utilities (18), and advanced utilities (22). The homepage presents six popular tools and six category entry points; the full directory is at `#/tools`. There are 30 fixed hash routes, six dedicated category pages, and 92 dynamic `#/tools/<tool-id>` pages. Routes work from a GitHub Pages project path. Select a tool from the library or use `Ctrl/⌘ + K` to search. Most tools update the result panel as the input or tool options change.

Workspace documents, snippets, custom workflows, favorites, recent items, goals, drafts, and preferences remain in versioned LocalStorage. Workspace and snippet JSON exports can be moved to another browser. Batch processing accepts multiple TXT files and downloads JSON or ZIP results. The ZIP writer uses uncompressed browser-generated entries and needs no dependency.

## Checks

Requires Node.js 20 or newer for the built-in test runner:

```sh
npm run check
npm test
npm run test:browser
```

The browser smoke test uses local Chrome/Chromium through the Chrome DevTools Protocol. It visits all fixed routes and all 92 tool routes, and checks homepage separation, keyboard search, storage migration/recovery, custom workflow options, snippet and workspace portability, multi-file processing, oversize rejection, ZIP integrity, XSS-safe Markdown, and large-text handling. Set `CHROME_BIN` if Chrome is not in a standard location. The pure tool tests do not require browser packages or an install step.

Production builds are generated with `npm run build` and tested with `npm run test:production`. There is no PWA manifest or service worker. Firefox is available for a resource-load check, but not automated DOM assertions; Safari is unavailable in the Windows test environment. See the verification tracker for exact coverage and limits.

## GitHub Pages deployment

The included `.github/workflows/deploy-pages.yml` workflow can build `dist/` and deploy it with GitHub Pages:

1. Push this folder to the `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Save the setting and open the Pages URL shown by GitHub.

All app assets and module imports use relative paths. `index.html` is the entry point, and `404.html` provides a static not-found page. `sitemap.xml` and `robots.txt` currently use the repository owner’s default GitHub Pages URL (`https://a-thiyagarajan.github.io/TextKit/`); update those two files if the repository uses a custom domain or a different Pages URL.

## Project files

- `index.html` — semantic app shell and static content
- `styles.css` — responsive warm-green visual system, workspace, tool library, and themes
- `app.js` — browser UI, LocalStorage, search, editor controls, history, and downloads
- `tools.js` — 92 tool definitions and local processing functions
- `routes.js` — 30 fixed hash routes and six category definitions; tool routes are dynamic
- `storage.js` — versioned storage, migration, and portability
- `zip.js` — dependency-free ZIP creation for batch exports
- `server.js` — local static development server used by `npm run dev`
- `tests/` — Node unit, project-contract, and optional Chrome smoke tests
- `TEXTKIT_AUDIT_REPORT.md` — implementation audit and known verification limits
- `TEXTKIT_VERIFICATION_TRACKER.md` — per-tool and application test status
- `assets/textkit-hero.png` — supplied homepage hero illustration
