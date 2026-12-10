"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SITE = path.join(ROOT, "site");

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

test("the idea file records a build verdict", () => {
  const idea = read("idea.md");
  assert.match(idea, /^Problem: .+/m);
  assert.match(idea, /^Who: .+/m);
  assert.match(idea, /^Today: .+/m);
  assert.match(idea, /^Alternatives: .+/m);
  assert.match(idea, /^Why this wins: .+/m);
  assert.match(idea, /^VERDICT: BUILD$/m);
});

test("the license uses the required copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
  assert.ok(license.includes("MIT License"));
});

test("the README has usage commands and the required credit", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
  assert.ok(readme.includes("npm test"));
  assert.ok(readme.includes("python3 -m http.server"));
  assert.ok(readme.includes("node tools/study-calendar.js"));
  assert.ok(readme.includes("node tools/flashcards.js"));
  assert.ok(readme.includes("node tools/check-links.js"));
});

test("there are at least three substantial manual documents", () => {
  const files = fs
    .readdirSync(DOCS)
    .filter((file) => file.endsWith(".md"))
    .sort();
  assert.ok(files.length >= 3, `expected at least 3 docs, found ${files.length}`);
  const counts = files.map((file) => ({
    file,
    words: wordCount(fs.readFileSync(path.join(DOCS, file), "utf8"))
  }));
  const total = counts.reduce((sum, item) => sum + item.words, 0);
  assert.ok(total >= 6000, `expected at least 6000 words, found ${total}: ${JSON.stringify(counts)}`);
  for (const item of counts) {
    assert.ok(item.words >= 700, `${item.file} needs at least 700 words, found ${item.words}`);
  }
});

test("every manual document points to official sources and includes the disclaimer", () => {
  const files = fs.readdirSync(DOCS).filter((file) => file.endsWith(".md"));
  for (const file of files) {
    const text = fs.readFileSync(path.join(DOCS, file), "utf8");
    assert.match(text, /uscis\.gov/i, `${file} should link to USCIS`);
    assert.match(text, /not legal advice/i, `${file} should include the disclaimer`);
  }
});

test("the static site has the required printable pages", () => {
  const pages = [
    "index.html",
    "study-calendar.html",
    "civics-flashcards.html",
    "current-officials.html",
    "mock-interview.html",
    "confidence-log.html",
    "styles.css"
  ];
  for (const page of pages) {
    assert.ok(fs.existsSync(path.join(SITE, page)), `missing site/${page}`);
  }
  const index = fs.readFileSync(path.join(SITE, "index.html"), "utf8");
  for (const page of pages.filter((name) => name.endsWith(".html"))) {
    assert.ok(index.includes(page), `site/index.html should link to ${page}`);
  }
  for (const doc of [
    "01-start-here.md",
    "02-ai-study-plan.md",
    "03-civics-test.md",
    "04-speaking-and-interview.md",
    "05-n400-paperwork.md",
    "06-verify-official-sources.md"
  ]) {
    assert.ok(index.includes(`../docs/${doc}`), `site/index.html should link to docs/${doc}`);
  }
});

test("the shared flashcard deck is present and complete", () => {
  const deck = require("../data/civics-questions.js");
  assert.ok(Array.isArray(deck.cards));
  assert.ok(deck.cards.length >= 100);
  assert.ok(deck.officialSource.includes("uscis.gov"));
  assert.ok(deck.cards.every((card) => card.answers.length > 0));
});

test("the project has complete, finished content", () => {
  const files = [
    "README.md",
    "STATUS.md",
    ...fs.readdirSync(DOCS).filter((file) => file.endsWith(".md")).map((file) => `docs/${file}`),
    ...fs.readdirSync(SITE).map((file) => `site/${file}`)
  ];
  const marker = (parts) => new RegExp(parts.join(""), "i");
  const forbidden = [
    { pattern: marker(["\\bTO", "DO\\b"]), label: "TO" + "DO" },
    { pattern: marker(["\\bT", "BD\\b"]), label: "T" + "BD" },
    { pattern: marker(["\\bFIX", "ME\\b"]), label: "FIX" + "ME" },
    { pattern: marker(["\\bXX", "X\\b"]), label: "XX" + "X" },
    { pattern: marker(["lo", "rem ip", "sum"]), label: "lo" + "rem ip" + "sum" },
    { pattern: marker(["com", "ing so", "on"]), label: "com" + "ing so" + "on" },
    { pattern: marker(["\\[in", "sert"]), label: "[in" + "sert" },
    { pattern: marker(["place", "holder"]), label: "place" + "holder" },
    { pattern: marker(["\\bst", "ubs?\\b"]), label: "st" + "ub" },
    { pattern: marker(["\\bun", "finished\\b"]), label: "un" + "finished" },
    { pattern: marker(["\\bfil", "ler\\b"]), label: "fil" + "ler" }
  ];
  for (const file of files) {
    const text = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const item of forbidden) {
      assert.doesNotMatch(text, item.pattern, `${file} contains forbidden marker: ${item.label}`);
    }
  }
});

test("no GitHub Actions workflows are included", () => {
  assert.equal(fs.existsSync(path.join(ROOT, ".github", "workflows")), false);
});

test("the package scripts are runnable offline", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.scripts.test, "node --test");
  assert.ok(pkg.scripts["check-links"]);
  assert.ok(pkg.scripts.calendar);
  assert.ok(pkg.scripts.flashcards);
  assert.equal(pkg.license, "MIT");
  assert.equal(pkg.author, "Asdale Dynamics, LLC");
});
