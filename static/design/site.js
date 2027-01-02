/* Tianshi Hao, website design, January 2027. Plain JavaScript, no library, no build step. */
(() => {
const HERE = document.currentScript.src.replace(/[^/]*$/, ''), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = (q, el = document) => [...el.querySelectorAll(q)], one = (q, el = document) => el.querySelector(q);
const waiting = {}, load = (file) => waiting[file] = waiting[file] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = HERE + file; s.onload = ok; s.onerror = no; document.head.append(s); });

/* ---- the sounds: the name, and one word for each season ---- */
let audio, sounds = {};
async function sound(key) {
  const A = window.AudioContext || window.webkitAudioContext; audio = audio || new A(); if (audio.state === 'suspended') audio.resume();
  await load('voice-data.js');
  return sounds[key] = sounds[key] || audio.decodeAudioData(Uint8Array.from(atob(TH_VOICE[key]), (c) => c.charCodeAt(0)).buffer);
}
function browserVoice(text) { if (!window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; u.rate = 0.7; speechSynthesis.cancel(); speechSynthesis.speak(u); }

/* ---- the name writes itself once, and again each time you ask to hear it ---- */
const AT = { all: [['s0', 0.2], ['s1', 1.05], ['s2', 2.0], ['full', 3.2]], one0: [['s0', 0.12]], one1: [['s1', 0.05]], one2: [['s2', 0.05]] };
const LONG = { all: 4900, intro: 3000, one0: 1300, one1: 1050, one2: 1400 };
all('.nm').forEach((el) => {
  let timer, live = [], turn = 0;
  const show = (play) => { clearTimeout(timer); el.className = 'nm'; timer = setTimeout(() => { el.className = 'nm go ' + play; timer = setTimeout(() => { el.className = 'nm'; }, LONG[play]); }, 40); };
  if (el.closest('.cover-b') && !calm && window.IntersectionObserver) { // it waits until you scroll to it
    el.className = 'nm wait'; const eye = new IntersectionObserver((seen) => { if (seen.some((e) => e.isIntersecting)) { eye.disconnect(); if (el.className === 'nm wait') show('intro'); } }, { threshold: 0.6 }); eye.observe(el);
  }
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-say]'); if (!b) return; const play = b.dataset.say, mine = ++turn; let clips = null;
    try { clips = await Promise.all(AT[play].map(([k]) => sound(k))); } catch (err) {}
    if (mine !== turn) return;
    live.forEach((n) => { try { n.stop(); } catch (err) {} }); live = []; show(play); dispatchEvent(new CustomEvent('name-said', { detail: play }));
    if (clips) { const t = audio.currentTime + 0.05; live = AT[play].map(([, at], i) => { const n = audio.createBufferSource(); n.buffer = clips[i]; n.connect(audio.destination); n.start(t + at); return n; }); }
    else browserVoice({ all: '郝天时', one0: '郝', one1: '天', one2: '时' }[play]);
  });
});
all('[data-word]').forEach((el) => {
  let timer; el.addEventListener('click', async () => {
    clearTimeout(timer); el.classList.remove('on'); timer = setTimeout(() => { el.classList.add('on'); timer = setTimeout(() => el.classList.remove('on'), 1600); }, 40);
    try { const n = (await sound(el.dataset.word), audio.createBufferSource()); n.buffer = await sound(el.dataset.word); n.connect(audio.destination); n.start(audio.currentTime + 0.2); } catch (err) { browserVoice(el.dataset.char); }
  });
});

