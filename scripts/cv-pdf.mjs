// Runs after postbuild.mjs: prints the prerendered CV pages to PDF, so the PDFs always match the page.
// The output path of each PDF is the href of the page's own download link.
// Uses an installed Chrome or Edge (set CHROME_PATH to pick another Chromium browser).
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { chromium } from 'playwright-core';

const SITE = 'https://phungkhacha.cv';
const MAX_PAGES = 2;
const root = join(import.meta.dirname, '..');
const out = join(root, 'dist', 'phungkhacha-cv', 'browser');
// Bundled font: without it the page count would depend on the fonts of the build machine.
const fonts = join(root, 'node_modules', '@fontsource', 'inter');
const FONT_PATH = '/__fonts/';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

async function launch() {
  if (process.env.CHROME_PATH) return chromium.launch({ executablePath: process.env.CHROME_PATH });
  const errors = [];
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch({ channel });
    } catch (e) {
      errors.push(`${channel ?? 'playwright chromium'}: ${e.message.split('\n')[0]}`);
    }
  }
  throw new Error(
    `cv-pdf: no browser found. Install Chrome or set CHROME_PATH.\n${errors.join('\n')}`,
  );
}

function warn(message) {
  console.warn(
    process.env.GITHUB_ACTIONS ? `::warning::cv-pdf: ${message}` : `cv-pdf: WARNING ${message}`,
  );
}

const browser = await launch();
try {
  const context = await browser.newContext({ colorScheme: 'light', offline: true });
  // Serve the build under the real domain (offline, never the live site), so links inside the PDF point to the live site.
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== SITE) return route.abort();
    const path = decodeURIComponent(url.pathname);
    let file = path.startsWith(FONT_PATH)
      ? join(fonts, path.slice(FONT_PATH.length))
      : join(out, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return route.fulfill({ status: 404 });
    return route.fulfill({
      contentType: types[extname(file)] ?? 'application/octet-stream',
      body: readFileSync(file),
    });
  });

  for (const path of ['/', '/vi/']) {
    const page = await context.newPage();
    await page.goto(SITE + path, { waitUntil: 'load' });
    const href = await page.locator('a[download]').getAttribute('href');

    for (const weight of [400, 600, 700]) {
      await page.addStyleTag({ url: `${FONT_PATH}${weight}.css` });
      await page.addStyleTag({ url: `${FONT_PATH}${weight}-italic.css` });
    }
    await page.addStyleTag({ content: `:root { --font-sans: 'Inter', sans-serif; }` });
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);
    if (!(await page.evaluate(() => [...document.fonts].some((f) => f.status === 'loaded')))) {
      throw new Error(`cv-pdf: the Inter font did not load on ${path}`);
    }

    const file = join(out, href);
    const pdf = await page.pdf({
      path: file,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    const count = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    const name = relative(out, file).split(sep).join('/');
    console.log(`cv-pdf: ${name} (${count} pages)`);
    if (count > MAX_PAGES) warn(`${name} has ${count} pages, the target is ${MAX_PAGES}.`);
    if ((await page.locator('.cv-sheet').innerText()).includes('TODO'))
      warn(`${name} shows a TODO placeholder.`);
    await page.close();
  }
} finally {
  await browser.close();
}
