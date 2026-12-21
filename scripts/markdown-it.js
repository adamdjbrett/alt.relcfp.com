"use strict";

const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const { asciiPunct } = require("./ascii-punct");

const RULE_WIDTH = 120;

/**
 * Build a markdown-it instance for this theme.
 *
 * @param {Object} [opts]
 * @param {boolean} [opts.headingHashes=true] Add the "# " markers in
 *   front of headings. Disable for the Atom feed so aria-hidden spans
 *   never leak into feed readers.
 */
function createMarkdownIt({ headingHashes = true } = {}) {
  const md = markdownIt({
    html: false,
    linkify: false,
    typographer: false,
    breaks: false
  });

  md.use(markdownItAnchor, {
    permalink: false
  });

  // Heading hashes: prefix the literal hashes, hidden from assistive tech
  // as the <hN> element already announces the level.
  if (headingHashes) {
    const defaultHeadingOpen =
      md.renderer.rules.heading_open ||
      function (tokens, idx, options, env, self) {
        return self.renderToken(tokens, idx, options);
      };
    md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
      const level = Number(tokens[idx].tag.slice(1));
      return (
        defaultHeadingOpen(tokens, idx, options, env, self) +
        `<span aria-hidden="true">${"#".repeat(level)} </span>`
      );
    };
  }

  // Images: replace <img> with <a href="src">[image: alt text]</a>
  md.renderer.rules.image = (tokens, idx) => {
    const token = tokens[idx];
    const src = token.attrGet("src") || "";
    const alt = asciiPunct(token.content || "");
    const label = alt ? `[image: ${alt}]` : "[image]";
    return `<a href="${md.utils.escapeHtml(src)}">${md.utils.escapeHtml(label)}</a>`;
  };

  // Horizontal rule: render as a clipped 120-character rule.
  md.renderer.rules.hr = () =>
    `<div class="rule" aria-hidden="true">${"-".repeat(RULE_WIDTH)}</div>\n`;

  // Tables are wrapped in a scrollable container.
  const defaultTableOpen =
    md.renderer.rules.table_open ||
    function (tokens, idx, options, env, self) {
      return self.renderToken(tokens, idx, options);
    };
  const defaultTableClose =
    md.renderer.rules.table_close ||
    function (tokens, idx, options, env, self) {
      return self.renderToken(tokens, idx, options);
    };
  md.renderer.rules.table_open = (tokens, idx, options, env, self) =>
    `<div class="scroll">` + defaultTableOpen(tokens, idx, options, env, self);
  md.renderer.rules.table_close = (tokens, idx, options, env, self) =>
    defaultTableClose(tokens, idx, options, env, self) + `</div>`;

  // Rewrite text only. Code spans, fenced blocks
  // and URLs aren't modified.
  md.core.ruler.push("ascii_punct", (state) => {
    for (const blockToken of state.tokens) {
      if (blockToken.type !== "inline" || !blockToken.children) continue;
      for (const token of blockToken.children) {
        if (token.type === "text") {
          token.content = asciiPunct(token.content);
        }
      }
    }
  });

  return md;
}

module.exports = { createMarkdownIt, asciiPunct, RULE_WIDTH };
