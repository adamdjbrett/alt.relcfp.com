[![Deploy to GitHub Pages](https://github.com/adamdjbrett/alt.relcfp.com/actions/workflows/pages.yml/badge.svg)](https://github.com/adamdjbrett/alt.relcfp.com/actions/workflows/pages.yml)
# alt.relcfp.com

A plain-text mirror of [relcfp.com](https://relcfp.com): the same calls
for papers at the same addresses, with no JavaScript, no images and no
colour.

Built with [Eleventy](https://www.11ty.dev/) and the
[plaintext 11ty starter](https://gitlab.com/brennankbrown/plaintext-11ty-starter)
theme by brennankbrown.

## How it works

The posts live in the [relcfp](https://github.com/adamdjbrett/relcfp)
repository, not here. `scripts/sync-posts.js` copies `src/_posts/*.md` (or the legacy `_posts/*.md`) from a
relcfp checkout into `src/_posts/` (gitignored) and, for each post:

- gives it the URL it has on relcfp.com (Jekyll's `pretty` permalink:
  `/:categories/:year/:month/:day/:title/`), and fails if two posts would
  share one
- sets a canonical link and an "original:" line pointing at relcfp.com
- turns the little Liquid and raw HTML the posts use into Markdown
- points `/assets/...` links at relcfp.com, where the flyers and PDFs are

## Development

```
npm ci
npm run build   # writes `_site/`
npm test
npm run dev     # http://localhost:8080, live reload
```

Use Node.js 24. The build and development server sync the posts first. Use `npm start` as an alias for `npm run dev`. The sync reads `../relcfp` by
default. Set `RELCFP_DIR` to use a checkout somewhere else.

## Deploy

`.github/workflows/pages.yml` builds the site and publishes it to GitHub
Pages on every push to `main`, twice a day (so new RELCFP posts appear),
and on demand. In the repository's Pages settings the source is "GitHub
Actions" and the custom domain is `alt.relcfp.com`.

## Repository layout

Site name, URL, intro, navigation and footer are in `src/_data/site.js`.
The Eleventy entry point is `eleventy.config.mjs`. Nunjucks layouts live in
`src/_layouts/` and shared partials live in `src/_includes/`. Public pages
are in `src/pages/` and the Atom template is in `src/pages/feed/`. Icons
live in `src/assets/`. The sync script, filters and Markdown rules are in
`scripts/`. Output tests are in `tests/`.

## License

[AGPL-3.0-or-later](LICENSE), the theme's license. The calls for papers
themselves come from the relcfp repository.

The 📕 favicon uses [Twemoji's closed book](https://github.com/twitter/twemoji/blob/v14.0.2/assets/svg/1f4d5.svg)
by Twitter and other contributors, licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The PNG and ICO
versions are resized copies, with padding on the Apple and maskable icons.
The Safari pinned tab uses a simplified monochrome version.
