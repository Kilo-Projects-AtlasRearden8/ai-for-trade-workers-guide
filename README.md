# AI for Trade Workers: Beginner Manual

A plain-English, step-by-step beginner manual for electricians, plumbers, and HVAC technicians who want to use free AI tools for job estimates, code lookups, and client messages. Printable worksheets included. Education only.

Credit Asdale Dynamics, LLC.

## What is inside

- `docs/ai-for-estimates.md` - writing job estimates with AI, with example prompts and a printable worksheet.
- `docs/code-lookups.md` - looking up NEC, IPC, IMC, and IRC code information with AI, with verification steps and a printable worksheet.
- `docs/client-messages.md` - writing new-lead replies, estimate follow-ups, scheduling, delay, and payment messages with AI, with templates and a printable worksheet.
- `site/` - static HTML versions of the three guides plus a printable worksheet page, readable offline in any browser.
- `tests/links.test.js` - offline test that checks every internal link in the HTML site resolves to an existing file.

## Usage

Open the site in any browser, no installation required:

```
open site/index.html
```

Or, if `open` is not available, double-click `site/index.html` in your file explorer.

Read the guides:

```
# Estimates guide
site/estimates.html

# Code lookups guide
site/codes.html

# Client messages guide
site/messages.html

# Printable worksheet
site/worksheet.html
```

Run the offline link test:

```
node --test tests/links.test.js
```

Print any guide or the worksheet from your browser's print menu (Ctrl+P / Cmd+P).

## Who this is for

Residential and light-commercial trade workers - electricians, plumbers, and HVAC technicians - especially solo owners and apprentices who have no office staff. Written for beginners: no technical background needed.

## Education only

This manual is for education only. It is not a substitute for a contractor's license, insurance, permits, the official code book, your authority having jurisdiction, legal advice, tax advice, or professional pricing. Always verify code and pricing against official sources and local rules before bidding work.

## Credit

Created by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.

## License

MIT License. See `LICENSE`. Copyright (c) 2026 Asdale Dynamics, LLC.
