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
repository, not here. `scripts/sync-posts.js` copies `_posts/*.md` from a
relcfp checkout into `src/posts/` (gitignored) and, for each post:

- gives it the URL it has on relcfp.com (Jekyll's `pretty` permalink:
  `/:categories/:year/:month/:day/:title/`), and fails if two posts would
  share one
- sets a canonical link and an "original:" line pointing at relcfp.com
- turns the little Liquid and raw HTML the posts use into Markdown
- points `/assets/...` links at relcfp.com, where the flyers and PDFs are

## Run it

```
npm install
npm run dev     # http://localhost:8080, live reload
npm run build   # writes _site/
```

Both commands sync the posts first. The sync reads `../relcfp` by
default; set `RELCFP_DIR` to use a checkout somewhere else.

## Deploy

`.github/workflows/pages.yml` builds the site and publishes it to GitHub
Pages on every push to `main`, once a day (so new RELCFP posts appear),
and on demand. In the repository's Pages settings the source is "GitHub
Actions" and the custom domain is `alt.relcfp.com`.

## Settings

Site name, URL, intro, navigation and footer are in `theme.config.js`.
Templates are in `src/_includes/`, pages in `src/pages/`, filters and
Markdown rules in `config/`.

## License

[AGPL-3.0-or-later](LICENSE), the theme's license. The calls for papers
themselves come from the relcfp repository.
