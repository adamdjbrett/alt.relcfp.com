"use strict";

const fs = require("fs");
const matter = require("gray-matter");
const pluginRss = require("@11ty/eleventy-plugin-rss");
const siteConfig = require("./theme.config.js");
const { createMarkdownIt, RULE_WIDTH } = require("./config/markdown-it");
const registerFilters = require("./config/filters");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(pluginRss);

  // src/posts/*.md is gitignored (copied in by scripts/sync-posts.js) but must be built.
  eleventyConfig.setUseGitIgnore(false);

  eleventyConfig.addPassthroughCopy("src/assets");
  // Browsers auto-request /favicon.ico regardless of <link> tags.
  eleventyConfig.addPassthroughCopy({ "src/assets/favicon.ico": "favicon.ico" });
  if (siteConfig.ogImage) {
    eleventyConfig.addPassthroughCopy(`src${siteConfig.ogImage}`);
  }

  registerFilters(eleventyConfig);

  // markdown-it: main instance (with hidden heading hashes) used for page
  // bodies. A second instance without heading hashes is exposed for the
  // feed, so aria-hidden spans never leak into feed readers.
  const mdOpts = { headingHashes: true };
  const md = createMarkdownIt(mdOpts);
  const mdFeed = createMarkdownIt({ headingHashes: false });
  if (!siteConfig.asciiPunctuation) {
    // Swap the ASCII-punctuation core rule back out if it's disabled.
    md.core.ruler.disable("ascii_punct");
    mdFeed.core.ruler.disable("ascii_punct");
  }
  eleventyConfig.setLibrary("md", md);

  // The Atom feed's post bodies come from a markdown-it instance without
  // the heading-hash rule, so re-render each post's raw source with
  // mdFeed rather than reusing templateContent.
  eleventyConfig.addFilter("feedBody", (post) => {
    const raw = fs.readFileSync(post.inputPath, "utf8");
    const { content } = matter(raw);
    return mdFeed.render(content);
  });

  eleventyConfig.addShortcode("rule", (char) => (char || siteConfig.ruleChar || "=").repeat(RULE_WIDTH));

  // Shared with the markdown-it heading_open rule (config/markdown-it.js)
  // so every heading on the site -- markdown body or template -- gets the
  // same hidden "# " marker, aria-hidden since the <hN> tag already
  // announces the level.
  eleventyConfig.addShortcode("hashes", (level) => `<span aria-hidden="true">${"#".repeat(level)} </span>`);

  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
