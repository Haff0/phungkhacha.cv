// Runs after `ng build` (npm "postbuild"): prepares the static output for GitHub Pages.
//  - 404.html from the prerendered /404 page (GitHub Pages serves it for unknown paths)
//  - sitemap.xml with en/vi alternates
import { copyFileSync, existsSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE = 'https://phungkhacha.cv';
const out = join(import.meta.dirname, '..', 'dist', 'phungkhacha-cv', 'browser');

if (!existsSync(join(out, 'index.html'))) {
  console.error(`postbuild: ${out}/index.html not found. Did the prerender run?`);
  process.exit(1);
}

copyFileSync(join(out, '404', 'index.html'), join(out, '404.html'));
// Client-only fallback shell is unused: every route is prerendered.
rmSync(join(out, 'index.csr.html'), { force: true });

// Every prerendered page is a folder with index.html.
function pages(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) found.push(...pages(full));
    else if (name === 'index.html') found.push('/' + relative(out, dir).split(sep).join('/'));
  }
  return found;
}

const paths = pages(out)
  .map((p) => (p === '/' ? '/' : `${p.replace(/\/$/, '')}/`))
  .filter((p) => p !== '/404/')
  .sort();

const altOf = (p) => (p.startsWith('/vi/') ? p.slice(3) : p === '/' ? '/vi/' : `/vi${p}`);
const langOf = (p) => (p.startsWith('/vi/') ? 'vi' : 'en');

const urls = paths
  .map((p) => {
    const alt = altOf(p);
    return [
      '  <url>',
      `    <loc>${SITE}${p}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="${langOf(p)}" href="${SITE}${p}"/>`,
      `    <xhtml:link rel="alternate" hreflang="${langOf(alt)}" href="${SITE}${alt}"/>`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
);

console.log(`postbuild: 404.html + sitemap.xml (${paths.length} pages) in ${relative(process.cwd(), out)}`);
