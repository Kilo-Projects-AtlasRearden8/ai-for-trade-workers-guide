# AI for Trade Workers: A Beginner's Manual

A plain-English, step-by-step guide for electricians, plumbers, and HVAC technicians who want to use free AI tools for job estimates, code lookups, and client messages. Printable worksheets included. Education only.

Credit Asdale Dynamics, LLC.

## Who this is for

You are a residential or light-commercial trade worker — an electrician, plumber, or HVAC technician. Maybe you are a solo owner with no office staff, or an apprentice learning the ropes. You write estimates by hand on paper or in phone notes, and you Google building, electrical, plumbing, and HVAC codes on your phone while standing in a customer's home.

This manual is written for beginners. You do not need to be technical. You do not need to pay for estimating software. Everything here uses free AI chat tools you can open in a phone or computer browser.

## Why this manual exists

Today, trade workers lose billable hours writing estimates by hand and searching codes on a phone. A residential electrician rewiring a kitchen can spend 30 to 45 minutes hand-writing an estimate, then another 20 minutes Googling NEC code sections before sending a quote. Estimates come out inconsistent, and it is easy to forget line items like permits, disposal fees, or travel time.

This manual shows you how to use a free AI chat tool to:

- Draft a complete, organized job estimate in minutes from a few details you provide.
- Find NEC, IPC, IMC, and IRC code information faster than flipping through a book.
- Write clear, friendly client messages — new leads, scheduling, delays, payment reminders, and responses to unhappy customers.

AI drafts the language; you own the numbers. You still review every estimate, verify every code section against the official book, and read every message before you send it.

## What is inside

| File | What it covers |
|------|----------------|
| `docs/ai-for-estimates.md` | Writing job estimates with AI: example prompts, pricing steps, and a printable estimate worksheet. |
| `docs/code-lookups.md` | Looking up NEC, IPC, IMC, and IRC code information with AI: verification steps and a printable code lookup worksheet. |
| `docs/client-messages.md` | Writing client messages with AI: templates for new leads, scheduling, delays, payments, and complaints, plus a printable message worksheet. |
| `site/` | Static HTML versions of all three guides plus a combined printable worksheet, readable offline in any browser. |
| `tests/links.test.js` | Offline test that checks every internal link in the HTML site resolves to an existing file. |

All three guides include printable worksheets you can fill out on site, then type the answers into your AI tool.

## Usage

Open the site in any browser. No installation is required:

```
open site/index.html
```

If `open` is not available on your system, double-click `site/index.html` in your file explorer instead.

Read the guides:

```
# Estimates guide
site/estimates.html

# Code lookups guide
site/codes.html

# Client messages guide
site/messages.html

# Printable worksheet (all three worksheets on one page)
site/worksheet.html
```

Print any guide or the worksheet from your browser's print menu (Ctrl+P on Windows/Linux, Cmd+P on Mac).

Run the offline link test to verify the site is healthy:

```
node --test tests/links.test.js
```

## How to use the worksheets

1. Print a worksheet (or pick one up on your phone).
2. While walking the job, fill in the customer details, scope of work, materials, labor hours, and your rates.
3. Type those answers into your AI chat tool using the prompt template in the matching guide.
4. Review the AI's draft carefully — check the numbers yourself with a calculator.
5. Send the estimate or message to your customer, then keep a copy in your records.

## Education only

This manual is for education only. It is not a substitute for a contractor's license, insurance, permits, the official code book, your authority having jurisdiction (the building inspector who approves your work), legal advice, tax advice, or professional pricing. Always verify code and pricing against official sources and local rules before bidding work.

Never paste real customer names, addresses, phone numbers, or financial data into a public AI tool. Use initials or "Customer A" if you want to stay cautious.

## Credit

Created by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.

Asdale Dynamics, LLC is an Indiana company (formed October 2026) founded by Dylan Asdale, a registered nurse turned AI author. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending. This manual follows that same style.

## License

MIT License. See `LICENSE`. Copyright (c) 2026 Asdale Dynamics, LLC.
