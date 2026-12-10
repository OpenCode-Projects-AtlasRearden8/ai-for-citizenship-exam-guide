#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const DECK_PATH = path.join(__dirname, "..", "data", "civics-questions.js");

function loadDeck() {
  const deck = require(DECK_PATH);
  validateDeck(deck);
  return deck;
}

function validateDeck(deck) {
  if (!deck || !Array.isArray(deck.cards) || deck.cards.length === 0) {
    throw new Error("civics deck must contain a non-empty cards array");
  }
  const seen = new Set();
  for (const card of deck.cards) {
    if (!Number.isInteger(card.n) || card.n < 1) {
      throw new Error("every card needs a positive official question number");
    }
    if (seen.has(card.n)) {
      throw new Error(`duplicate official question number: ${card.n}`);
    }
    seen.add(card.n);
    if (typeof card.category !== "string" || card.category.trim() === "") {
      throw new Error(`card ${card.n} needs a category`);
    }
    if (typeof card.question !== "string" || card.question.trim() === "") {
      throw new Error(`card ${card.n} needs a question`);
    }
    if (!Array.isArray(card.answers) || card.answers.length === 0) {
      throw new Error(`card ${card.n} needs at least one answer`);
    }
    for (const answer of card.answers) {
      if (typeof answer !== "string" || answer.trim() === "") {
        throw new Error(`card ${card.n} has an empty answer`);
      }
    }
  }
  return true;
}

function listCategories(deck) {
  return [...new Set(deck.cards.map((card) => card.category))].sort();
}

function filterCards(deck, options = {}) {
  let cards = deck.cards.slice();
  if (options.category) {
    const wanted = options.category.trim().toLowerCase();
    cards = cards.filter((card) => card.category.toLowerCase() === wanted);
  }
  if (options.limit !== undefined) {
    if (!Number.isInteger(options.limit) || options.limit < 1) {
      throw new Error("count must be a positive whole number");
    }
    cards = cards.slice(0, options.limit);
  }
  return cards;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(cards, seed = 1) {
  const result = cards.slice();
  const random = mulberry32(seed);
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function formatStudySheet(cards, options = {}) {
  const showAnswers = options.showAnswers !== false;
  const showKey = options.showKey === true;
  const title = options.title || "Citizenship Civics Study Sheet";
  const lines = [
    title,
    "",
    "Source: USCIS, 128 Civics Questions and Answers (2025 version), M-1778.",
    "Updates: https://www.uscis.gov/citizenship/find-study-materials-and-resources/check-for-test-updates",
    "This sheet is educational and is not legal advice.",
    "",
    `Cards: ${cards.length}`,
    ""
  ];

  cards.forEach((card, index) => {
    lines.push(`${index + 1}. [${card.category}] ${card.question}`);
    if (showAnswers) {
      lines.push(`   Answer: ${card.answers[0]}`);
      if (card.answers.length > 1) {
        lines.push(`   Also accepted: ${card.answers.slice(1).join(" / ")}`);
      }
    }
    lines.push("");
  });

  if (showKey) {
    lines.push("Answer key");
    lines.push("");
    cards.forEach((card, index) => {
      lines.push(`${index + 1}. ${card.answers.join(" / ")}`);
    });
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--category" || arg === "-c") {
      options.category = argv[++index];
    } else if (arg === "--count" || arg === "-n") {
      options.limit = Number(argv[++index]);
    } else if (arg === "--random") {
      options.random = true;
    } else if (arg === "--seed") {
      options.seed = Number(argv[++index]);
      options.random = true;
    } else if (arg === "--hide-answers") {
      options.showAnswers = false;
    } else if (arg === "--key") {
      options.showKey = true;
    } else if (arg === "--list-categories") {
      options.listCategories = true;
    } else if (arg === "--output" || arg === "-o") {
      options.output = argv[++index];
    } else {
      throw new Error(`unknown option: ${arg}`);
    }
  }
  return options;
}

function printHelp() {
  process.stdout.write(
    [
      "Citizenship civics flashcard sheet",
      "",
      "Usage:",
      "  node tools/flashcards.js [options]",
      "",
      "Options:",
      "  --category, -c <name>  show one category (Principles, Government, Rights, History, Symbols)",
      "  --count, -n <number>   limit the number of cards",
      "  --random               shuffle the cards",
      "  --seed <number>        shuffle with a repeatable seed",
      "  --hide-answers         print questions only",
      "  --key                  add an answer key at the end",
      "  --list-categories      list the available categories",
      "  --output, -o <file>    write the sheet to a text file",
      "  --help, -h             show this help",
      "",
      "Examples:",
      "  node tools/flashcards.js --category Government --count 10",
      "  node tools/flashcards.js --random --seed 7 --hide-answers --key",
      ""
    ].join("\n")
  );
}

function main() {
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
      printHelp();
      return;
    }
    const deck = loadDeck();
    if (options.listCategories) {
      process.stdout.write(`${listCategories(deck).join("\n")}\n`);
      return;
    }
    let cards = filterCards(deck, options);
    if (cards.length === 0) {
      throw new Error(
        `no cards found for that category. Available categories: ${listCategories(deck).join(", ")}`
      );
    }
    if (options.random) {
      cards = shuffle(cards, options.seed === undefined ? 1 : options.seed);
    }
    const sheet = formatStudySheet(cards, {
      showAnswers: options.showAnswers,
      showKey: options.showKey,
      title: options.category
        ? `Citizenship Civics Study Sheet - ${options.category}`
        : "Citizenship Civics Study Sheet"
    });
    if (options.output) {
      const target = path.resolve(process.cwd(), options.output);
      fs.writeFileSync(target, sheet, "utf8");
      process.stdout.write(`Wrote ${target}\n`);
    } else {
      process.stdout.write(sheet);
    }
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  loadDeck,
  validateDeck,
  listCategories,
  filterCards,
  mulberry32,
  shuffle,
  formatStudySheet,
  parseArgs
};
