"use strict";

// This is the file to edit to customize your blog!
module.exports = {
  year: new Date().getFullYear(),

  // Shown in the header, <title>, and Atom feed.
  name: "RELCFP plain text",

  // Used to build absolute URLs (canonical links, the Atom feed,
  // OpenGraph tags). Include the scheme, no trailing slash.
  url: "https://alt.relcfp.com",

  // Shown in the feed's <author> and the footer copyright line.
  author: "RELCFP",

  // One-line description. Shown on the home page and used as the fallback
  // <meta name="description"> / OpenGraph description on pages that
  // don't have `summary` front matter.
  intro: "Calls for papers and publications in religious studies, philosophy and theology. A plain-text mirror of relcfp.com.",

  // Locale used to format word counts, e.g. "1,512 words".
  locale: "en-US",

  // Header/footer navigation. Add, remove, or reorder.
  // The `href` needs to match a page's permalink.
  nav: [
    { label: "archive", href: "/archive/" },
    { label: "about", href: "/about/" },
    { label: "colophon", href: "/colophon/" },
    { label: "input", href: "https://input.relcfp.com/" },
    { label: "submit", href: "https://relcfp.com/submission/" }
  ],

  // Footer copyright line: "(c) {year} {copyrightName}".
  copyrightName: "RELCFP",

  // Optional license note appended to the footer, e.g. "CC BY-SA 4.0".
  // Set to null to omit.
  license: null,

  // If this site mirrors posts published elsewhere first, set the other
  // site's base URL here (no trailing slash) and posts will have a
  // canonical link and an "original:" referral back to it.
  // A link to it also appears in the footer.
  // Leave null if this is your main site.
  originUrl: "https://relcfp.com",
  originLabel: "relcfp.com",

  // Link to your site's source code, shown in the footer.
  // Set to null to omit.
  sourceUrl: "https://github.com/adamdjbrett/alt.relcfp.com",
  sourceLabel: "source",

  // How many posts to show on the home page, and how many to include in
  // the Atom feed (the feed embeds full post bodies, large sites
  // should cap this to keep feed.xml a reasonable size).
  postsOnHomePage: 15,
  postsInFeed: 50,

  // Normalise curly quotes/em-dashes/ellipses in post bodies to ASCII
  asciiPunctuation: true,

  // Character used for the horizontal <hr> rules
  // and the header/footer dividers
  // Eg. "========================="
  ruleChar: "=",

  // Path to an OpenGraph/Twitter card image, relative to the site
  // root (e.g. "/assets/opengraph.png"). Place the file in src/assets/
  // and it'll be picked up automatically. Set to null to omit the
  // og:image / twitter:image tags entirely. Recommended size 1200x630.
  ogImage: null
};
