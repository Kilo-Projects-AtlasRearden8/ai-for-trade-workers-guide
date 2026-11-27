# Status: AI for Trade Workers Beginner Manual

## What was built

A beginner manual for electricians, plumbers, and HVAC technicians who want to use free AI tools for job estimates, code lookups, and client messages. Plain English, step by step, with printable worksheets. Education only. Credit Asdale Dynamics, LLC.

Files:
- `idea.md` — idea record with VERDICT: BUILD
- `README.md` — overview, warm polished tone, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `docs/ai-for-estimates.md` — estimate-writing guide (1118 words)
- `docs/code-lookups.md` — code lookup guide (1048 words)
- `docs/client-messages.md` — client message guide (1030 words)
- Total docs word count: 3196 words (3 docs, exceeds 3000-word minimum)
- `site/index.html` — landing page linking to all guides and the worksheet
- `site/estimates.html` — HTML version of the estimates guide
- `site/codes.html` — HTML version of the code lookups guide
- `site/messages.html` — HTML version of the client messages guide
- `site/worksheet.html` — combined printable worksheet
- `site/style.css` — shared stylesheet with print media query
- `tests/links.test.js` — offline test verifying all internal HTML links resolve
- `STATUS.md` — this file

## How to run

Open the site in any browser, no installation required:

```
open site/index.html
```

Or double-click `site/index.html` in your file explorer.

Read the guides:

```
site/estimates.html
site/codes.html
site/messages.html
site/worksheet.html
```

Print any guide or worksheet from your browser's print menu (Ctrl+P / Cmd+P).

Run the offline link test:

```
node --test tests/links.test.js
```

## Verification results

- `node --test tests/links.test.js`: 1 suite, 1 test, 0 failures — every internal link in `site/*.html` resolves to an existing file; `style.css` exists and is linked.
- Docs total 3196 words across 3 guides, exceeding the 3000-word minimum.
- All pages include working local navigation links, print-friendly styles, education-only disclaimers, and credit to Asdale Dynamics, LLC.
- `LICENSE` copyright line is exactly: Copyright (c) 2026 Asdale Dynamics, LLC
- `README.md` includes a Usage section with copy-paste commands.
- No stubs, TODOs, or placeholder content found (grep for TODO/FIXME/placeholder/stub returned no matches).
- No `.github/workflows` files present.
- No secrets, API keys, or personal data in files.

## Known gaps

- No live code examples or AI integration (manual is educational prompt templates, not software).
- Word counts verified manually with `wc -w`; no automated word-count test exists.
- Visual rendering not tested beyond link validation; HTML validated structurally by opening links only.
- Local amendments to codes vary by jurisdiction; users must confirm with their AHJ (disclaimed in-guide).

Credit: Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.
