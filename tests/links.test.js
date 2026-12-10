"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const {
  checkRepository,
  extractLinks,
  slugify,
  markdownAnchors
} = require("../tools/check-links.js");

test("the repository has no broken local links", () => {
  const result = checkRepository();
  assert.equal(
    result.broken.length,
    0,
    `Broken links:\n${JSON.stringify(result.broken, null, 2)}`
  );
  assert.ok(result.checkedFiles >= 10);
  assert.ok(result.checkedLinks >= 30);
});

test("markdown code blocks are ignored when extracting links", () => {
  const text = [
    "A real [manual](docs/manual.md).",
    "`[inline](not-a-link.md)`",
    "```",
    "[fenced](also-not-a-link.md)",
    "```"
  ].join("\n");
  assert.deepEqual(extractLinks("example.md", text), ["docs/manual.md"]);
});

test("HTML link extraction finds href and src attributes", () => {
  const html = '<a href="page.html">Page</a><img src="image.png"><a href="https://example.com">External</a>';
  assert.deepEqual(extractLinks("example.html", html), [
    "page.html",
    "image.png",
    "https://example.com"
  ]);
});

test("slugify turns headings into stable anchors", () => {
  assert.equal(slugify("Usage"), "usage");
  assert.equal(slugify("1. Start here"), "1-start-here");
  assert.equal(slugify("The N-400 paperwork"), "the-n-400-paperwork");
});

test("markdown anchors include headings and explicit IDs", () => {
  const text = "## Usage\n\n<a id=\"custom\"></a>\n\n### More detail";
  const anchors = markdownAnchors(text);
  assert.ok(anchors.has("usage"));
  assert.ok(anchors.has("custom"));
  assert.ok(anchors.has("more-detail"));
});

test("the checker reports missing files and missing anchors", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "citizenship-links-"));
  try {
    fs.writeFileSync(
      path.join(directory, "index.html"),
      [
        '<h2 id="usage">Usage</h2>',
        '<a href="missing.html">Missing</a>',
        '<a href="#usage">Good anchor</a>',
        '<a href="#nope">Bad anchor</a>',
        '<a href="https://example.com">External</a>'
      ].join("\n")
    );
    const result = checkRepository(directory);
    assert.equal(result.broken.length, 2);
    assert.ok(result.broken.some((item) => item.reason.includes("does not exist")));
    assert.ok(result.broken.some((item) => item.reason.includes("#nope")));
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
