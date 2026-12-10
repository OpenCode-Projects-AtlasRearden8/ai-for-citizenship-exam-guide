"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  loadDeck,
  validateDeck,
  listCategories,
  filterCards,
  shuffle,
  formatStudySheet,
  parseArgs
} = require("../tools/flashcards.js");

test("the deck loads and passes validation", () => {
  const deck = loadDeck();
  assert.equal(deck.version, "2025");
  assert.ok(deck.cards.length >= 100);
  assert.equal(validateDeck(deck), true);
  assert.ok(deck.officialSource.includes("uscis.gov"));
});

test("official question numbers are unique", () => {
  const deck = loadDeck();
  const numbers = deck.cards.map((card) => card.n);
  assert.equal(new Set(numbers).size, numbers.length);
});

test("categories are listed in alphabetical order", () => {
  const deck = loadDeck();
  assert.deepEqual(listCategories(deck), [
    "Government",
    "History",
    "Principles",
    "Rights",
    "Symbols"
  ]);
});

test("filtering by category is case insensitive", () => {
  const deck = loadDeck();
  const cards = filterCards(deck, { category: "government" });
  assert.ok(cards.length > 20);
  assert.ok(cards.every((card) => card.category === "Government"));
});

test("filtering with a limit returns only that many cards", () => {
  const deck = loadDeck();
  const cards = filterCards(deck, { category: "History", limit: 7 });
  assert.equal(cards.length, 7);
  assert.ok(cards.every((card) => card.category === "History"));
});

test("an unknown category returns no cards", () => {
  const deck = loadDeck();
  assert.deepEqual(filterCards(deck, { category: "Astronomy" }), []);
});

test("an invalid limit is rejected", () => {
  const deck = loadDeck();
  assert.throws(() => filterCards(deck, { limit: 0 }), /count must be a positive whole number/);
});

test("shuffle is repeatable with the same seed and does not mutate the input", () => {
  const deck = loadDeck();
  const cards = deck.cards.slice(0, 20);
  const first = shuffle(cards, 42);
  const second = shuffle(cards, 42);
  const different = shuffle(cards, 43);
  assert.deepEqual(first, second);
  assert.notDeepEqual(first, different);
  assert.deepEqual(cards, deck.cards.slice(0, 20));
});

test("study sheet includes the official source and answers", () => {
  const deck = loadDeck();
  const cards = filterCards(deck, { category: "Principles", limit: 2 });
  const sheet = formatStudySheet(cards);
  assert.match(sheet, /USCIS, 128 Civics Questions and Answers/);
  assert.match(sheet, /Answer:/);
  assert.match(sheet, /Also accepted:/);
  assert.match(sheet, /not legal advice/);
  assert.match(sheet, /Cards: 2/);
});

test("hidden answers omit answers until the optional key", () => {
  const deck = loadDeck();
  const cards = filterCards(deck, { category: "Symbols", limit: 1 });
  const hidden = formatStudySheet(cards, { showAnswers: false, showKey: true });
  assert.doesNotMatch(hidden, /Answer:/);
  assert.match(hidden, /Answer key/);
  assert.match(hidden, /Washington, D\.C\./);
});

test("parseArgs reads flashcard options", () => {
  const options = parseArgs([
    "--category",
    "History",
    "--count",
    "12",
    "--random",
    "--seed",
    "9",
    "--hide-answers",
    "--key",
    "--output",
    "cards.txt"
  ]);
  assert.equal(options.category, "History");
  assert.equal(options.limit, 12);
  assert.equal(options.random, true);
  assert.equal(options.seed, 9);
  assert.equal(options.showAnswers, false);
  assert.equal(options.showKey, true);
  assert.equal(options.output, "cards.txt");
});
