// Turns the built single-page app into one real HTML file per page, so search
// engines get a 200 response with the text and metadata already in it.
// Runs as the last step of `npm run build`.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'docs');
const server = await import(pathToFileURL(path.join(root, 'node_modules/.prerender/entry-server.js')));
const { PAGES, NOT_FOUND, SITE_URL, SITE_NAME, canonicalUrl, structuredData, render } = server;

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headTags(route, page) {
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
  ];
  if (page.noindex) {
    tags.push('<meta name="robots" content="noindex" />');
    return tags;
  }
  const url = canonicalUrl(route);
  const image = SITE_URL + page.image;
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    // "<" is escaped so nothing in the data can close the script tag early.
    `<script type="application/ld+json">${JSON.stringify(structuredData(route)).replace(/</g, '\\u003c')}</script>`
  );
  return tags;
}

const template = await readFile(path.join(outDir, 'index.html'), 'utf8');

function buildPage(route, page) {
  const html = template
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    // Function replacers: the inserted text is used as-is, "$" included.
    .replace('</head>', () => `  ${headTags(route, page).join('\n  ')}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);
  if (!html.includes('<div id="root"><')) throw new Error(`Nothing rendered for ${route}`);
  return html;
}

// GitHub Pages serves bowl-big.html at /bowl-big, so each page keeps a clean URL.
const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);

for (const [route, page] of Object.entries(PAGES)) {
  await writeFile(path.join(outDir, fileFor(route)), buildPage(route, page));
  console.log(`prerendered ${route}`);
}

// Any other address gets this page, with a real 404 status.
await writeFile(path.join(outDir, '404.html'), buildPage('/404', NOT_FOUND));

const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.keys(PAGES).map(
    (route) => `  <url><loc>${canonicalUrl(route)}</loc><lastmod>${today}</lastmod></url>`
  ),
  '</urlset>',
  '',
].join('\n');
await writeFile(path.join(outDir, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${Object.keys(PAGES).length} pages`);
