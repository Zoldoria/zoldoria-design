// Validates token sources against the DTCG 2025.10 format rules and checks the generated CSS covers every semantic token.
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const types = new Set(['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number', 'shadow', 'border', 'transition', 'typography', 'strokeStyle', 'gradient', 'link']);
const refs = new Set();
const tokens = new Set();

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith('.json')) visit(JSON.parse(await readFile(path, 'utf8')), [], path, undefined);
  }
}

function visit(node, path, file, inheritedType) {
  const isToken = '$value' in node;
  const groupType = '$type' in node && typeof node.$type === 'string' ? node.$type : inheritedType;
  const keys = Object.keys(node);
  for (const key of keys) {
    if (key.startsWith('$')) continue;
    if (/[.{}]/.test(key) || key === '') errors.push(`${file}: invalid name "${key}" (DTCG forbids ".", "{", "}")`);
    if (isToken) errors.push(`${file}: token "${path.join('.')}" also contains child "${key}" (a token cannot be a group)`);
  }
  if (isToken) {
    const name = path.join('.');
    tokens.add(name);
    const type = '$type' in node ? node.$type : groupType;
    if (!type) errors.push(`${file}: ${name} has no resolvable $type`);
    else if (!types.has(type)) errors.push(`${file}: ${name} has unknown $type "${type}"`);
    const scan = (v) => {
      if (typeof v === 'string') for (const m of v.matchAll(/\{([^{}]+)\}/g)) refs.add(m[1]);
      else if (Array.isArray(v)) v.forEach(scan);
      else if (v && typeof v === 'object') Object.values(v).forEach(scan);
    };
    scan(node.$value);
    return;
  }
  for (const key of keys) if (!key.startsWith('$')) visit(node[key], [...path, key], file, groupType);
}

await walk(join(root, 'tokens'));
for (const ref of refs) if (!tokens.has(ref)) errors.push(`unresolved reference {${ref}}`);

const css = await readFile(join(root, 'dist/tokens.css'), 'utf8');
const missing = [...tokens].filter((name) => {
  const group = name.split('.')[0];
  const exported = !(group === 'color' && ['ink', 'teal', 'green', 'gold', 'amber', 'red', 'slate'].includes(name.split('.')[1]));
  return exported && !css.includes(`--zld-${name.replaceAll('.', '-')}:`);
});
for (const name of missing) errors.push(`exported token ${name} is missing from dist/tokens.css`);
for (const theme of ['light', 'dark']) {
  const block = theme === 'light' ? css.slice(0, css.indexOf('[data-theme="dark"]')) : css.slice(css.indexOf('[data-theme="dark"]'));
  if (!block.includes(`--zld-color-bg-canvas`)) errors.push(`${theme} theme block is incomplete`);
}

console.log(`checked ${tokens.size} tokens, ${refs.size} references`);
if (errors.length) {
  console.error(errors.map((e) => `  ✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log('token sources are valid DTCG and every exported token is present in dist/tokens.css');