/* ---- the portrait, drawn with ruled lines for the exact size of this screen ---- */
const PW = 500, PH = 690, INKS = { white: { ink: '#F3F6FF', dark: false }, blue: { ink: '#2149B4', dark: true } };
class Portrait {
  constructor(box) { this.cv = one('canvas', box); this.opts = { ink: box.dataset.ink || 'white', ground: box.dataset.ground || '', pitch: box.dataset.pitch, fade: box.dataset.fade }; }
  async start() {
    await load('portrait-data.js'); const pic = new Image(); pic.src = TH_PORTRAIT; await pic.decode();
    const c = document.createElement('canvas'); c.width = PW; c.height = PH; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(pic, 0, 0, PW, PH); const d = g.getImageData(0, 0, PW, PH).data;
    this.t = new Float32Array(PW * PH); this.a = new Float32Array(PW * PH); for (let i = 0; i < PW * PH; i++) { this.t[i] = d[i * 4] / 255; this.a[i] = d[i * 4 + 3] / 255; }
    this.soft(); this.pic = pic; this.k = calm ? 1 : 0.1; this.plan(); this.paint(this.k);
    if (!calm) { const eye = new IntersectionObserver((seen) => { if (seen.some((e) => e.isIntersecting)) { eye.disconnect(); this.grow(); } }, { threshold: 0.25 }); eye.observe(this.cv.parentElement); } // it grows when you reach it
    new ResizeObserver(() => { this.plan(); this.paint(this.k); }).observe(this.cv.parentElement);
    addEventListener('name-said', (e) => this.ripple(e.detail));
  }
  soft() { // a blurred copy of the figure; the lines bend a little over it, like lines over a relief
    const r = 12, w = PW, h = PH, s = new Float32Array(w * h), o = new Float32Array(w * h); for (let i = 0; i < w * h; i++) s[i] = this.a[i] * (0.35 + 0.65 * this.t[i]);
    const pass = (A, B, n, m, sn, sm) => { for (let j = 0; j < m; j++) { let q = 0; for (let i = -r; i <= r; i++) q += A[Math.min(n - 1, Math.max(0, i)) * sn + j * sm]; for (let i = 0; i < n; i++) { B[i * sn + j * sm] = q / (2 * r + 1); q += A[Math.min(n - 1, i + r + 1) * sn + j * sm] - A[Math.max(0, i - r) * sn + j * sm]; } } };
    pass(s, o, w, h, 1, w); pass(o, s, h, w, w, 1); pass(s, o, w, h, 1, w); pass(o, s, h, w, w, 1); this.b = s;
  }
  at(A, x, y) { if (x < 0 || y < 0 || x > PW - 2 || y > PH - 2) return 0; const i = x | 0, j = y | 0, u = x - i, v = y - j, k = j * PW + i; return (A[k] * (1 - u) + A[k + 1] * u) * (1 - v) + (A[k + PW] * (1 - u) + A[k + PW + 1] * u) * v; }
  snap() { // the drawing sits exactly on the pixels of the screen, so no line is blurred
    const c = this.cv, b = c.parentElement.getBoundingClientRect(), d = devicePixelRatio || 1, on = (v) => Math.round(v * d) / d, x = b.left + scrollX, y = b.top + scrollY, w = on(b.width), h = on(b.height);
    c.style.left = on(x) - x + 'px'; c.style.top = on(y) - y + 'px'; c.style.width = w + 'px'; c.style.height = h + 'px'; return [w, h];
  }
  plan() { // where every line runs and how thick it is, for the size on this screen
    const c = this.cv; if (!c) return; const [W, H] = this.snap(), r = Math.min(3, devicePixelRatio || 1); if (!W || !H) return;
    c.width = Math.max(1, Math.round(W * r)); c.height = Math.max(1, Math.round(H * r)); const s = W / PW, want = +(this.opts.pitch || 3) * Math.min(1, Math.max(0.62, W / 620)), p = r < 0.9 ? want : Math.max(2, Math.round(want * r)) / r, step = 2, n = Math.floor(W / step) + 1, dark = INKS[this.opts.ink || 'white'].dark, fade = +(this.opts.fade ?? 0);
    this.r = r; this.W = W; this.H = H; this.lines = [];
    for (let y0 = p / 2; y0 < H + p; y0 += p) {
      const Y = new Float32Array(n), h = new Float32Array(n), l = new Float32Array(n); let any = false; 
      for (let i = 0; i < n; i++) {
        const x = i * step / s, y = y0 / s, yy = y0 - 0.5 * p * this.at(this.b, x, y), v = yy / s; const a = this.at(this.a, x, v);
        if (a < 0.17) { Y[i] = yy; continue; }
        const u = this.at(this.t, x, v - 0.2 * p / s), o = this.at(this.t, x, v - 0.38 * p / s), w = this.at(this.t, x, v + 0.2 * p / s), z = this.at(this.t, x, v + 0.38 * p / s), m = Math.min(1, a * 1.5 - 0.25) * p;
        let up = 0.6 * u + 0.4 * o, dn = 0.6 * w + 0.4 * z; if (dark) { up = 1 - up; dn = 1 - dn; } // the two edges of a line are shaped on their own, which doubles the detail
        h[i] = (0.03 + 0.43 * up) * m; l[i] = (0.03 + 0.43 * dn) * m; Y[i] = yy; any = any || h[i] > 0.02;
      }
      if (any) this.lines.push([Y, h, l, y0]);
    }
    this.step = step; this.n = n; this.bent = new Float32Array(n);
  }
  paint(k, wave) {
    const c = this.cv; if (!c || !this.lines) return; this.k = k; const g = c.getContext('2d'), { step, n } = this; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(this.r, 0, 0, this.r, 0, 0);
    if (this.opts.ground) { // the figure covers what runs behind it
      if (!this.mask) { const m = this.mask = document.createElement('canvas'); m.width = PW; m.height = PH; const q = m.getContext('2d'); q.drawImage(this.pic, 0, 0, PW, PH); q.globalCompositeOperation = 'source-in'; q.fillStyle = this.opts.ground; q.fillRect(0, 0, PW, PH); }
    }
    g.fillStyle = INKS[this.opts.ink || 'white'].ink; g.beginPath();
    for (let [Y, h, l, y0] of this.lines) {
      if (wave) { let f = (y0 * PW / this.W - 255) / 150; f = Math.min(1, Math.max(0, f)); f = f * f * (3 - 2 * f); if (f) { const Z = this.bent; for (let i = 0; i < n; i++) Z[i] = Y[i] + wave[i] * f; Y = Z; } } // the face stays still
      let i = 0; while (i < n) {
        while (i < n && h[i] <= 0.02) i++; if (i >= n) break; let e = i; while (e < n && h[e] > 0.02) e++;
        g.moveTo((i - 0.6) * step, Y[i]); for (let j = i; j < e; j++) g.lineTo(j * step, Y[j] - h[j] * k); g.lineTo((e - 0.4) * step, Y[e - 1]); for (let j = e - 1; j >= i; j--) g.lineTo(j * step, Y[j] + l[j] * k); g.closePath(); i = e;
      }
    }
    g.fill(); const tall = PH * this.W / PW;
    if (this.mask) { g.globalCompositeOperation = 'destination-over'; g.drawImage(this.mask, 0, 0, this.W, tall); }
    if (+this.opts.fade) { const f = g.createLinearGradient(0, this.H * (1 - +this.opts.fade), 0, this.H); f.addColorStop(0, '#000'); f.addColorStop(1, '#0000'); g.globalCompositeOperation = 'destination-in'; g.fillStyle = f; g.fillRect(0, 0, this.W, this.H); }
    g.globalCompositeOperation = 'source-over';
  }
  grow() { // once, when the page opens: thin ruled lines swell into the portrait
    const t0 = performance.now(), go = (now) => { const u = Math.min(1, Math.max(0, (now - t0 - 150) / 1500)), e = 1 - Math.pow(1 - u, 3); this.paint(0.1 + 0.9 * e); if (u < 1) this.frame = requestAnimationFrame(go); };
    this.frame = requestAnimationFrame(go);
  }
  ripple(play) { // the sound of the name runs through the jacket: a low tone is a long wave, a high tone a short one
    if (!this.lines || matchMedia('(prefers-reduced-motion: reduce)').matches) return; cancelAnimationFrame(this.frame);
    const S = { all: [[0.24, 0.55, 150, 150], [1.1, 0.55, 56, 56], [2.05, 0.6, 130, 60], [3.24, 0.3, 150, 150], [3.58, 0.3, 56, 56], [3.92, 0.42, 130, 60]], one0: [[0.16, 0.55, 150, 150]], one1: [[0.1, 0.55, 56, 56]], one2: [[0.1, 0.6, 130, 60]] }[play]; if (!S) return;
    const end = S[S.length - 1][0] + S[S.length - 1][1] + 0.9, t0 = performance.now(), k = Math.min(1.3, this.W / 620);
    const go = (now) => {
      const t = (now - t0) / 1000, d = new Float32Array(this.n);
      for (let i = 0; i < this.n; i++) { const X = i * this.step / k; for (const [at, dur, l0, l1] of S) { const q = (t - at - X / 1500) / (dur + 0.25); if (q > 0 && q < 1) d[i] += k * Math.pow(Math.sin(Math.PI * q), 1.5) * (l0 > 100 ? 9 : 6) * Math.sin(2 * Math.PI * (X / (l0 + (l1 - l0) * q) - t * 2.6)); } }
      this.paint(1, t < end ? d : null); if (t < end) this.frame = requestAnimationFrame(go);
    };
    this.frame = requestAnimationFrame(go);
  }
}
all('[data-portrait]').forEach((box) => new Portrait(box).start().catch(() => box.classList.add('pt-plain')));

