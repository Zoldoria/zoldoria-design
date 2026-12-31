// Accessibility audit: axe-core (WCAG 2.2 A/AA) on every showcase page, in both themes, at three viewports.
// Also exercises keyboard-reachable overlays. Writes docs/validation/a11y-report.json and exits non-zero on violations.
//
//   node scripts/test-a11y.mjs
import { chromium } from 'playwright';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from './serve.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const axeSource = await readFile(join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
const server = await startServer(join(root, 'showcase'), 0);
const port = server.address().port;
const pages = ['index', 'foundations', 'components-actions', 'components-forms', 'components-overlays', 'components-navigation', 'components-media', 'patterns', 'shell', 'image-tools'];
const viewports = [[1440, 900, 'desktop'], [820, 1100, 'tablet'], [390, 844, 'mobile']];
const browser = await chromium.launch();
const report = { generatedAt: new Date().toISOString(), standard: 'WCAG 2.2 AA (axe-core wcag2a, wcag2aa, wcag22aa)', results: [], violations: [] };

for (const theme of ['light', 'dark']) {
  for (const [width, height, name] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme });
    const page = await context.newPage();
    for (const name_ of pages) {
      await page.addInitScript((t) => localStorage.setItem('zld-theme', t), theme);
      await page.goto(`http://127.0.0.1:${port}/${name_}.html`, { waitUntil: 'networkidle' });
      if (name_ === 'image-tools') {
        await page.click('[data-it-samples]');
        await page.waitForSelector('.z-file');
        await page.click('[data-it-apply]');
        await page.waitForFunction(() => document.querySelectorAll('.z-badge--success').length >= 3, null, { timeout: 15000 });
      }
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(async () => {
        const run = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag22aa'] } });
        return { violations: run.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) })), passes: run.passes.length, incomplete: run.incomplete.length };
      });
      const entry = { page: name_, theme, viewport: name, violations: result.violations.length, passes: result.passes, incomplete: result.incomplete.length };
      report.results.push(entry);
      for (const v of result.violations) report.violations.push({ page: name_, theme, viewport: name, ...v });
      console.log(`${name_.padEnd(22)} ${theme.padEnd(5)} ${name.padEnd(8)} violations: ${result.violations.length}${result.violations.length ? ' · ' + result.violations.map((v) => `${v.id} (${v.nodes})`).join(', ') : ''}`);
    }
    await context.close();
  }
}

// Keyboard reachability: open the dialog with the keyboard and confirm focus moves in and returns.
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
await page.goto(`http://127.0.0.1:${port}/components-overlays.html`, { waitUntil: 'networkidle' });
await page.focus('[data-dialog="#dlg-delete"]');
await page.keyboard.press('Enter');
await page.waitForTimeout(300);
const focusInDialog = await page.evaluate(() => document.getElementById('dlg-delete').contains(document.activeElement));
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
const focusReturned = await page.evaluate(() => document.activeElement?.dataset.dialog === '#dlg-delete');
report.keyboard = { focusMovesIntoDialog: focusInDialog, focusReturnsToTrigger: focusReturned };
console.log(`keyboard: focus moves into dialog ${focusInDialog}, returns to trigger ${focusReturned}`);

await browser.close();
server.close();

await mkdir(join(root, 'docs/validation'), { recursive: true });
await writeFile(join(root, 'docs/validation/a11y-report.json'), JSON.stringify(report, null, 2) + '\n');
const failed = report.violations.length > 0 || !focusInDialog || !focusReturned;
console.log(`\n${report.results.length} page/theme/viewport combinations audited, ${report.violations.length} violations`);
if (failed) process.exit(1);
