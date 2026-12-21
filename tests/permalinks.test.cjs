const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const matter = require('gray-matter');
const { originUrl } = require('../src/_data/site.js');

test('the mirror publishes every synced post at its original path', () => {
  const outputs = new Set(readdirSync('_site', { recursive: true }));
  const sources = readdirSync('src/_posts').filter(name => name.endsWith('.md'));
  assert.ok(sources.length, 'Run npm run build before testing');
  const paths = new Set();
  for (const source of sources) {
    const { permalink, canonical } = matter.read('src/_posts/' + source).data;
    const file = permalink.slice(1) + 'index.html';
    assert.ok(outputs.has(file), source);
    assert.equal(canonical, originUrl + permalink);
    const html = readFileSync('_site/' + file, 'utf8');
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'), file);
    paths.add(permalink);
  }
  assert.equal(paths.size, sources.length);
  for (const file of ['index.html', '404.html', 'about/index.html', 'archive/index.html',
    'colophon/index.html', 'feed.xml']) assert.ok(outputs.has(file), file);
});

test('every HTML head identifies the active generator exactly once', () => {
  const { version } = JSON.parse(readFileSync('node_modules/@11ty/eleventy/package.json', 'utf8'));
  for (const file of readdirSync('_site', { recursive: true }).filter(name => name.endsWith('.html'))) {
    const html = readFileSync('_site/' + file, 'utf8');
    const head = html.match(/<head>([\s\S]*?)<\/head>/i);
    assert.ok(head, file);
    const tag = '<meta name="generator" content="Eleventy v' + version + '">';
    assert.ok(head[1].includes(tag), file);
    assert.equal(html.match(/<meta name="generator"/gi)?.length, 1, file);
  }
});