/* ---- the menu ---- */
all('[data-menu]').forEach((menu) => {
  const sheet = one('.m-sheet', menu), button = one('.m-btn', menu), word = one('.m-btn span', menu), page = document.documentElement; let last = scrollY, until = 0;
  const set = (open, back = true) => {
    sheet.hidden = !open; menu.classList.toggle('m-open', open); menu.classList.remove('m-away'); button.setAttribute('aria-expanded', open); word.textContent = open ? word.dataset.close : word.dataset.open; page.style.overflow = open ? 'hidden' : '';
    if (open) one('a', sheet).focus({ preventScroll: true }); else if (back) button.focus({ preventScroll: true });
  };
  button.addEventListener('click', () => set(sheet.hidden));
  one('.m-list', menu).addEventListener('click', (e) => { if (e.target.closest('a')) { until = Date.now() + 1200; set(false, false); } });
  menu.addEventListener('keydown', (e) => {
    if (sheet.hidden) return; if (e.key === 'Escape') return set(false);
    if (e.key === 'Tab') { const f = [...all('a', sheet), button], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  addEventListener('scroll', () => { // steps aside while you read down, comes back when you scroll up
    const y = scrollY, moved = y - last, start = (one('.greet')?.offsetHeight || 0) + 90; if (y > start && Math.abs(moved) < 8) return; last = y;
    if (sheet.hidden) menu.classList.toggle('m-away', y > start && moved > 0 && Date.now() > until);
  }, { passive: true });
});

/* ---- seasons: "everyday" or "new-year" on <body data-season> ---- */
all('[data-season-switch]').forEach((b) => b.addEventListener('click', () => {
  const on = document.body.dataset.season !== 'new-year'; document.body.dataset.season = on ? 'new-year' : 'everyday'; all('.season').forEach((x) => x.setAttribute('aria-pressed', on)); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
}));
all('.season').forEach((x) => x.setAttribute('aria-pressed', document.body.dataset.season === 'new-year'));

/* ---- the map: years, and a start at Hiroshima on a phone ---- */
const COUNTS = { 2024: { works: 11, places: 9, lands: 8 }, 2025: { works: 57, places: 44, lands: 22 }, 2026: { works: 113, places: 93, lands: 36 } };
const world = one('[data-world]'); let tour;
if (world) {
  const map = world.firstElementChild, year = (y) => { map.className = 'world y' + y; all('[data-year]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.year === y)); all('[data-n]').forEach((n) => { n.textContent = COUNTS[y][n.dataset.n]; }); };
  if (map.offsetWidth > world.clientWidth + 4) world.scrollLeft = map.offsetWidth * 0.4457 - world.clientWidth * 0.5;
  all('[data-year]').forEach((b) => b.addEventListener('click', () => { clearTimeout(tour); one('.cites').setAttribute('aria-live', 'polite'); year(+b.dataset.year); }));
  const growth = one('[data-growth]');
  if (!calm && window.IntersectionObserver) {
    document.body.classList.add('moving');
    const eye = new IntersectionObserver((seen) => seen.forEach((e) => {
      if (!e.isIntersecting) return; eye.unobserve(e.target); e.target.classList.add('seen');
      if (e.target === world) { const step = (y) => { year(y); if (y < 2026) tour = setTimeout(() => step(y + 1), 1500); }; step(2024); }
    }), { threshold: 0.25 });
    eye.observe(growth); eye.observe(world);
  }
}

/* ---- charts that show one group at a time ---- */
all('[data-focus]').forEach((box) => all('[data-focus-to]', box).forEach((b) => b.addEventListener('click', () => {
  const to = b.dataset.focusTo, now = box.dataset.focus === to && !b.classList.contains('tog') ? 'both' : to; box.dataset.focus = now;
  all('[data-focus-to]', box).forEach((x) => x.setAttribute('aria-pressed', x.dataset.focusTo === now));
})));

/* ---- the list of publications ---- */
const picks = all('.pick[data-line]');
if (picks.length) {
  const works = all('[data-work]'), groups = all('[data-group]'), head = one('[data-heading]'), clear = one('[data-clear]'), older = one('[data-older]'); let line = null, open = false;
  const show = () => {
    picks.forEach((p) => p.setAttribute('aria-pressed', p.dataset.line === line)); picks[0].parentElement.classList.toggle('picked', line !== null);
    works.forEach((w) => { w.hidden = line !== null && w.dataset.work !== line; });
    groups.forEach((g) => { g.hidden = !all('[data-work]', g).some((w) => !w.hidden) || (line === null && !open && 'old' in g.dataset); });
    const n = works.filter((w) => !w.hidden && !w.closest('[data-group]').hidden).length; clear.hidden = line === null; older.hidden = open || line !== null;
    head.textContent = line !== null ? one('span', picks[line]).firstChild.textContent.trim() + ', ' + n + ' works' : open ? 'All ' + n + ' works' : 'The latest ' + n + ' works';
  };
  picks.forEach((p) => p.addEventListener('click', () => { line = line === p.dataset.line ? null : p.dataset.line; show(); }));
  clear.addEventListener('click', () => { line = null; show(); }); older.addEventListener('click', () => { open = true; show(); });
}

/* ---- copy buttons ---- */
all('[data-copy]').forEach((b) => b.addEventListener('click', () => {
  const say = one('span', b), done = (t) => { say.textContent = t; };
  try { navigator.clipboard.writeText(one(b.dataset.copy).textContent).then(() => done(b.dataset.done), () => done(b.dataset.fail)); } catch (e) { done(b.dataset.fail); }
}));
})();
