/* Foundations page: renders palette ramps, semantic role swatches, spacing and radius scales from dist/tokens.json. */
const ZF = (() => {
  const parse = (c) => {
    const h = c.match(/^#([0-9a-f]{6,8})$/i)[1];
    const n = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    return [...n, h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
  };
  const lum = ([r, g, b]) => { const f = (v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const x = lum(parse(a)); const y = lum(parse(b)); return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(1); };
  const get = (o, p) => p.split('.').reduce((n, k) => (n ? n[k] : undefined), o);
  const cssVar = (path) => `var(--zld-${path.replaceAll('.', '-')})`;

  function render(tokens) {
    document.querySelectorAll('[data-ramp]').forEach((el) => {
      const scale = get(tokens.primitives, `color.${el.dataset.ramp}`);
      el.innerHTML = Object.entries(scale).map(([step, v]) => `<i style="background:${v}" title="${step}"></i>`).join('');
    });
    document.querySelectorAll('[data-swatches]').forEach((el) => {
      const scale = get(tokens.primitives, `color.${el.dataset.swatches}`);
      el.innerHTML = Object.entries(scale).map(([step, v]) => `<div class="swatch"><div class="swatch__chip" style="background:${v}"></div><div class="swatch__meta"><span class="z-text-caption" style="color:var(--zld-color-text-default)">${el.dataset.swatches}.${step}</span><code>${v}</code></div></div>`).join('');
    });
    document.querySelectorAll('[data-roles]').forEach((el) => {
      const theme = el.dataset.roles;
      const t = { ...tokens.shared, ...tokens[theme] };
      const roles = [['bg.canvas', 'Canvas'], ['bg.surface', 'Surface'], ['bg.raised', 'Raised'], ['bg.sunken', 'Sunken'], ['bg.rail', 'Rail'], ['bg.selected', 'Selected'], ['text.default', 'Text'], ['text.muted', 'Muted'], ['text.subtle', 'Subtle'], ['border.default', 'Border'], ['border.strong', 'Border strong'], ['action.primary.bg', 'Primary'], ['accent.bg', 'Lantern'], ['accent.soft', 'Lantern soft'], ['feedback.success.text', 'Success'], ['feedback.warning.text', 'Warning'], ['feedback.danger.text', 'Danger'], ['feedback.info.text', 'Info']];
      el.innerHTML = roles.map(([r, label]) => {
        const v = get(t, `color.${r}`);
        const surface = get(t, 'color.bg.surface');
        const onRole = r === 'bg.rail' ? get(t, 'color.text.on.rail.default') : r === 'action.primary.bg' ? get(t, 'color.action.primary.text') : r === 'accent.bg' ? get(t, 'color.text.on.accent') : get(t, 'color.text.default');
        const ratioText = r.startsWith('border.') ? `${ratio(v, surface)}:1 against surface` : `${ratio(r.startsWith('text.') || r.startsWith('feedback.') ? v : onRole, r.startsWith('text.') || r.startsWith('feedback.') ? surface : v)}:1 for its text`;
        const outline = r === 'accent.bg' ? `outline:1px solid ${get(t, 'color.accent.border')};outline-offset:-1px;` : r.startsWith('border.') ? `border:1px solid ${get(t, 'color.border.default')};` : '';
        return `<div style="display:flex;align-items:center;gap:.75rem;padding:.5rem .75rem;border:1px solid ${get(t, 'color.border.default')};border-radius:var(--zld-radius-md);background:${surface}"><span style="width:2.5rem;height:2.5rem;border-radius:var(--zld-radius-sm);background:${v};flex:none;${outline}"></span><span style="flex:1;min-width:0"><span class="z-text-body-sm" style="display:block;color:${get(t, 'color.text.default')}">${label} <span style="color:${get(t, 'color.text.muted')}">· ${ratioText}</span></span><code style="font-size:.6875rem;color:${get(t, 'color.text.muted')}">${cssVar(`color.${r}`)}</code></span></div>`;
      }).join('');
    });
    document.querySelectorAll('[data-space]').forEach((el) => {
      el.innerHTML = Object.entries(tokens.primitives.space).map(([step, v]) => `<div class="scale__row"><span>space.${step}</span><div class="scale__bar" style="width:${v}"></div><span class="z-num">${v}</span></div>`).join('');
    });
    document.querySelectorAll('[data-radii]').forEach((el) => {
      el.innerHTML = Object.entries(tokens.primitives.radius).filter(([k]) => k !== 'none').map(([k, v]) => `<div style="border-radius:${k === 'full' ? 'var(--zld-radius-full)' : cssVar(`radius.${k}`)}">${k}</div>`).join('');
    });
    document.querySelectorAll('[data-elevations]').forEach((el) => {
      el.innerHTML = ['1', '2', '3', '4'].map((k) => `<div style="box-shadow:${cssVar(`elevation.${k}`)}">elevation.${k}</div>`).join('');
    });
    document.querySelectorAll('[data-contrast]').forEach((el) => {
      const [fg, bg, theme] = el.dataset.contrast.split('|');
      const t = { ...tokens.shared, ...tokens[theme] };
      el.textContent = `${ratio(get(t, fg), get(t, bg))}:1`;
    });
  }
  return { render, ratio };
})();
fetch('./assets/tokens.json').then((r) => r.json()).then(ZF.render);
