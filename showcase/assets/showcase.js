/* Zoldoria design system showcase: theming, navigation, icons, component demos, and the Image Tools demonstration.
   Demonstration code only (vanilla JS, no build step). */
const Z = (() => {
  const icons = {
    upload: '<path d="M12 16V4m0 0 4 4m-4-4-4 4"/><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-8 9"/>',
    resize: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    swap: '<path d="M7 8h11m0 0-3-3m3 3-3 3M17 16H6m0 0 3-3m-3 3 3 3"/>',
    compress: '<path d="M4 9V4h5M4 15v5h5M20 9V4h-5M20 15v5h-5"/><path d="M9 12h6"/>',
    download: '<path d="M12 4v12m0 0 4-4m-4 4-4-4"/><path d="M4 20h16"/>',
    zip: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 4v2m0 2v2m0 2v2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    warning: '<path d="M12 3 2 20h20z"/><path d="M12 10v4m0 3h.01"/>',
    error: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m0-6-6 6"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    sparkle: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7m0 3h.01"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    'more-horizontal': '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    arrow: '<path d="M5 12h14m0 0-5-5m5 5-5 5"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  const icon = (name, cls = '') => `<svg class="z-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] ?? ''}</svg>`;
  const glyph = (size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="11" stroke="currentColor" stroke-width="1.5"/><path d="M7.6 12.6a3.1 3.1 0 0 1-.9-6.1 4.3 4.3 0 0 1 8.3-1.2 3.3 3.3 0 0 1 2.6 5.6 3 3 0 0 1-2.6 1.7z" fill="currentColor"/><path d="M9.3 12.4h5.4l.7 6.4H8.6z" fill="currentColor"/><path d="M12 14.1c1.1 0 1.9.9 1.9 1.9v2.8h-3.8V16c0-1 .8-1.9 1.9-1.9z" fill="var(--zld-color-accent-bg)"/></svg>`;

  const pages = [
    ['index.html', 'Overview', 'home'],
    ['foundations.html', 'Foundations', 'sparkle'],
    ['components-actions.html', 'Actions', 'arrow'],
    ['components-forms.html', 'Forms', 'list'],
    ['components-overlays.html', 'Overlays and feedback', 'success'],
    ['components-navigation.html', 'Navigation and data', 'grid'],
    ['components-media.html', 'Files and media', 'image'],
    ['patterns.html', 'Patterns', 'folder'],
    ['shell.html', 'Application shell', 'grid'],
    ['image-tools.html', 'Image Tools demo', 'compress'],
  ];

  /* ---------- Theme ---------- */
  const themeKey = 'zld-theme';
  const setTheme = (value) => {
    document.documentElement.dataset.theme = value;
    document.dispatchEvent(new CustomEvent('zld:theme', { detail: value }));
  };
  const themeToggle = () => {
    const current = document.documentElement.dataset.theme ?? 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem(themeKey, next);
    setTheme(next);
  };
  const syncThemeButtons = () => document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
    b.setAttribute('aria-label', `Switch to ${document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'} theme`);
    b.innerHTML = icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon');
  });

  /* ---------- Showcase chrome ---------- */
  function mountChrome(active) {
    const nav = document.querySelector('[data-docs-nav]');
    if (nav) {
      nav.innerHTML = `<ul class="doc-nav">${pages.map(([href, label, ic]) => `<li><a href="${href}" ${href === active ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a></li>`).join('')}</ul>`;
      const toggle = document.querySelector('[data-nav-toggle]');
      toggle?.addEventListener('click', () => {
        const open = nav.toggleAttribute('data-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', themeToggle));
    syncThemeButtons();
    document.addEventListener('zld:theme', syncThemeButtons);
    document.querySelectorAll('[data-glyph]').forEach((n) => (n.innerHTML = glyph(Number(n.dataset.glyph) || 24)));
    document.querySelectorAll('[data-icon]').forEach((n) => (n.innerHTML = icon(n.dataset.icon)));
    // Scrollable regions (tables, code blocks, tab lists) must be keyboard focusable.
  document.querySelectorAll('.z-table-wrap, .pattern pre, .z-tablist').forEach((n) => (n.tabIndex = 0));
  }

  /* ---------- Toasts ---------- */
  function toast({ title, body = '', tone = 'success', duration = 4500 }) {
    let region = document.querySelector('.z-toasts');
    if (!region) {
      region = document.createElement('div');
      region.className = 'z-toasts';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.append(region);
    }
    const node = document.createElement('div');
    node.className = 'z-toast';
    node.innerHTML = `${icon(tone === 'danger' ? 'error' : tone === 'warning' ? 'warning' : tone === 'info' ? 'info' : 'check')}<div class="z-stack z-stack--compact" style="flex:1"><strong class="z-text-title">${title}</strong>${body ? `<p class="z-text-body-sm z-muted">${body}</p>` : ''}</div><button class="z-btn z-btn--quiet z-btn--sm z-btn--icon" aria-label="Dismiss">${icon('close')}</button>`;
    const dismiss = () => {
      node.setAttribute('data-leaving', '');
      setTimeout(() => node.remove(), 160);
    };
    node.querySelector('button').addEventListener('click', dismiss);
    region.append(node);
    if (duration) setTimeout(dismiss, duration);
    return dismiss;
  }

  /* ---------- Overlays ---------- */
  function wireDialog(trigger, dialog) {
    trigger.addEventListener('click', () => dialog.showModal());
    dialog.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
  function wireTooltip(trigger, tooltip) {
    let timer;
    const show = () => tooltip.setAttribute('data-show', '');
    const hide = () => tooltip.removeAttribute('data-show');
    trigger.addEventListener('mouseenter', () => (timer = setTimeout(show, 300)));
    trigger.addEventListener('mouseleave', () => (clearTimeout(timer), hide()));
    trigger.addEventListener('focus', show);
    trigger.addEventListener('blur', hide);
    trigger.addEventListener('keydown', (e) => e.key === 'Escape' && hide());
  }
  function wireMenu(trigger, menu) {
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    };
    trigger.addEventListener('click', () => {
      menu.hidden = !menu.hidden;
      trigger.setAttribute('aria-expanded', String(!menu.hidden));
      if (!menu.hidden) menu.querySelector('button, a')?.focus();
    });
    document.addEventListener('click', (e) => !menu.hidden && !menu.contains(e.target) && e.target !== trigger && close());
    menu.addEventListener('keydown', (e) => e.key === 'Escape' && (close(), trigger.focus()));
  }

  /* ---------- Tabs ---------- */
  function wireTabs(root = document) {
    root.querySelectorAll('[role="tablist"]').forEach((list) => {
      const tabs = [...list.querySelectorAll('[role="tab"]')];
      const select = (tab) => {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          document.getElementById(t.getAttribute('aria-controls'))?.toggleAttribute('hidden', !on);
        });
        tab.focus();
      };
      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
          if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
        });
      });
    });
  }

  /* ---------- Sliders ---------- */
  function wireSliders(root = document) {
    root.querySelectorAll('.z-slider input[type="range"]').forEach((input) => {
      const update = () => {
        const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
        input.style.setProperty('--_fill', `${pct}%`);
        const out = input.closest('.z-slider')?.querySelector('.z-slider__value');
        if (out) out.textContent = `${input.value}${input.dataset.unit ?? '%'}`;
      };
      input.addEventListener('input', update);
      update();
    });
  }

  /* ---------- Component demo matrices ---------- */
  const demos = {
    buttons(host) {
      const variants = [['primary', 'Primary'], ['secondary', 'Secondary'], ['quiet', 'Quiet'], ['danger', 'Danger']];
      host.innerHTML = ['md', 'sm', 'lg'].map((size) => `<div class="z-stack z-stack--compact"><span class="z-text-caption">${size}</span><div class="z-inline">${variants.map(([v, l]) => `<button class="z-btn z-btn--${v} z-btn--${size}">${l}</button>`).join('')}</div></div>`).join('') +
        `<div class="z-stack z-stack--compact"><span class="z-text-caption">States</span><div class="z-inline"><button class="z-btn z-btn--primary" data-demo-loading>Save changes</button><button class="z-btn z-btn--primary" disabled>Disabled</button><button class="z-btn z-btn--primary" aria-pressed="true">Pressed toggle</button><button class="z-btn z-btn--secondary is-loading" disabled><span class="z-spinner" aria-hidden="true"></span><span>Converting</span></button><button class="z-btn z-btn--secondary z-btn--icon" aria-label="Settings">${icon('settings')}</button><button class="z-btn z-btn--quiet z-btn--icon" aria-label="More options">${icon('more-horizontal')}</button></div></div>`;
      host.querySelector('[data-demo-loading]').addEventListener('click', (e) => {
        const b = e.currentTarget;
        b.classList.add('is-loading');
        b.setAttribute('aria-busy', 'true');
        b.disabled = true;
        b.insertAdjacentHTML('afterbegin', '<span class="z-spinner" aria-hidden="true"></span>');
        setTimeout(() => {
          b.classList.remove('is-loading');
          b.removeAttribute('aria-busy');
          b.disabled = false;
          b.querySelector('.z-spinner')?.remove();
          toast({ title: 'Changes saved', body: 'Your export preferences were updated.' });
        }, 1200);
      });
    },
    inputs(host) {
      host.innerHTML = `<div class="z-grid"><div class="span-6 z-stack"><div class="z-field"><label class="z-field__label" for="d-name">Output name</label><input class="z-input" id="d-name" value="zoldoria-hero-1920"><span class="z-field__hint">Files are named {name}-{width}x{height}.</span></div>
      <div class="z-field"><label class="z-field__label" for="d-email">Email address<span class="z-field__required" aria-hidden="true">*</span></label><div class="z-input-group">${icon('user')}<input class="z-input" id="d-email" type="email" aria-invalid="true" aria-describedby="d-email-error" value="sara@zoldoria"></div><span class="z-field__error" id="d-email-error">${icon('error')}<span>Enter a complete address, like sara@example.com.</span></span></div>
      <div class="z-field"><label class="z-field__label" for="d-dpi">Resolution</label><div class="z-input-group"><input class="z-input" id="d-dpi" type="number" value="144" aria-describedby="d-dpi-hint"><span class="z-muted z-text-body-sm" style="position:absolute;right:.875rem">dpi</span></div><span class="z-field__hint" id="d-dpi-hint">Used for print exports. Screen exports ignore this value.</span></div>
      <div class="z-field"><label class="z-field__label" for="d-disabled">Watermark text</label><input class="z-input" id="d-disabled" disabled placeholder="Coming soon"><span class="z-field__hint">Watermarks are planned for a later release.</span></div></div>
      <div class="span-6 z-stack"><div class="z-field"><label class="z-field__label" for="d-format">Output format</label><span class="z-select-wrap"><select class="z-select" id="d-format"><option>WebP (smaller, modern browsers)</option><option>JPEG (universal)</option><option>PNG (lossless, transparency)</option><option>AVIF (smallest, slower)</option></select></span></div>
      <div class="z-field"><label class="z-field__label" for="d-note">Notes</label><textarea class="z-textarea" id="d-note" placeholder="Anything the export should keep in mind">Batch for the spring campaign. Keep the originals untouched.</textarea></div>
      <div class="z-field"><label class="z-field__label">Quality</label><div class="z-slider"><input type="range" min="10" max="100" value="82" aria-label="Quality" data-unit="%"><span class="z-slider__value" aria-hidden="true"></span></div><span class="z-field__hint">82% is the recommended balance for photographs.</span></div>
      <div class="z-inline" style="gap:1rem"><label class="z-choice"><input type="checkbox" checked> Keep metadata</label><label class="z-choice"><input type="checkbox"> Strip location data</label><label class="z-choice"><input type="checkbox" disabled> Preserve colour profile</label></div>
      <div class="z-inline" style="gap:1rem"><label class="z-choice"><input type="radio" name="d-fit" checked> Fit</label><label class="z-choice"><input type="radio" name="d-fit"> Fill</label><label class="z-choice"><input type="radio" name="d-fit"> Stretch</label></div>
      <div class="z-inline" style="gap:1rem"><label class="z-switch"><input type="checkbox" checked><span class="z-switch__track"></span> Overwrite existing files</label><label class="z-switch"><input type="checkbox"><span class="z-switch__track"></span> Email me a copy</label></div></div></div>`;
      wireSliders(host);
    },
    badges(host) {
      host.innerHTML = `<div class="z-inline"><span class="z-badge z-badge--neutral">Draft</span><span class="z-badge z-badge--accent">Pro</span><span class="z-badge z-badge--success"><span class="z-dot"></span>Ready</span><span class="z-badge z-badge--warning"><span class="z-dot"></span>Processing</span><span class="z-badge z-badge--danger"><span class="z-dot"></span>Failed</span><span class="z-badge z-badge--info">PNG</span><span class="z-badge z-badge--solid">New</span></div>
      <div class="z-inline z-text-body-sm"><span class="z-inline" style="gap:.375rem"><span class="z-dot z-dot--success"></span>Online</span><span class="z-inline" style="gap:.375rem"><span class="z-dot z-dot--warning"></span>Degraded</span><span class="z-inline" style="gap:.375rem"><span class="z-dot z-dot--danger"></span>Offline</span><span class="z-inline" style="gap:.375rem"><span class="z-dot z-dot--neutral"></span>Idle</span></div>`;
    },
    alerts(host) {
      host.innerHTML = `<div class="z-alert z-alert--info" role="status">${icon('info')}<div class="z-alert__body"><p class="z-alert__title">Processing on this device</p><p>Your images never leave the browser. Close the tab and they are gone.</p></div></div>
      <div class="z-alert z-alert--success" role="status">${icon('success')}<div class="z-alert__body"><p class="z-alert__title">12 files ready</p><p>Saved 61% space on average. Download individually or as a ZIP.</p></div><button class="z-btn z-btn--quiet z-btn--sm" aria-label="Dismiss">${icon('close')}</button></div>
      <div class="z-alert z-alert--warning" role="alert">${icon('warning')}<div class="z-alert__body"><p class="z-alert__title">Two files are larger than 25 MB</p><p>They will be processed last and may take a while. <a href="#">Learn about limits</a></p></div></div>
      <div class="z-alert z-alert--danger" role="alert">${icon('error')}<div class="z-alert__body"><p class="z-alert__title">Could not read sunset-crop.tiff</p><p>TIFF is not supported. Convert it to PNG or JPEG and try again.</p></div><button class="z-btn z-btn--secondary z-btn--sm">Choose another file</button></div>`;
      host.querySelectorAll('.z-alert button[aria-label="Dismiss"]').forEach((b) => b.addEventListener('click', () => b.closest('.z-alert').remove()));
    },
    progress(host) {
      host.innerHTML = `<div class="z-stack"><div class="z-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-label="Compressing images"><div class="z-progress__label"><span>Compressing 8 of 12</span><span>64%</span></div><div class="z-progress__track"><div class="z-progress__fill" style="width:64%"></div></div></div>
      <div class="z-progress z-progress--lantern" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="38" aria-label="Batch download"><div class="z-progress__label"><span>Preparing ZIP</span><span>38%</span></div><div class="z-progress__track"><div class="z-progress__fill" style="width:38%"></div></div></div>
      <div class="z-progress z-progress--indeterminate" role="progressbar" aria-label="Analyzing image"><div class="z-progress__label"><span>Analyzing image</span></div><div class="z-progress__track"><div class="z-progress__fill"></div></div></div>
      <div class="z-inline" style="gap:1rem"><span class="z-spinner" aria-hidden="true"></span><span class="z-text-body-sm z-muted" role="status">Converting…</span><span class="z-spinner z-spinner--lg" aria-hidden="true"></span></div></div>`;
    },
    skeleton(host) {
      host.innerHTML = `<div class="z-card" aria-busy="true" style="max-width:24rem"><span class="z-visually-hidden" role="status">Loading files</span><div class="z-inline" aria-hidden="true" style="gap:.75rem"><div class="z-skeleton" style="width:3rem;height:3rem;border-radius:var(--zld-radius-sm)"></div><div class="z-stack" style="flex:1;gap:.5rem"><div class="z-skeleton" style="height:.875rem;width:60%"></div><div class="z-skeleton" style="height:.75rem;width:40%"></div></div></div><div class="z-skeleton" style="height:.75rem"></div><div class="z-skeleton" style="height:.75rem;width:85%"></div></div>`;
    },
    empty(host) {
      host.innerHTML = `<div class="z-empty" style="padding:0"><div class="z-empty__icon">${icon('image')}</div><h3 class="z-text-title">No images yet</h3><p>Drop files anywhere on this page, or browse your computer. JPG, PNG, WebP and AVIF are supported up to 25 MB each.</p><div class="z-inline"><button class="z-btn z-btn--primary">${icon('upload')}Browse files</button><button class="z-btn z-btn--quiet">Use a sample image</button></div></div>`;
    },
    cards(host) {
      host.innerHTML = `<div class="z-grid"><article class="z-card span-6"><div class="z-card__header"><h3 class="z-text-title">Resize</h3><span class="z-badge z-badge--success">Applied</span></div><p class="z-text-body-sm z-muted">Fit within 1920 × 1080 px. Aspect ratio is preserved; smaller images are never upscaled.</p><div class="z-card__footer"><button class="z-btn z-btn--quiet z-btn--sm">Reset</button><button class="z-btn z-btn--secondary z-btn--sm">Edit</button></div></article>
      <article class="z-card z-card--interactive span-6" tabindex="0"><div class="z-card__header"><h3 class="z-text-title">Convert</h3><span class="z-badge z-badge--neutral">Off</span></div><p class="z-text-body-sm z-muted">Change the format without touching pixels. WebP is the default for the web.</p><div class="z-card__footer"><button class="z-btn z-btn--quiet z-btn--sm">Edit</button></div></article>
      <article class="z-card z-card--raised span-6"><h3 class="z-text-title">Compress</h3><p class="z-text-body-sm z-muted">Quality 82%. Photographs keep their detail; flat graphics can go lower.</p></article>
      <article class="z-card z-card--sunken span-6"><h3 class="z-text-title">Output summary</h3><p class="z-text-body-sm z-muted">12 files, 18.4 MB in, 7.1 MB out. Predictable names, no uploads.</p></article></div>`;
    },
  };
  function mountDemos(root = document) {
    root.querySelectorAll('[data-demo]').forEach((node) => demos[node.dataset.demo]?.(node));
  }

  return { icon, glyph, pages, toast, wireDialog, wireTooltip, wireMenu, wireTabs, wireSliders, setTheme, mountChrome, mountDemos };
})();
window.Z = Z;

document.addEventListener('DOMContentLoaded', () => {
  Z.mountChrome(location.pathname.split('/').pop() || 'index.html');
  Z.mountDemos();
  Z.wireTabs();
  Z.wireSliders();
  document.querySelectorAll('[data-dialog]').forEach((t) => Z.wireDialog(t, document.querySelector(t.dataset.dialog)));
  document.querySelectorAll('[data-tooltip]').forEach((t) => Z.wireTooltip(t, document.querySelector(t.dataset.tooltip)));
  document.querySelectorAll('[data-menu]').forEach((t) => Z.wireMenu(t, document.querySelector(t.dataset.menu)));
});
