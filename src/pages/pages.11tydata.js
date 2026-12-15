// Directory data for src/pages/
//
// Any page in this folder will have a permalink derived from its
// filename (pages/about.md -> /about/, pages/index.njk -> /)
// Meaning pages don't need permalink front matter.
// An explicit `permalink` in front matter will override this:
// eg. feed.njk -> /feed.xml, 404.md -> /404.html
module.exports = {
  eleventyComputed: {
    permalink: (data) => {
      if (data.permalink !== undefined) return data.permalink;
      const stem = data.page.filePathStem.replace(/^\/pages/, "");
      return stem === "/index" ? "/" : `${stem}/`;
    }
  }
};
