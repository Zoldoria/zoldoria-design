// Captures the showcase in both themes for visual review. Output: .shots/ (gitignored).
//   node scripts/screenshot.mjs [desktop|tablet|mobile|all]
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './serve.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, '.shots');
await mkdir(out, { recursive: true });
const server = await startServer(join(root, 'showcase'), 0);
const port = server.address().port;
const pages = ['index', 'foundations', 'components-actions', 'components-forms', 'components-overlays', 'components-navigation', 'components-media', 'patterns', 'shell', 'image-tools'];
const viewports = { desktop: [1440, 900], tablet: [820, 1100], mobile: [390, 844] };
const which = process.argv[2] ?? 'all';
const selected = which === 'all' ? Object.entries(viewports) : [[which, viewports[which]]];
const browser = await chromium.launch();
for (const [name, [width, height]] of selected) {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme });
    const page = await context.newPage();
    await page.addInitScript((t) => localStorage.setItem('zld-theme', t), theme);
    for (const id of pages) {
      await page.goto(`http://127.0.0.1:${port}/${id}.html`, { waitUntil: 'networkidle' });
      if (id === 'image-tools') {
        await page.click('[data-it-samples]');
        await page.waitForSelector('.z-file');
        await page.click('[data-it-apply]');
        await page.waitForFunction(() => document.querySelectorAll('.z-badge--success').length >= 3, null, { timeout: 15000 });
        await page.waitForTimeout(200);
      }
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: join(out, `${id}-${theme}-${name}.png`), fullPage: true });
    }
    console.log(`${name} ${theme}: ${pages.length} pages`);
    await context.close();
  }
}
await browser.close();
server.close();
console.log(`saved to ${out}`);
