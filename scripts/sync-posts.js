"use strict";

// Copies RELCFP's posts into src/_posts/ as plain Markdown that this
// theme can build. The posts stay in the relcfp repo; the copies are
// gitignored. Each copy keeps the URL it has on relcfp.com.
//
//   node scripts/sync-posts.js            reads ../relcfp/src/_posts or the legacy ../relcfp/_posts
//   RELCFP_DIR=path node scripts/sync-posts.js

const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { originUrl } = require("../src/_data/site.js");

const root = process.env.RELCFP_DIR || path.join(__dirname, "..", "..", "relcfp");
const source = fs.existsSync(path.join(root, "src", "_posts"))
  ? path.join(root, "src", "_posts")
  : path.join(root, "_posts");
const target = path.join(__dirname, "..", "src", "_posts");

const list = (value) => (Array.isArray(value) ? value : value ? String(value).split(/\s+/) : []).map(String);

// Jekyll's "pretty" permalink: /:categories/:year/:month/:day/:title/
// The date in front matter wins over the one in the file name.
function permalink(file, rawFrontMatter, data) {
  const [, fileDate, name] = file.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
  const [, date = fileDate] = rawFrontMatter.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m) || [];
  const categories = list(data.categories || data.category).map((c) =>
    c.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")
  );
  const title = name.replace(/[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@]+/gu, "-").replace(/^-|-$/g, "");
  return { date, url: `/${[...categories, ...date.split("-"), title].join("/")}/` };
}

// The theme renders Markdown only: no Liquid, no raw HTML.
function toMarkdown(body) {
  return body
    .replace(/\{\{\s*'([^']+)'\s*\|\s*(?:relative|absolute)_url\s*\}\}/g, "$1")
    .replace(/<a\s[^>]*>\s*(<img\s[^>]*>)\s*<\/a>/g, "$1")
    .replace(/<img\s[^>]*?src="([^"]+)"[^>]*>/g, "![]($1)")
    .replace(/<a\s[^>]*?href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)")
    .replace(/<hr\s*\/?>/g, "\n---\n")
    .replace(/^[ \t]*<\/?(?:figure|figcaption|p)\b[^>]*>[ \t]*/gm, "")
    .replace(/<\/?(?:sup|figure|figcaption|p)\b[^>]*>/g, "")
    .replace(/(\]\(|^\[[^\]]+\]:\s*)\/(?!\/)/gm, `$1${originUrl}/`);
}

// For posts with no description: the opening of the body as plain text.
function firstWords(markdown) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#+\s.*$/gm, "")
    .replace(/<([^<>\s]+)>/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 400);
}

if (!fs.existsSync(source)) {
  console.error(`No RELCFP posts at ${source}. Set RELCFP_DIR to a checkout of adamdjbrett/relcfp.`);
  process.exit(1);
}

for (const old of fs.readdirSync(target)) {
  if (old.endsWith(".md")) fs.unlinkSync(path.join(target, old));
}

const seen = new Map();
for (const file of fs.readdirSync(source).filter((f) => /^\d{4}-\d{2}-\d{2}-.+\.md$/.test(f)).sort()) {
  const raw = fs.readFileSync(path.join(source, file), "utf8");
  const { data, content, matter: rawFrontMatter } = matter(raw);
  // Scheduled posts stay hidden until their date, as on relcfp.com.
  if (new Date(data.date || file.slice(0, 10)) > new Date()) continue;
  const { date, url } = permalink(file, rawFrontMatter, data);
  if (seen.has(url)) throw new Error(`${file} and ${seen.get(url)} both map to ${url}`);
  seen.set(url, file);

  const body = toMarkdown(content);
  const frontMatter = {
    title: String(data.title),
    date,
    tags: list(data.tags),
    summary: String(data.description || data.excerpt || firstWords(body)),
    permalink: url,
    canonical: originUrl + url
  };
  fs.writeFileSync(path.join(target, file.replace(/\s+/g, "-")), matter.stringify(body, frontMatter));
}

console.log(`Synced ${seen.size} posts from ${source}`);
