/* Zoldoria Image Tools demonstration: a real, client-only pipeline (Canvas) with simulated product chrome.
   Illustrative only: zoldoria-platform implements the production product. */
(() => {
  const Z = window.Z;
  const $ = (sel, root = document) => root.querySelector(sel);
  const bytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`);

  // Sample images are generated SVG scenes so the repository ships no binary media.
  const scene = (sky, sun, hills, tree) => `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1067" viewBox="0 0 1600 1067"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><radialGradient id="m" cx=".72" cy=".28" r=".3"><stop offset="0" stop-color="${sun}"/><stop offset=".45" stop-color="${sun}" stop-opacity=".85"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1067" fill="url(#s)"/><circle cx="1150" cy="300" r="260" fill="url(#m)"/><circle cx="1150" cy="300" r="90" fill="${sun}"/><path d="M0 720 C300 600 500 760 800 660 S1300 560 1600 700 V1067 H0z" fill="${hills[0]}"/><path d="M0 820 C400 700 700 880 1000 780 S1400 720 1600 820 V1067 H0z" fill="${hills[1]}"/><path d="M0 940 C300 880 900 980 1600 900 V1067 H0z" fill="${hills[2]}"/><g fill="${tree}"><path d="M330 900V700h40v200z"/><ellipse cx="350" cy="640" rx="150" ry="120"/><ellipse cx="260" cy="700" rx="100" ry="80"/><ellipse cx="450" cy="700" rx="110" ry="85"/></g><g fill="${tree}" opacity=".85"><path d="M1280 920V760h30v160z"/><ellipse cx="1295" cy="700" rx="110" ry="95"/></g></svg>`;
  const samples = [
    ['moonlit-valley.svg', scene(['#0b2a31', '#2d5263'], '#ecf3c1', ['#1f4122', '#244f26', '#0f2812'], '#487545')],
    ['golden-hour.svg', scene(['#e9c45c', '#e0b13a'], '#fdf8e7', ['#96690f', '#7a530d', '#5e400b'], '#563f26')],
    ['morning-mist.svg', scene(['#b0dce3', '#eef7f8'], '#ffffff', ['#7cc3cd', '#45a5b2', '#238796'], '#2b632b')],
  ];
  const toBlob = (svg) => new Blob([svg], { type: 'image/svg+xml' });

  const state = { files: [], selected: null, tab: 'resize' };
  const els = {
    dropzone: $('[data-it-dropzone]'), list: $('[data-it-list]'), empty: $('[data-it-empty]'), tabs: $('[it-tabs]'),
    apply: $('[data-it-apply]'), zip: $('[data-it-zip]'), preview: $('[data-it-preview]'), progress: $('[data-it-progress]'), count: $('[data-it-count]'),
  };

  async function loadFile(file) {
    const id = crypto.randomUUID();
    if (!file.type.startsWith('image/') || !['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml'].includes(file.type)) {
      return { id, name: file.name, size: file.size, status: 'error', error: `${file.type || 'This format'} is not supported. Use JPG, PNG, WebP, AVIF or GIF.` };
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('The file could not be decoded.')); img.src = url; });
    return { id, name: file.name, size: file.size, width: img.naturalWidth, height: img.naturalHeight, src: url, img, status: 'ready' };
  }

  async function addFiles(list) {
    const incoming = await Promise.all([...list].map(loadFile));
    state.files.push(...incoming);
    if (!state.selected) state.selected = incoming.find((f) => f.status === 'ready')?.id ?? null;
    render();
    if (incoming.some((f) => f.status === 'error')) Z.toast({ title: 'Some files could not be added', body: 'Unsupported formats were skipped.', tone: 'warning' });
  }

  function settings() {
    const fmt = $('[name=it-format]:checked').value;
    return {
      tab: state.tab,
      format: state.tab === 'convert' ? fmt : 'image/webp',
      quality: Number($('[data-it-quality]').value) / 100,
      width: Number($('[name=it-width]').value) || null,
      height: Number($('[name=it-height]').value) || null,
      fit: $('[name=it-fit]:checked').value,
    };
  }

  function process(file, s) {
    return new Promise((resolve) => {
      const scale = s.tab === 'resize' && s.width ? Math.min(1, s.width / file.width) : 1;
      const w = Math.round(file.width * scale);
      const h = Math.round(file.height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (s.format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(file.img, 0, 0, w, h);
      canvas.toBlob((blob) => resolve({ blob: blob ?? toBlob(''), width: w, height: h, size: blob?.size ?? 0, url: blob ? URL.createObjectURL(blob) : file.src }), s.format, s.quality);
    });
  }

  async function applyAll() {
    const s = settings();
    const queue = state.files.filter((f) => f.status !== 'error');
    els.apply.disabled = true;
    els.apply.classList.add('is-loading');
    els.apply.setAttribute('aria-busy', 'true');
    els.apply.insertAdjacentHTML('afterbegin', '<span class="z-spinner" aria-hidden="true"></span>');
    for (const [i, file] of queue.entries()) {
      file.status = 'processing';
      render();
      await new Promise((r) => setTimeout(r, 260));
      file.result = await process(file, s);
      file.status = 'done';
      els.progress.style.width = `${((i + 1) / queue.length) * 100}%`;
      els.progress.closest('.z-progress').setAttribute('aria-valuenow', String(Math.round(((i + 1) / queue.length) * 100)));
      render();
    }
    els.apply.disabled = false;
    els.apply.classList.remove('is-loading');
    els.apply.removeAttribute('aria-busy');
    els.apply.querySelector('.z-spinner')?.remove();
    const saved = queue.reduce((sum, f) => sum + (1 - f.result.size / f.size), 0) / queue.length;
    Z.toast({ title: `${queue.length} ${queue.length === 1 ? 'file' : 'files'} ready`, body: saved > 0 ? `Saved ${Math.round(saved * 100)}% space on average. Nothing left this device.` : 'Files converted. Nothing left this device.' });
  }

  function render() {
    const done = state.files.filter((f) => f.status === 'done').length;
    els.count.textContent = state.files.length ? `${state.files.length} ${state.files.length === 1 ? 'file' : 'files'}` : 'No files';
    els.zip.disabled = !done;
    els.apply.disabled = !state.files.some((f) => f.status === 'ready' || f.status === 'done');
    els.empty.hidden = state.files.length > 0;
    els.list.hidden = state.files.length === 0;
    els.list.innerHTML = state.files.map((f) => f.status === 'error'
      ? `<div class="z-file" role="alert"><div class="z-file__thumb" style="display:grid;place-items:center;color:var(--zld-color-feedback-danger-text)">${Z.icon('error')}</div><div class="z-stack" style="gap:2px"><span class="z-file__name">${f.name}</span><span class="z-text-caption" style="color:var(--zld-color-feedback-danger-text)">${f.error}</span></div><button class="z-btn z-btn--quiet z-btn--sm z-btn--icon" data-remove="${f.id}" aria-label="Remove ${f.name}">${Z.icon('trash')}</button></div>`
      : `<label class="z-file" style="cursor:pointer"><input class="z-visually-hidden" type="radio" name="it-file" value="${f.id}" ${f.id === state.selected ? 'checked' : ''}><img class="z-file__thumb" src="${f.src}" alt="" width="48" height="48"><div class="z-stack" style="gap:2px"><span class="z-file__name">${f.name}</span><span class="z-file__meta">${f.width} × ${f.height} px · ${bytes(f.size)}${f.result ? ` → ${f.result.width} × ${f.result.height} px · ${bytes(f.result.size)}` : ''}</span></div><span class="z-inline" style="gap:.5rem">${f.status === 'done' ? `<span class="z-badge z-badge--success">${Z.icon('check')}Ready</span><a class="z-btn z-btn--quiet z-btn--sm z-btn--icon" href="${f.result.url}" download="${f.name.replace(/\.\w+$/, '')}-${f.result.width}x${f.result.height}.${f.result.blob.type.split('/')[1].replace('jpeg', 'jpg')}" aria-label="Download ${f.name}">${Z.icon('download')}</a>` : f.status === 'processing' ? `<span class="z-badge z-badge--warning"><span class="z-spinner" style="width:.75rem;height:.75rem;border-width:1.5px"></span>Processing</span>` : `<span class="z-badge z-badge--neutral">Ready</span>`}<button class="z-btn z-btn--quiet z-btn--sm z-btn--icon" data-remove="${f.id}" aria-label="Remove ${f.name}">${Z.icon('trash')}</button></span></label>`).join('');
    renderPreview();
  }

  function renderPreview() {
    const file = state.files.find((f) => f.id === state.selected && f.status !== 'error');
    const box = els.preview;
    if (!file) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    if (!file.result) {
      box.innerHTML = `<figure class="z-preview" style="margin:0"><img src="${file.src}" alt="Original preview of ${file.name}"></figure><p class="z-text-caption">Original · ${file.width} × ${file.height} px · ${bytes(file.size)}. Apply an operation to compare the result.</p>`;
      return;
    }
    box.innerHTML = `<div class="z-compare z-preview" style="--_x:50%" data-compare><img src="${file.src}" alt="Original ${file.name}"><div class="z-compare__after"><img src="${file.result.url}" alt="Processed ${file.name}"></div><div class="z-compare__handle" role="slider" tabindex="0" aria-label="Compare original and result" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div><span class="z-compare__tag">Original</span><span class="z-compare__tag z-compare__tag--after">Result</span></div>
    <div class="z-row" style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:var(--zld-text-body-sm-font-size)"><span class="z-muted">Original <strong class="z-num" style="color:var(--zld-color-text-default)">${bytes(file.size)}</strong> · ${file.width} × ${file.height} px</span><span class="z-muted">Result <strong class="z-num" style="color:var(--zld-color-text-default)">${bytes(file.result.size)}</strong> · ${file.result.width} × ${file.result.height} px · ${file.result.blob.type.split('/')[1].replace('jpeg', 'JPEG').toUpperCase()}</span><span class="z-badge z-badge--success">${Math.max(0, Math.round((1 - file.result.size / file.size) * 100))}% smaller</span></div>`;
    const compare = $('[data-compare]', box);
    const handle = $('.z-compare__handle', compare);
    const move = (clientX) => {
      const r = compare.getBoundingClientRect();
      const pct = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
      compare.style.setProperty('--_x', `${pct}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(pct)));
    };
    compare.addEventListener('pointerdown', (e) => compare.setPointerCapture(e.pointerId));
    compare.addEventListener('pointermove', (e) => e.buttons && move(e.clientX));
    compare.addEventListener('pointerup', () => compare.releasePointerCapture?.(1));
    handle.addEventListener('keydown', (e) => {
      const cur = Number(handle.getAttribute('aria-valuenow'));
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        move(handle.getBoundingClientRect().left + (e.key === 'ArrowRight' ? 100 : -100));
        e.preventDefault();
      }
      void cur;
    });
  }

  /* Store-only ZIP writer: enough for a demo batch download without a dependency. */
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc32 = (bytes_) => { let c = 0xffffffff; for (const b of bytes_) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  async function zip(files) {
    const enc = new TextEncoder();
    const parts = [];
    const central = [];
    let offset = 0;
    for (const file of files) {
      const data = new Uint8Array(await file.result.blob.arrayBuffer());
      const name = enc.encode(file.name);
      const crc = crc32(data);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true); local.setUint16(6, 0x0800, true); local.setUint16(8, 0, true); local.setUint16(10, 0, true); local.setUint16(12, 0x21, true);
      local.setUint32(14, crc, true); local.setUint32(18, data.length, true); local.setUint32(22, data.length, true); local.setUint16(26, name.length, true); local.setUint16(28, 0, true);
      parts.push(local.buffer, name.buffer, data.buffer);
      const dir = new DataView(new ArrayBuffer(46));
      dir.setUint32(0, 0x02014b50, true); dir.setUint16(4, 20, true); dir.setUint16(6, 20, true); dir.setUint16(8, 0x0800, true); dir.setUint16(10, 0, true); dir.setUint16(12, 0, true); dir.setUint16(14, 0x21, true);
      dir.setUint32(16, crc, true); dir.setUint32(20, data.length, true); dir.setUint32(24, data.length, true); dir.setUint16(28, name.length, true); dir.setUint32(42, offset, true);
      central.push(dir.buffer, name.buffer);
      offset += 30 + name.length + data.length;
    }
    const centralSize = central.reduce((n, b) => n + b.byteLength, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
  }

  // Wiring
  els.dropzone.addEventListener('change', (e) => addFiles(e.target.files) && (e.target.value = ''));
  els.dropzone.addEventListener('dragover', (e) => e.preventDefault());
  els.dropzone.addEventListener('dragenter', () => els.dropzone.setAttribute('data-over', 'true'));
  els.dropzone.addEventListener('dragleave', () => els.dropzone.removeAttribute('data-over'));
  els.dropzone.addEventListener('drop', (e) => { e.preventDefault(); els.dropzone.removeAttribute('data-over'); addFiles(e.dataTransfer.files); });
  document.addEventListener('dragover', (e) => e.preventDefault());
  document.addEventListener('drop', (e) => { if (!els.dropzone.contains(e.target)) { e.preventDefault(); addFiles(e.dataTransfer.files); } });
  document.addEventListener('change', (e) => {
    if (e.target.name === 'it-file') { state.selected = e.target.value; renderPreview(); }
    if (e.target.matches('[data-it-preset]')) { const [w, h] = e.target.value.split('x'); $('[name=it-width]').value = w || ''; $('[name=it-height]').value = h || ''; }
  });
  document.addEventListener('click', async (e) => {
    const remove = e.target.closest('[data-remove]');
    if (remove) { state.files = state.files.filter((f) => f.id !== remove.dataset.remove); if (state.selected === remove.dataset.remove) state.selected = state.files[0]?.id ?? null; render(); }
    if (e.target.closest('[data-it-samples]')) {
      // Rasterize the vector scenes to PNG so file sizes behave like real photos (megabytes in, kilobytes out).
      const files = await Promise.all(samples.map(async ([name, svg]) => {
        const img = new Image();
        const url = URL.createObjectURL(toBlob(svg));
        await new Promise((res) => { img.onload = res; img.src = url; });
        const canvas = document.createElement('canvas');
        canvas.width = 2400;
        canvas.height = 1600;
        canvas.getContext('2d').drawImage(img, 0, 0, 2400, 1600);
        const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
        return new File([blob], name.replace('.svg', '.png'), { type: 'image/png' });
      }));
      await addFiles(files);
    }
    if (e.target.closest('[data-it-clear]')) { state.files = []; state.selected = null; render(); }
    if (e.target.closest('[data-it-zip]')) {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(await zip(state.files.filter((f) => f.status === 'done')));
      link.download = 'zoldoria-images.zip';
      link.click();
      Z.toast({ title: 'ZIP downloaded', body: `${state.files.filter((f) => f.status === 'done').length} files packed on this device.` });
    }
  });
  els.apply.addEventListener('click', applyAll);
  els.tabs.addEventListener('click', (e) => { const tab = e.target.closest('[role=tab]'); if (tab) { state.tab = tab.dataset.tab; const label = { resize: 'Apply resize', convert: 'Convert files', compress: 'Compress files' }[state.tab]; $('[data-it-apply] > span:last-child').textContent = label; } });
  $('[data-it-quality]').addEventListener('input', (e) => ($('[data-it-quality-out]').textContent = `${e.target.value}%`));
  render();
})();
