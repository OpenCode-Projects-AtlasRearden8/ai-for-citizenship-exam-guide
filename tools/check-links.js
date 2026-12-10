#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_ROOT = path.join(__dirname, "..");
const IGNORED_DIRS = new Set(["node_modules", ".git", ".tmp"]);

function walk(directory, files = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        walk(path.join(directory, entry.name), files);
      }
    } else if (entry.isFile()) {
      files.push(path.join(directory, entry.name));
    }
  }
  return files;
}

function stripMarkdownCode(text) {
  return text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
}

function extractLinks(file, text) {
  const links = [];
  const extension = path.extname(file).toLowerCase();
  if (extension === ".md") {
    const clean = stripMarkdownCode(text);
    const pattern = /\[[^\]]*\]\(([^)]+)\)/g;
    let match;
    while ((match = pattern.exec(clean)) !== null) {
      links.push(match[1].trim());
    }
  } else if (extension === ".html") {
    const pattern = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      links.push(match[1].trim());
    }
  }
  return links;
}

function slugify(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_~]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function markdownAnchors(text) {
  const anchors = new Set();
  const lines = stripMarkdownCode(text).split(/\r?\n/);
  for (const line of lines) {
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*$/);
    if (heading) {
      anchors.add(slugify(heading[1]));
    }
    const htmlAnchor = line.match(/\bid\s*=\s*["']([^"']+)["']/);
    if (htmlAnchor) {
      anchors.add(htmlAnchor[1]);
    }
  }
  return anchors;
}

function htmlAnchors(text) {
  const anchors = new Set();
  const pattern = /\b(?:id|name)\s*=\s*["']([^"']+)["']/gi;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    anchors.add(match[1]);
  }
  return anchors;
}

function getAnchors(file) {
  const text = fs.readFileSync(file, "utf8");
  return path.extname(file).toLowerCase() === ".md"
    ? markdownAnchors(text)
    : htmlAnchors(text);
}

function isExternal(link) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(link);
}

function localTarget(file, link) {
  const withoutQuery = link.split("?")[0];
  const hashIndex = withoutQuery.indexOf("#");
  const rawPath = hashIndex === -1 ? withoutQuery : withoutQuery.slice(0, hashIndex);
  const rawAnchor = hashIndex === -1 ? "" : withoutQuery.slice(hashIndex + 1);
  let cleanPath = rawPath;
  try {
    cleanPath = decodeURIComponent(rawPath);
  } catch (error) {
    return { error: "link has an invalid percent escape" };
  }
  const anchor = rawAnchor ? decodeURIComponent(rawAnchor) : "";
  return { cleanPath, anchor };
}

function checkRepository(root = DEFAULT_ROOT) {
  const files = walk(root);
  const targetFiles = files.filter((file) => [".md", ".html"].includes(path.extname(file).toLowerCase()));
  const broken = [];
  let checkedLinks = 0;

  for (const file of targetFiles) {
    const text = fs.readFileSync(file, "utf8");
    const links = extractLinks(file, text);
    for (const link of links) {
      if (link === "") {
        continue;
      }
      if (isExternal(link)) {
        continue;
      }
      checkedLinks += 1;
      const parsed = localTarget(file, link);
      if (parsed.error) {
        broken.push({ file, link, reason: parsed.error });
        continue;
      }
      const target = parsed.cleanPath === ""
        ? file
        : path.resolve(parsed.cleanPath.startsWith("/") ? root : path.dirname(file), parsed.cleanPath.replace(/^\//, ""));
      if (!fs.existsSync(target)) {
        broken.push({ file, link, reason: "target file does not exist" });
        continue;
      }
      if (parsed.anchor) {
        const anchorTarget = fs.statSync(target).isDirectory() ? path.join(target, "index.html") : target;
        if (!fs.existsSync(anchorTarget)) {
          broken.push({ file, link, reason: "anchor target file does not exist" });
          continue;
        }
        const anchors = getAnchors(anchorTarget);
        if (!anchors.has(parsed.anchor)) {
          broken.push({ file, link, reason: `anchor #${parsed.anchor} was not found` });
        }
      }
    }
  }

  return { checkedFiles: targetFiles.length, checkedLinks, broken };
}

function main() {
  try {
    const result = checkRepository();
    if (result.broken.length > 0) {
      process.stderr.write(`Broken local links: ${result.broken.length}\n`);
      for (const item of result.broken) {
        process.stderr.write(`- ${path.relative(DEFAULT_ROOT, item.file)} -> ${item.link} (${item.reason})\n`);
      }
      process.exitCode = 1;
      return;
    }
    process.stdout.write(
      `Checked ${result.checkedLinks} local links in ${result.checkedFiles} Markdown and HTML files. No broken links.\n`
    );
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n`);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  walk,
  stripMarkdownCode,
  extractLinks,
  slugify,
  markdownAnchors,
  htmlAnchors,
  checkRepository
};
