import fs from 'node:fs';
import matter from 'gray-matter';
import pluginRss from '@11ty/eleventy-plugin-rss';
import site from './src/_data/site.js';
import markdown from './scripts/markdown-it.js';
import registerFilters from './scripts/filters.js';

const { createMarkdownIt, RULE_WIDTH } = markdown;

export default function (config) {
  config.addPlugin(pluginRss);

  // src/_posts/*.md is gitignored (copied in by scripts/sync-posts.js) but must be built.
  config.setUseGitIgnore(false);

  config.addPassthroughCopy('src/assets');
  // Browsers also look for these icons at the site root.
  config.addPassthroughCopy({
    'src/assets/favicon.ico': 'favicon.ico',
    'src/assets/apple-touch-icon.png': 'apple-touch-icon.png',
  });
  if (site.ogImage) {
    config.addPassthroughCopy(`src${site.ogImage}`);
  }

  registerFilters(config);

  // markdown-it: main instance (with hidden heading hashes) used for page
  // bodies. A second instance without heading hashes is exposed for the
  // feed, so aria-hidden spans never leak into feed readers.
  const mdOpts = { headingHashes: true };
  const md = createMarkdownIt(mdOpts);
  const mdFeed = createMarkdownIt({ headingHashes: false });
  if (!site.asciiPunctuation) {
    // Swap the ASCII-punctuation core rule back out if it's disabled.
    md.core.ruler.disable('ascii_punct');
    mdFeed.core.ruler.disable('ascii_punct');
  }
  config.setLibrary('md', md);

  // The Atom feed's post bodies come from a markdown-it instance without
  // the heading-hash rule, so re-render each post's raw source with
  // mdFeed rather than reusing templateContent.
  config.addFilter('feedBody', (post) => {
    const raw = fs.readFileSync(post.inputPath, 'utf8');
    const { content } = matter(raw);
    return mdFeed.render(content);
  });

  config.addShortcode('rule', (char) => (char || site.ruleChar || '=').repeat(RULE_WIDTH));

  // Shared with the markdown-it heading_open rule (scripts/markdown-it.js)
  // so every heading on the site -- markdown body or template -- gets the
  // same hidden "# " marker, aria-hidden since the <hN> tag already
  // announces the level.
  config.addShortcode('hashes', (level) => `<span aria-hidden="true">${'#'.repeat(level)} </span>`);

  config.addCollection('posts', (collectionApi) =>
    collectionApi
      .getFilteredByGlob('src/_posts/*.md')
      .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime()),
  );

  return {
    dir: {
      input: 'src',
      output: '_site',
      layouts: '_layouts',
      includes: '_includes',
      data: '_data',
    },
    templateFormats: ['md', 'njk'],
    markdownTemplateEngine: false,
    htmlTemplateEngine: 'njk',
    dataTemplateEngine: 'njk',
  };
}
