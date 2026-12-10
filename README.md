# Citizenship Study Guide

A calm, offline-friendly study manual and printable toolkit for the U.S. naturalization civics and English tests. It is built for working adults who are piecing together videos, photocopied question sheets, and advice from coworkers, and who need one clear place to start.

The guide covers a work-friendly study plan, civics flashcards, speaking prompts and a mock interview, N-400 paperwork organization, and a simple way to verify answers against official USCIS materials. It includes printable study calendars, mock interview scripts, and confidence logs.

This is education, not legal advice. For your case, use the official [USCIS Citizenship Resource Center](https://www.uscis.gov/citizenship) or a licensed immigration attorney or Department of Justice-accredited representative.

## What is inside

| Part | What it helps you do |
| --- | --- |
| [Start Here](docs/01-start-here.md) | Understand the test, build a 20-minute habit, and take the first three steps. |
| [AI Study Plan](docs/02-ai-study-plan.md) | Use a chatbot safely for planning, quizzing, and speaking practice. |
| [Civics Test](docs/03-civics-test.md) | Learn the 2008 and 2025 formats, a 20-question pocket set, and a review schedule. |
| [Speaking and Interview](docs/04-speaking-and-interview.md) | Practice 20 speaking prompts, N-400 yes-or-no questions, reading, writing, and a full mock interview. |
| [N-400 Paperwork](docs/05-n400-paperwork.md) | Build a one-folder system, travel log, document checklist, and a calm weekly paperwork habit. |
| [Verify Official Sources](docs/06-verify-official-sources.md) | Check changing answers, spot outdated material, and keep a source log. |
| [Printable calendar](site/study-calendar.html) | Follow an eight-week rhythm with checkboxes and rest days. |
| [Flashcards](site/civics-flashcards.html) | Practice more than 100 stable questions from the 2025 USCIS bank. |
| [Mock interview](site/mock-interview.html) | Run a full officer-and-applicant script with a practice partner. |
| [Confidence log](site/confidence-log.html) | Record what you practiced and what to review in two minutes a day. |

The static site is in `site/`. The manual is in `docs/`. The shared civics deck is in `data/`. The small command-line tools are in `tools/`.

## Usage

No dependencies are required. Use Node.js 18 or newer for the tools and tests. Run these commands from the repository root.

### 1. Run the automated tests

```bash
npm test
```

This runs the offline test suite with Node's built-in test runner. It checks the calendar generator, the flashcard deck, local links, the required documentation, the license, and the no-stub content rules.

### 2. Check every local link

```bash
npm run check-links
```

The checker scans Markdown and HTML files, skips external URLs, and reports missing files or missing anchors.

### 3. Generate a dated eight-week calendar

```bash
node tools/study-calendar.js --start 2026-01-05 --output study-calendar-generated.md
```

Change the start date to your real start date. The command writes a printable Markdown calendar with dates, focus areas, tasks, rest days, and checkboxes. To see all options, run:

```bash
node tools/study-calendar.js --help
```

### 4. Print a civics study sheet

```bash
node tools/flashcards.js --category Government --count 10
```

Available categories are `Principles`, `Government`, `Rights`, `History`, and `Symbols`. To list them from the deck, run:

```bash
node tools/flashcards.js --list-categories
```

### 5. Print a shuffled self-test with an answer key

```bash
node tools/flashcards.js --random --seed 7 --hide-answers --key --count 20
```

Use the same seed to repeat the same order. Change the seed for a new set. To write the sheet to a file, add `--output cards.txt`.

### 6. Open the static site

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/site/](http://localhost:8000/site/) in your browser. Serving from the repository root lets the site link to the Markdown manual and the shared data file. Stop the server with `Ctrl+C`.

The flashcard page loads `data/civics-questions.js` directly, so it also works when you open `site/civics-flashcards.html` from your file manager in most browsers. The local server is the most reliable option.

## How the tools work

- **`tools/study-calendar.js`** builds an eight-week plan from pure functions. It validates dates and limits, assigns a weekly focus, rotates daily tasks, and formats a printable Markdown table. There are no network calls.
- **`tools/flashcards.js`** loads the shared civics deck, validates official question numbers, filters by category, shuffles with a repeatable seed, and formats a study sheet. It can hide answers and print a separate key.
- **`tools/check-links.js`** walks the repository, extracts links from Markdown and HTML, resolves relative paths, and checks anchors. It ignores external URLs and fenced code blocks.

The tools use only the Node.js standard library. The site uses plain HTML, CSS, and JavaScript. Nothing is sent to a server, and no API keys are needed.

## Civics data

The deck contains more than 100 stable questions from the USCIS 2025 Naturalization Civics Test. The official bank has 128 questions. Answers that change after elections or appointments, such as the president, vice president, speaker, chief justice, senators, representative, and governor, are intentionally kept out of the deck. Use the [USCIS Civics Test Updates page](https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates) and the worksheet in the verification guide.

Official sources:

- [USCIS Citizenship Resource Center](https://www.uscis.gov/citizenship)
- [2025 Civics Test](https://www.uscis.gov/citizenship-resource-center/naturalization-test-and-study-resources/2025-civics-test)
- [128 Civics Questions and Answers (PDF)](https://www.uscis.gov/sites/default/files/document/questions-and-answers/2025-Civics-Test-128-Questions-and-Answers.pdf)
- [Civics Test Updates](https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates)
- [Naturalization Interview and Test](https://www.uscis.gov/citizenship/learn-about-citizenship/the-naturalization-interview-and-test)
- [Form N-400](https://www.uscis.gov/n-400)

## Testing

```bash
npm test
npm run check-links
node tools/check-links.js
```

The test suite runs offline. It does not download packages or call a network service. It uses `node --test`, `node:assert`, and the built-in `fs` and `path` modules.

The content tests enforce the quality rules for this project:

- `LICENSE` contains the required copyright line.
- `README.md` has a Usage section with runnable commands and credits Asdale Dynamics, LLC.
- The manual has at least three substantial documents with a total of at least 6,000 words.
- Every manual document links to USCIS and includes the not-legal-advice disclaimer.
- The static site has the required printable pages.
- No stubs, unfinished markers, or filler text are present.
- No GitHub Actions workflows are included.

## Project structure

```text
.
├── data/
│   └── civics-questions.js
├── docs/
│   ├── 01-start-here.md
│   ├── 02-ai-study-plan.md
│   ├── 03-civics-test.md
│   ├── 04-speaking-and-interview.md
│   ├── 05-n400-paperwork.md
│   └── 06-verify-official-sources.md
├── site/
│   ├── index.html
│   ├── study-calendar.html
│   ├── civics-flashcards.html
│   ├── mock-interview.html
│   ├── confidence-log.html
│   └── styles.css
├── tests/
│   ├── study-calendar.test.js
│   ├── flashcards.test.js
│   ├── links.test.js
│   └── content.test.js
├── tools/
│   ├── study-calendar.js
│   ├── flashcards.js
│   └── check-links.js
├── idea.md
├── STATUS.md
├── LICENSE
└── README.md
```

## Privacy and safety

This project is local-first. It does not include accounts, tracking, analytics, API keys, or personal data. The AI prompts in the manual are for any chatbot you choose; the project never contacts an AI service itself. Do not paste your A-number, Social Security number, case details, or documents into a chatbot. Use the official USCIS materials for facts and a qualified professional for legal advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

Built and maintained by Asdale Dynamics, LLC, with a focus on beginner-friendly AI education, practical guides, and local-first tools.
