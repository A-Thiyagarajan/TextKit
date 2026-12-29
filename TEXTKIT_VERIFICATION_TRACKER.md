# TextKit verification tracker

Verification date: 2026-12-29. Status is based on the checks listed here; unsupported browser paths are marked untested or partial.

## Utilities

| Group | Tool IDs | Status | Verification |
| --- | --- | --- | --- |
| Text Case Converter | `uppercase`, `lowercase`, `title-case`, `sentence-case`, `capitalize-words`, `toggle-case`, `camel-case`, `pascal-case`, `snake-case`, `kebab-case`, `constant-case`, `inverse-case` | PASS | Exact fixture output plus Unicode and separators. |
| Text Counter & Analyzer | `word-counter`, `character-counter`, `sentence-counter`, `paragraph-counter`, `line-counter`, `reading-time`, `speaking-time`, `average-word-length`, `longest-word`, `frequent-words` | PASS | Exact fixture/count assertions; configurable WPM, Unicode, empty text. |
| Text Formatter | Original 16: `remove-extra-spaces`, `remove-duplicate-lines`, `remove-empty-lines`, `trim-lines`, `sort-az`, `sort-za`, `reverse-lines`, `reverse-text`, `add-line-numbers`, `remove-line-numbers`, `add-prefix`, `add-suffix`, `find-replace`, `remove-punctuation`, `remove-numbers`, `remove-special-characters`. Added 8: `normalize-whitespace`, `strip-html-tags`, `remove-emoji`, `remove-repeated-characters`, `indent-text`, `bullet-list`, `numbered-list`, `format-paragraphs`. | PASS | Fixture assertions for old and new functions; per-tool edge-input sweep. |
| Text Comparison | `text-difference`, `side-by-side`, `highlight-added`, `highlight-removed`, `similarity`, `duplicate-text` | PASS | Word-level diff segments, identical text, similarity output. UI uses the shared editor and comparison input option. |
| Encoder & Developer Tools | Original 12: `base64-encode`, `base64-decode`, `url-encode`, `url-decode`, `html-encode`, `html-decode`, `unicode-escape`, `binary-to-text`, `text-to-binary`, `hex-to-text`, `text-to-hex`, `rot13`. Added 6: `json-format`, `json-minify`, `json-validate`, `html-to-text`, `regex-test`, `regex-explain`. | PASS | Round trips and exact fixtures; invalid Base64, URL, binary, hex, Unicode, JSON, and regex cases. Regex explanation is heuristic. |
| Advanced Text Utilities | Original 14: `lorem-generator`, `random-text`, `random-words`, `deduplicator`, `email-extractor`, `url-extractor`, `hashtag-extractor`, `mention-extractor`, `keyword-extractor`, `text-to-slug`, `slug-to-text`, `markdown-preview`, `text-statistics`, `character-frequency`. Added 8: `random-sentence`, `random-paragraph`, `placeholder-text`, `random-username`, `random-slug`, `random-number-list`, `dummy-email`, `random-hashtag`. | PASS | Extraction, generated output, deterministic seeded output, slug/Markdown and analysis fixtures. |

All 92 tools were also run with ordinary text, empty text, Unicode, multiline text, punctuation/special characters, and 10,000-character input. This generic sweep verifies the operation returns or raises through its defined error path; it is not a separate expected-output fixture for every data shape.

## Application checks

| Feature | Status | Evidence / limit |
| --- | --- | --- |
| Homepage and all fixed hash routes | PASS | Chrome checks homepage section separation and visits all registered fixed routes, including the six dedicated category pages. |
| All 92 individual tool routes | PASS | Chrome opens every `#/tools/<tool-id>` route and checks that its matching utility is active and the detail panel appears. |
| Static internal links and GitHub Pages-relative assets | PASS | Unit contract resolves every static hash route/anchor and checks relative CSS/module/favicon paths. No public deployment was performed. |
| Directory filters, keyword search, sort, favorite filter | PARTIAL | Implemented; link and search paths are smoke checked, but each sort/filter combination is not separately asserted. |
| Live editor, before/after output, undo/redo, find/replace | PASS | Chrome checks live processing, undo/redo, and configured find/replace. |
| Keyboard operation and search focus | PASS | Chrome opens a tool with Enter, opens search with Ctrl/⌘+K, navigates with arrows/Enter, checks Tab/Shift+Tab cycling and focus restoration. |
| Legacy storage migration and corrupted storage recovery | PASS | Unit and Chrome checks cover migration, malformed JSON fallback, wrong-shaped favorite fallback, and invalid import rejection before applying changes. |
| TXT import/download and CSV/JSON export | PASS | Chrome imports a real TXT file, checks a downloaded TXT, and checks CSV/JSON exports. |
| Markdown/HTML export and print | IMPLEMENTED, NOT SEPARATELY TESTED | Actions are wired but those specific browser outputs were not asserted. |
| Focus mode, line spacing, font size, wrapping, fullscreen | PARTIAL | Font size and wrapping are exercised; focus, spacing, and fullscreen transitions are not individually asserted. |
| Favorites, recent tools, optional sessions, theme | PASS | Chrome checks favorite/theme persistence and session opt-in/clear. |
| Documents and snippets | PASS | Chrome creates a document, exports workspace JSON containing it, reimports that export, and checks snippet JSON import/export. |
| Workflow persistence and custom operation options | PASS | Chrome saves an `add-prefix` workflow with a custom prefix option and verifies the saved workflow reuses it. |
| Batch processing and large file rejection | PASS | Chrome processes two TXT files and checks per-file output; a file over 10 MB is rejected before reading. |
| ZIP export integrity | PASS | Chrome checks downloaded archive signatures, file count, names, and contents; Node unit test also verifies stored entries and CRC values. |
| Analyzer charts and report downloads | IMPLEMENTED, NOT SEPARATELY TESTED | Statistics and JSON/CSV/print actions are wired, but individual analyzer report downloads were not asserted. |
| XSS / unsafe HTML | PASS | Node tests check escaped raw HTML and non-linking `javascript:` URLs; Chrome confirms Markdown input creates no `img`/`script` and executes no inline handler. |
| Large-text processing | PASS | Chrome counts 250,000 characters’ worth of words and checks under 3 seconds; Node tests also exercise 100,000+ character strings and 10,000-character input through each utility. |
| Writing assistant | PARTIAL | Heuristic checks run locally; they can miss issues or flag valid writing. Not grammar correction. |
| Daily word goal | PARTIAL | Goal is stored locally and positive edit word-count increases contribute; no progress chart or detailed time log. |
| Mobile/tablet/desktop overflow | PASS | Chrome checks 320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920, and 2560 px. |
| Runtime/console errors in tested paths | PASS | Browser smoke finished with no captured runtime exceptions or console errors. |
| Firefox compatibility | PARTIAL | Installed Firefox fetched the homepage, stylesheet, and JavaScript modules over HTTP; no DOM assertion automation was available. |
| Safari compatibility | NOT TESTED | Safari is unavailable in this Windows environment. |
| PWA/offline functionality | NOT IMPLEMENTED | No manifest or service worker exists. |
| Production build | PASS | `npm run build` regenerates `dist/`; `npm run test:production` passes below a `/TextKit` repository path. |
| Clipboard/fullscreen permission behavior | PARTIAL | Fallback/error handling exists; permission/fullscreen transitions were not asserted. |
| Public GitHub Pages deployment | NOT TESTED | Static path compatibility was checked; nothing was published. |

## Commands run

```sh
npm run check
npm test
npm run test:browser
```
