---
layout: base.njk
title: Colophon
summary: How this plain-text mirror of RELCFP is built.
permalink: /colophon/
---
# COLOPHON

This site is built with [Eleventy](https://www.11ty.dev/) (v3) and Nunjucks templates. Post bodies are rendered with [markdown-it](https://github.com/markdown-it/markdown-it), with custom rules: heading levels have `#` markers, images are turned into `[image: alt text]` links, and typographic punctuation marks (curly quotes, em dashes, ellipses, etc.) are normalised to ASCII.

The site is ASCII. That said, the content of posts keep non-ASCII letters (accents, other scripts, emoji) intact.

There is no JavaScript or images anywhere on this site. There are no external requests. No fonts, no analytics, no third-party anything.

The typeface is `monospace`. It is the fixed-width font your browser, terminal, or screen reader provides.

There is one stylesheet, inlined in the `<head>` of every page, located in `src/_includes/base.njk` if you want to customize it. It under 1.5 KB. Here it is:

```css
:root { color-scheme: light dark }
html  { font: 1rem/1.5 monospace }
body  { max-width: 80ch; margin: 0 auto;
        padding: 1rem 1ch; overflow-wrap: break-word }
h1, h2, h3, h4, h5, h6 { font-size: inherit; margin: 1.5em 0 .5em }
header, footer         { text-align: center }
code, pre, kbd, samp { font: inherit }
pre, code { background: rgba(127,127,127,.15) }
pre       { overflow-x: auto; padding: .75em 1ch }
code      { padding: .1em .3ch }
pre code  { background: none; padding: 0 }
ul        { padding-left: 3ch; list-style: disc; list-style: "- " }
blockquote { margin: 1em 0 1em 2ch }
blockquote > p::before { content: "> " }
table   { border-collapse: collapse }
th, td  { border: 1px solid; padding: 0 1ch; text-align: left }
.scroll { overflow-x: auto }
nav ul  { display: inline; margin: 0; padding: 0; list-style: none }
nav li  { display: inline }
.rule   { overflow: hidden; white-space: nowrap; margin: 1rem 0 }
.skip:not(:focus) { position: absolute; left: -9999px }
```

The posts are not kept here. Each build copies them from the [relcfp repository](https://github.com/adamdjbrett/relcfp) and gives every post the address it has on [relcfp.com](https://relcfp.com), so swapping `alt.relcfp.com` for `relcfp.com` in a URL (or the reverse) lands on the same call. The site is rebuilt daily and served by GitHub Pages.

The theme is the [plaintext 11ty starter](https://gitlab.com/brennankbrown/plaintext-11ty-starter) by brennankbrown. It is free software, licensed under the [GNU Affero General Public License, version 3 or later](https://www.gnu.org/licenses/agpl-3.0.en.html) (AGPL-3.0-or-later). The [source of this site](https://github.com/adamdjbrett/alt.relcfp.com), with its changes to the theme, is public under the same license.

The theme was inspired by [Starbreaker](https://starbreaker.org/index.txt), who publishes literal `.txt` mirrors of his webpages.
