# STATUS

## What was built

A complete beginner manual and offline toolkit for adults preparing for the U.S. naturalization civics and English tests. The project includes:

- Six substantial Markdown guides in `docs/` covering the test overview, AI-assisted study, civics, speaking and the interview, N-400 paperwork, and official-source verification.
- A static HTML site in `site/` with a landing page, printable eight-week calendar, interactive civics flashcards, printable current officials worksheet, printable mock interview script, and printable confidence log.
- A shared deck of 120 stable civics questions in `data/civics-questions.js`, based on the USCIS 2025 Naturalization Civics Test.
- Three dependency-free Node.js tools: a study calendar generator, a flashcard study-sheet generator, and a local link checker.
- An offline test suite in `tests/` covering the tools, the deck, local links, required content, the license, and the content-completeness rules.
- An MIT `LICENSE` with the required copyright line and a README with usage commands, a quick-start path, a test-version comparison, printing and offline notes, accessibility notes, troubleshooting, and credit to Asdale Dynamics, LLC.

The manual is warm, plain English, and explicitly not legal advice. It links to official USCIS pages for facts and for changing answers about current officials. The practice script uses a clearly fictional sample name and dates.

## How to run it

From the repository root:

```bash
npm test
npm run check-links
node tools/study-calendar.js --start 2026-01-05 --output study-calendar-generated.md
node tools/flashcards.js --category Government --count 10
node tools/flashcards.js --random --seed 7 --hide-answers --key --count 20
python3 -m http.server 8000
```

Then open `http://localhost:8000/site/` in a browser. The site links to the Markdown manual with relative paths, so serve it from the repository root.

No `npm install` is required. The tools use only the Node.js standard library (Node 18 or newer).

## Verification results

- `npm test`: 38 tests passed, 0 failed, 0 skipped.
- `npm run check-links`: 149 local links checked in 15 Markdown and HTML files; no broken links.
- Manual size: 11,622 words across six documents.
  - `01-start-here.md`: 1,627 words.
  - `02-ai-study-plan.md`: 1,760 words.
  - `03-civics-test.md`: 2,190 words.
  - `04-speaking-and-interview.md`: 2,284 words.
  - `05-n400-paperwork.md`: 2,019 words.
  - `06-verify-official-sources.md`: 1,742 words.
- Civics deck: 120 cards, official question numbers unique, all answers non-empty, no current-official answers stored.
- Calendar tool: generates an eight-week, 40-session plan with dated sessions, rest days, and a Markdown print layout.
- Flashcard tool: filters by category, limits the count, shuffles with a repeatable seed, hides answers, and prints an answer key.
- Static site: served locally with Python and checked over HTTP; all six pages, the stylesheet, and the shared data file returned successfully.
- Flashcard app: Chrome loaded the deck and rendered 120 cards from the shared data file, and the updated navigation links to the current officials page.
- Print check: Chrome generated PDFs of the calendar (5 pages), mock interview, confidence log, and current officials worksheet (2 pages, letter size) using the print styles.
- Marker sweep: the content-completeness check reports zero findings across tracked files.
- License: MIT, with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- No GitHub Actions workflows, no API keys, no secrets, and no personal data.

## Known gaps

- The deck covers 120 stable questions, not the full 128-question bank. The eight omitted questions depend on current officials or state-specific facts. The manual handles them with a dated worksheet, a printable online worksheet, and the official USCIS Civics Test Updates page. This is intentional so the deck does not go stale.
- The project does not include audio recordings or automatic pronunciation scoring. Learners record themselves or practice with a partner, as described in the speaking guide.
- The manual is in English on purpose, because the English test is part of the interview. It does not include translations.
- The static site has no build step and no browser automation tests. The HTML is plain, the JavaScript is small, and local links are checked, but a human should still open the site in a browser before publishing.
- Print layouts depend on the browser and printer. The pages include print styles, but paper size and margins should be checked on the target printer.
- The project is educational and is not legal advice. Complicated cases, arrests, long trips, tax problems, and prior denials should be reviewed with a licensed immigration attorney or a Department of Justice-accredited representative.
- The test suite was run on Node.js 20.19.2. The package declares Node.js 18 or newer, but older versions were not tested here.
