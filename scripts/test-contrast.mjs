// WCAG 2.2 contrast checks for every semantic color pairing that matters, in both themes.
// Reads dist/tokens.json (run `node scripts/build-tokens.mjs` first) and fails when a pairing misses its threshold.
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tokens = JSON.parse(await readFile(join(root, 'dist/tokens.json'), 'utf8'));

/** sRGB relative luminance per WCAG 2.2. Accepts #rgb, #rrggbb, #rrggbbaa, rgb(), rgba(). */
function parse(color) {
  const hex = color.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    const n = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return [...n, a];
  }
  const fn = color.match(/^rgba?\(([^)]+)\)$/);
  if (fn) {
    const [r, g, b, a = 1] = fn[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return [r, g, b, a];
  }
  throw new Error(`unsupported color ${color}`);
}
const over = (fg, bg) => {
  const [r, g, b, a] = fg;
  return [0, 1, 2].map((i) => Math.round(fg[i] * a + bg[i] * (1 - a)));
};
const luminance = ([r, g, b]) => {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (fgRaw, bgRaw) => {
  const bg = parse(bgRaw);
  const front = over(parse(fgRaw), bg);
  const [l1, l2] = [luminance(front), luminance(bg)].sort((a, b) => b - a);
  return (l1 + 0.05) / (l2 + 0.05);
};

const get = (obj, path) => path.split('.').reduce((node, key) => (node ? node[key] : undefined), obj);
const AA = 4.5;
const LARGE = 3;
const checks = [
  // [foreground, background, minimum ratio, note]
  ['color.text.default', 'color.bg.canvas', AA],
  ['color.text.default', 'color.bg.surface', AA],
  ['color.text.default', 'color.bg.raised', AA],
  ['color.text.default', 'color.bg.sunken', AA],
  ['color.text.default', 'color.bg.overlay', AA],
  ['color.text.default', 'color.bg.selected', AA],
  ['color.text.default', 'color.bg.hover', AA],
  ['color.text.default', 'color.bg.active', AA],
  ['color.text.muted', 'color.bg.canvas', AA],
  ['color.text.muted', 'color.bg.surface', AA],
  ['color.text.muted', 'color.bg.sunken', AA],
  ['color.text.muted', 'color.bg.overlay', AA],
  ['color.text.subtle', 'color.bg.canvas', AA, 'placeholders and captions'],
  ['color.text.subtle', 'color.bg.surface', AA, 'placeholders and captions'],
  ['color.text.subtle', 'color.bg.sunken', AA, 'placeholders inside wells'],
  ['color.text.disabled', 'color.bg.surface', LARGE, 'disabled text is exempt from AA; keep 3:1 for legibility'],
  ['color.text.disabled', 'color.bg.canvas', LARGE, 'disabled text is exempt from AA; keep 3:1 for legibility'],
  ['color.text.inverse', 'color.action.primary.bg', AA],
  ['color.text.inverse', 'color.action.primary.hover', AA],
  ['color.text.inverse', 'color.action.primary.active', AA],
  ['color.text.inverse', 'color.action.danger.bg', AA],
  ['color.text.inverse', 'color.action.danger.hover', AA],
  ['color.text.on.accent', 'color.accent.bg', AA, 'ink on lantern gold'],
  ['color.text.on.accent', 'color.accent.hover', AA, 'ink on lantern gold'],
  ['color.text.link.default', 'color.bg.surface', AA],
  ['color.text.link.default', 'color.bg.canvas', AA],
  ['color.text.link.hover', 'color.bg.surface', AA],
  ['color.text.brand', 'color.bg.surface', AA],
  ['color.text.on.rail.default', 'color.bg.rail', AA, 'rail labels'],
  ['color.text.on.rail.muted', 'color.bg.rail', AA, 'rail section labels'],
  ['color.action.primary.text', 'color.action.primary.bg', AA],
  ['color.action.primary.text', 'color.action.primary.hover', AA],
  ['color.action.primary.text', 'color.action.primary.active', AA],
  ['color.action.secondary.text', 'color.action.secondary.bg', AA],
  ['color.action.secondary.text', 'color.action.secondary.hover', AA],
  ['color.action.secondary.text', 'color.action.secondary.active', AA],
  ['color.action.quiet.text', 'color.bg.surface', AA],
  ['color.action.quiet.text', 'color.action.quiet.hover', AA],
  ['color.action.quiet.text', 'color.bg.canvas', AA],
  ['color.action.danger.text', 'color.action.danger.bg', AA],
  ['color.action.danger.text', 'color.action.danger.hover', AA],
  ['color.action.disabled.text', 'color.action.disabled.bg', LARGE, 'disabled controls'],
  ['color.feedback.success.text', 'color.feedback.success.bg', AA, 'success alert'],
  ['color.feedback.warning.text', 'color.feedback.warning.bg', AA, 'warning alert'],
  ['color.feedback.danger.text', 'color.feedback.danger.bg', AA, 'danger alert'],
  ['color.feedback.info.text', 'color.feedback.info.bg', AA, 'info alert'],
  ['color.feedback.success.text', 'color.bg.surface', AA, 'inline success message'],
  ['color.feedback.warning.text', 'color.bg.surface', AA, 'inline warning message'],
  ['color.feedback.danger.text', 'color.bg.surface', AA, 'inline error message'],
  ['color.feedback.info.text', 'color.bg.surface', AA, 'inline info message'],
  ['color.accent.text', 'color.bg.surface', AA, 'gold text'],
  ['color.accent.text', 'color.bg.canvas', AA, 'gold text'],
  ['color.accent.text', 'color.accent.soft', AA, 'gold text on gold tint'],
  // Non-text contrast (WCAG 1.4.11) for control boundaries, focus indicators, and meaningful graphics
  ['color.border.strong', 'color.bg.surface', LARGE, 'input outlines'],
  ['color.border.strong', 'color.bg.canvas', LARGE, 'input outlines on the canvas'],
  ['color.border.strong', 'color.bg.sunken', LARGE, 'input outlines inside wells'],
  ['color.focus.ring', 'color.bg.surface', LARGE, 'focus ring'],
  ['color.focus.ring', 'color.bg.canvas', LARGE, 'focus ring'],
  ['color.focus.ring', 'color.bg.overlay', LARGE, 'focus ring'],
  ['color.action.primary.bg', 'color.bg.canvas', LARGE, 'primary button boundary'],
  ['color.action.primary.bg', 'color.bg.surface', LARGE, 'primary button boundary'],
  ['color.action.secondary.border', 'color.bg.surface', LARGE, 'secondary button boundary'],
  ['color.action.danger.bg', 'color.bg.surface', LARGE, 'danger button boundary'],
  ['color.accent.border', 'color.bg.surface', LARGE, 'lantern fills on light surfaces always carry this outline'],
  ['color.accent.border', 'color.bg.canvas', LARGE, 'lantern fill outline on the canvas'],
  ['color.accent.bg', 'color.bg.rail', LARGE, 'lantern on the rail'],
  ['color.chart.1', 'color.bg.surface', LARGE, 'data series'],
  ['color.chart.2', 'color.bg.surface', LARGE, 'data series'],
  ['color.chart.3', 'color.bg.surface', LARGE, 'data series'],
  ['color.chart.4', 'color.bg.surface', LARGE, 'data series'],
  ['color.chart.5', 'color.bg.surface', LARGE, 'data series'],
  ['color.feedback.danger.text', 'color.bg.surface', LARGE, 'error icons'],
  ['color.feedback.success.text', 'color.bg.surface', LARGE, 'success icons'],
];

const failures = [];
for (const theme of ['light', 'dark']) {
  const t = { ...tokens.shared, ...tokens[theme] };
  console.log(`\n${theme}`);
  for (const [fg, bg, min, note] of checks) {
    const r = ratio(get(t, fg), get(t, bg));
    const ok = r >= min;
    if (!ok) failures.push(`${theme}: ${fg} on ${bg} = ${r.toFixed(2)} (needs ${min})`);
    console.log(`  ${ok ? '✓' : '✗'} ${r.toFixed(2).padStart(5)}  (min ${min})  ${fg.replace('color.', '')} on ${bg.replace('color.bg.', '')}${note ? `  · ${note}` : ''}`);
  }
}
console.log(`\n${checks.length * 2} pairings checked, ${failures.length} failures`);
if (failures.length) {
  console.error(failures.map((f) => `  ✗ ${f}`).join('\n'));
  process.exit(1);
}
