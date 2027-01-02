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
const world = one('[data-world]');
if (world) {
  const map = world.firstElementChild, svg = one('svg', map), NS = 'http://www.w3.org/2000/svg', flies = all('.fly', svg), spots = all('.spot', svg), at = one('[data-map-at]'), play = one('[data-map-play]');
  let turn = 0, live = [];
  const say = (n) => all('[data-n]').forEach((x) => { x.textContent = Math.round(n[x.dataset.n]); });
  const press = (y) => all('[data-year]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.year === y));
  const halt = () => { turn++; live.forEach((a) => a.cancel()); live = []; all('.run-line,.ring', svg).forEach((n) => n.remove()); [...flies, ...spots].forEach((n) => n.classList.remove('out')); map.classList.remove('play'); at.classList.remove('on'); play.classList.remove('on'); one('span', play).textContent = play.dataset.play; };
  const year = (y) => { halt(); map.className = 'world y' + y; press(y); say(COUNTS[y]); };
  if (map.offsetWidth > world.clientWidth + 4) world.scrollLeft = map.offsetWidth * 0.4457 - world.clientWidth * 0.5;
  all('[data-year]').forEach((b) => b.addEventListener('click', () => { one('.cites').setAttribute('aria-live', 'polite'); year(+b.dataset.year); }));

  /* one line after another leaves Hiroshima: by year, and from near to far inside a year */
  const yearOf = (g) => 2000 + +g.getAttribute('class').match(/p(\d\d)/)[1], dot = (g) => { const c = one('circle', g); return [+c.getAttribute('cx'), +c.getAttribute('cy')]; };
  const trips = spots.map((g, i) => { const [x, y] = dot(g); return { g, f: flies[i], y: yearOf(g), x, v: y, far: Math.hypot(x - 641.8, y - 193.1), land: one('title', g).textContent }; }).sort((a, b) => a.y - b.y || a.far - b.far);
  const make = (tag, cls, set) => { const n = document.createElementNS(NS, tag); n.setAttribute('class', cls); for (const k in set) n.setAttribute(k, set[k]); return n; };
  const ring = (x, y, r, ms, delay) => { const c = make('circle', 'ring', { cx: x, cy: y, r }); c.style.opacity = 0; svg.append(c); live.push(c.animate([{ opacity: 0.95, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(1)' }], { duration: ms, delay, easing: 'ease-out' })); c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center'; };
  const go = () => {
    halt(); const me = turn, t0 = performance.now() + 250; map.className = 'world y2026 play'; play.classList.add('on'); one('span', play).textContent = play.dataset.stop; at.classList.add('on');
    let t = 0, last = 0; const plan = trips.map((p) => { if (p.y !== last) { t += last ? 900 : 0; last = p.y; } const o = { ...p, t }; t += p.y === 2024 ? 330 : 190; return o; }), group = {};
    plan.forEach((p) => { (group[p.y] = group[p.y] || []).push(p); });
    [2024, 2025, 2026].forEach((y) => ring(641.8, 193.1, 60, 1300, 250 + group[y][0].t - 120));
    plan.forEach((p) => { // a bright head runs along the line, and the light comes on when it arrives
      const ms = 620 + p.far * 0.9, d = 250 + p.t, ease = 'cubic-bezier(.35,.1,.35,1)'; p.land_at = p.t + ms;
      p.f.setAttribute('pathLength', 1); const run = p.f.cloneNode(); run.setAttribute('class', 'run-line'); run.removeAttribute('opacity'); run.style.opacity = 0; p.f.after(run);
      live.push(p.f.animate([{ opacity: 1, strokeDasharray: '1 1', strokeDashoffset: 1 }, { opacity: 1, strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: ms, delay: d, easing: ease, fill: 'forwards' }));
      live.push(run.animate([{ opacity: 1, strokeDasharray: '.07 2', strokeDashoffset: 0.07 }, { opacity: 1, offset: 0.9 }, { opacity: 0, strokeDasharray: '.07 2', strokeDashoffset: -0.97 }], { duration: ms, delay: d, easing: ease }));
      p.g.style.transformBox = 'fill-box'; p.g.style.transformOrigin = 'center';
      live.push(p.g.animate([{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.7)', offset: 0.45 }, { opacity: 1, transform: 'none' }], { duration: 520, delay: d + ms * 0.9, fill: 'forwards' }));
      ring(p.x, p.v, 24, 900, d + ms * 0.9);
    });
    const end = Math.max(...plan.map((p) => p.land_at)) + 500, zero = { works: 0, places: 0, lands: 0 }, [b, s] = at.children; let shown = 0;
    const step = (now) => {
      if (turn !== me) return; const ms = now - t0, here = plan.filter((p) => p.land_at <= ms), cur = plan.filter((p) => p.t <= ms).pop() || plan[0], y = cur.y, from = COUNTS[y - 1] || zero, k = group[y].filter((p) => p.land_at <= ms).length / group[y].length, n = {};
      for (const q in zero) n[q] = from[q] + (COUNTS[y][q] - from[q]) * k; say(n); if (shown !== y) { shown = y; press(y); b.textContent = y; } s.textContent = here.length ? here.reduce((a, c) => (c.land_at > a.land_at ? c : a)).land : '';
      if (ms < end) requestAnimationFrame(step); else year(2026);
    };
    requestAnimationFrame(step);
  };
  play.addEventListener('click', () => { if (play.classList.contains('on')) year(2026); else go(); });
  if (calm) play.hidden = true;

  /* point at a light to see its country and its line */
  const pick = (g) => { const i = spots.indexOf(g); map.classList.toggle('pick', i >= 0); all('.lit', svg).forEach((n) => n.classList.remove('lit')); at.classList.toggle('on', i >= 0); if (i < 0) return; const land = one('title', g).textContent; spots.forEach((h, k) => { if (one('title', h).textContent === land && getComputedStyle(h).opacity > 0) { h.classList.add('lit'); flies[k].classList.add('lit'); } }); at.children[0].textContent = ''; at.children[1].textContent = land; };
  svg.addEventListener('pointerover', (e) => { if (!map.classList.contains('play')) pick(e.target.closest('.spot')); }); svg.addEventListener('pointerleave', () => { if (!map.classList.contains('play')) pick(null); });

  const growth = one('[data-growth]');
  if (!calm && window.IntersectionObserver) {
    document.body.classList.add('moving');
    const eye = new IntersectionObserver((seen) => seen.forEach((e) => { if (!e.isIntersecting) return; eye.unobserve(e.target); e.target.classList.add('seen'); if (e.target === world) go(); }), { threshold: 0.25 });
    eye.observe(growth); eye.observe(world);
  }
}

/* ---- charts that show one group at a time ---- */
all('[data-focus]').forEach((box) => all('[data-focus-to]', box).forEach((b) => b.addEventListener('click', () => {
  const to = b.dataset.focusTo, now = box.dataset.focus === to && !b.classList.contains('tog') ? 'both' : to; box.dataset.focus = now;
  all('[data-focus-to]', box).forEach((x) => x.setAttribute('aria-pressed', x.dataset.focusTo === now));
})));

/* ---- publications: the numbers count up, and the works appear year by year ---- */
const playTimeline = (box, out) => {
  const wide = box.querySelector('.tl'), tall = box.querySelector('.tlv');
  box.classList.remove('run'); box.eye?.disconnect();
  if (!wide.offsetWidth) { // on a phone the years run down the page, and each one fills in when you reach it
    box.classList.add('wait'); const rows = tall.querySelectorAll('.tv-y'); rows.forEach((r) => r.classList.remove('seen'));
    box.eye = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { box.eye.unobserve(e.target); e.target.classList.add('seen'); } }), { rootMargin: '0px 0px -12% 0px' }); rows.forEach((r) => box.eye.observe(r)); return;
  }
  const T = 8000, due = [...wide.querySelectorAll('[data-d]')].map((e) => e.dataset.d * 1000), inside = wide.firstElementChild, me = box.turn = (box.turn || 0) + 1, t0 = performance.now(); let hand = false;
  ['pointerdown', 'wheel', 'touchstart'].forEach((k) => wide.addEventListener(k, () => { hand = true; }, { once: true, passive: true })); // once you move it yourself, it stops following the years
  box.classList.remove('wait'); void box.offsetWidth; box.classList.add('run');
  const step = (now) => {
    if (box.turn !== me || !box.isConnected) return; const t = now - t0, room = inside.offsetWidth - wide.clientWidth;
    out.textContent = due.filter((d) => d <= t).length; if (room > 4 && !hand) wide.scrollLeft = Math.max(0, Math.min(room, inside.offsetWidth * t / T - wide.clientWidth * 0.62));
    if (t < T + 900) requestAnimationFrame(step); else box.classList.remove('run');
  };
  requestAnimationFrame(step);
};
const countUp = (box) => box.querySelectorAll('[data-to]').forEach((el) => {
  const to = +el.dataset.to, t0 = performance.now(), step = (now) => { const k = Math.min(1, Math.max(0, now - t0) / 1600); el.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
});
const line40 = one('[data-timeline]'), counted = one('[data-tl-count]');
if (line40) {
  one('[data-replay]').addEventListener('click', () => playTimeline(line40, counted));
  if (!calm && window.IntersectionObserver) {
    line40.classList.add('wait');
    const eye = new IntersectionObserver((seen) => seen.forEach((e) => { if (!e.isIntersecting) return; eye.unobserve(e.target); if (e.target === line40) playTimeline(line40, counted); else countUp(e.target); }), { threshold: 0.08 });
    eye.observe(line40); eye.observe(one('[data-stats]'));
  }
}

/* ---- the list of publications: one line of research, or journal articles only ---- */
const picks = all('[data-line]');
if (picks.length) {
  const lanes = all('[data-lane]'), works = all('[data-work]'), head = one('[data-heading]'), journals = one('[data-journals]'); let line = null, only = false;
  const show = () => {
    picks.forEach((p) => p.setAttribute('aria-pressed', p.dataset.line === line)); journals.setAttribute('aria-pressed', only);
    works.forEach((w) => { w.hidden = only && !('journal' in w.dataset); });
    lanes.forEach((l) => { l.hidden = (line !== null && l.dataset.lane !== line) || !all('[data-work]', l).some((w) => !w.hidden); if (line !== null || only) l.classList.add('open'); });
    const n = works.filter((w) => !w.hidden && !w.closest('[data-lane]').hidden).length; head.textContent = n + (only ? (n === 1 ? ' journal article' : ' journal articles') : ' works');
  };
  picks.forEach((p) => p.addEventListener('click', () => { line = line === p.dataset.line ? null : p.dataset.line; show(); }));
  journals.addEventListener('click', () => { only = !only; show(); });
  all('[data-more]').forEach((b) => b.addEventListener('click', () => { const l = b.closest('[data-lane]'); l.classList.add('open'); one('.wc:nth-child(5) h4 a', l).focus(); }));
  addEventListener('hashchange', () => { if (lanes.some((l) => '#' + l.id === location.hash && l.hidden)) { line = null; only = false; show(); one(location.hash).scrollIntoView(); } });
}

/* ---- a cover opens the summary of its work; the texts are in summaries.js ---- */
const openSummary = (d, page, from, lang) => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement, tip = [-1.1, 0.7, -0.5, 1.2, -0.8, 0.9, -1.3, 0.5];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const pic = ([src, w, h], alt) => { const i = el('img'); i.src = src; i.width = w; i.height = h; i.alt = alt; return i; };
  const press = (cls, label) => { const b = el('button', cls); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; };
  const words = { en: ['Close', 'Read the paper', 'More about this work', 'First page', 'Close picture'], zh: ['关闭', '阅读论文', '了解这项研究', '论文首页', '关闭图片'], ja: ['閉じる', '論文を読む', 'この研究について', '論文の1ページ目', '画像を閉じる'] };
  const box = el('dialog', 'sum'), inside = el('div', 'sum-in'), top = el('div', 'sum-top'), close = press('sum-x'), title = el('h2', '', d.title), by = el('p', 'sum-by'), body = el('div', 'sum-body'), side = el('div', 'sum-side'), sheet = press('sum-page'), go = el('div', 'sum-go'), main = el('div', 'sum-main');
  box.style.setProperty('--c', d.hue); title.id = 'sum-title'; box.setAttribute('aria-labelledby', 'sum-title');
  close.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 4L16 16M16 4L4 16"></path></svg>';
  by.append(d.by[0], el('b', '', 'Tianshi Hao'), d.by[1] + ' (' + d.year + '). ', el('i', '', d.venue), d.pages);
  const zoom = (p, text, say) => {
    const z = el('dialog', 'sum-zoom'), row = el('div'), b = press('', ''); b.textContent = say; z.setAttribute('aria-label', text); row.append(el('span', '', text), b); z.append(pic(p, text), row);
    z.addEventListener('click', () => z.close()); z.addEventListener('close', () => z.remove()); document.body.append(z); z.showModal(); b.focus({ preventScroll: true }); z.scrollTop = 0;
  };
  const fill = (l) => {
    const t = d[l], w = words[l]; box.lang = { en: 'en', zh: 'zh-Hans', ja: 'ja' }[l]; close.setAttribute('aria-label', w[0]); main.textContent = ''; go.textContent = '';
    const tags = el('ul', 'sum-tags'), slips = el('div', 'sum-slips'), find = el('p', 'sum-find'); let k = 0;
    t.tags.forEach(([name, n]) => { const li = el('li', '', name); li.append(el('b', '', n)); tags.append(li); });
    t.slips.forEach((col) => { const ul = el('ul'); col.forEach((s) => { const li = el('li', s.endsWith('!') ? 'hi' : '', s.replace(/!$/, '')); li.style.setProperty('--r', tip[k++ % 8] + 'deg'); ul.append(li); }); slips.append(ul); });
    find.append(el('strong', '', t.find), el('span', '', t.note)); main.append(el('h3', '', t.head), tags, slips, find);
    if (d.figs.length) { const row = el('div', 'sum-figs'); row.style.setProperty('--n', Math.max(3, d.figs.length)); d.figs.forEach((f, i) => { const fig = el('figure'), b = press('', t.figs[i]); b.append(pic(f, '')); b.addEventListener('click', () => zoom(f, t.figs[i], w[4])); fig.append(b, el('figcaption', '', t.figs[i])); row.append(fig); }); main.append(row); }
    sheet.setAttribute('aria-label', w[3]); sheet.onclick = () => zoom(d.page, d.title, w[4]);
    const link = (href, text) => { const a = el('a', '', text); a.href = href; go.append(a); }; if (d.doi) link('https://doi.org/' + d.doi, w[1]); link(page, w[2]);
  };
  const langs = ['en', 'zh', 'ja'].filter((l) => d[l]); lang = langs.includes(lang) ? lang : 'en';
  if (langs.length > 1) { // shows by itself once a summary has Chinese or Japanese text
    box.classList.add('has-lang'); const row = el('div', 'sum-lang'); langs.forEach((l) => { const b = press('', ''); b.textContent = { en: 'EN', zh: '中文', ja: '日本語' }[l]; b.setAttribute('aria-pressed', l === lang); b.addEventListener('click', () => { [...row.children].forEach((x) => x.setAttribute('aria-pressed', x === b)); fill(l); fly(0); }); row.append(b); }); top.append(row);
  }
  sheet.append(pic(d.page, '')); side.append(sheet, go); top.append(close); body.append(side, main); inside.append(title, by, body); box.append(top, inside); fill(lang);
  const put = (n, frames, ms, wait) => n.animate(frames, { duration: ms, delay: wait, easing: 'cubic-bezier(.2,.85,.25,1)', fill: 'backwards' });
  const fly = (wait) => { // every slip comes out of the first page
    if (calm) return; const p = sheet.getBoundingClientRect(), all = [...main.querySelectorAll('.sum-tags li, .sum-slips li')], at = all.map((n) => n.getBoundingClientRect());
    all.forEach((n, i) => put(n, [{ transform: 'translate(' + (p.x + p.width / 2 - at[i].x - at[i].width / 2) + 'px,' + (p.y + p.height / 2 - at[i].y - at[i].height / 2) + 'px) scale(.5) rotate(' + tip[i % 8] * 9 + 'deg)', opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: 'none', opacity: 1 }], 680, wait + i * 42));
    const end = wait + all.length * 42 + 120; [...main.querySelectorAll('.sum-find, .sum-figs figure')].forEach((n, i) => put(n, [{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 460, end + i * 80));
  };
  const small = innerWidth <= 700, away = () => { const b = box.getBoundingClientRect(), f = (from.querySelector('img') || from).getBoundingClientRect(); return small || !f.width ? 'translateY(' + b.height + 'px)' : 'translate(' + (f.x + f.width / 2 - b.x - b.width / 2) + 'px,' + (f.y + f.height / 2 - b.y - b.height / 2) + 'px) scale(' + f.width / b.width + ')'; };
  let leaving = false; const leave = () => {
    if (leaving) return; leaving = true; if (calm) return box.close();
    box.animate([{ transform: 'none', opacity: 1 }, { transform: away(), opacity: small ? 1 : 0 }], { duration: 240, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).finished.then(() => box.close(), () => box.close());
  };
  close.addEventListener('click', leave); box.addEventListener('cancel', (e) => { if (e.target === box) { e.preventDefault(); leave(); } }); box.addEventListener('click', (e) => { if (e.target === box) leave(); });
  box.addEventListener('close', (e) => { if (e.target !== box) return; root.style.overflow = ''; box.remove(); from.focus({ preventScroll: true }); });
  document.body.append(box); root.style.overflow = 'hidden'; box.showModal(); close.focus({ preventScroll: true }); box.scrollTop = 0;
  if (innerHeight > 2200) { box.style.margin = '0 auto'; box.style.top = Math.max(20, from.getBoundingClientRect().top - 260) + 'px'; box.style.maxHeight = 'none'; } // on the design canvas the whole page is one tall window
  if (!calm) { const f = away(); fly(250); box.animate([{ transform: f, opacity: small ? 1 : 0 }, { opacity: 1, offset: 0.5 }, { transform: 'none', opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.2,.85,.25,1)' }); }
};
all('[data-summary]').forEach((b) => {
  const key = b.dataset.summary, ready = () => load('summaries.js').then(() => load('summaries-corrections.js')), page = '/publications/' + key + '/'; b.addEventListener('pointerenter', ready, { once: true }); b.addEventListener('focus', ready, { once: true });
  b.addEventListener('click', async () => {
    try { await ready(); } catch (e) { location.href = page; return; }
    const d = TH_SUMMARIES[key], at = ([file, w, h]) => [HERE + 'img/' + file, w, h], lang = document.documentElement.lang.slice(0, 2); if (!d) { location.href = page; return; }
    if (!document.querySelector('.sum')) openSummary({ ...d, page: at(d.page), figs: d.figs.map(at) }, page, b, lang);
  });
});

/* ---- two guest lecturers take turns; it stops when you choose one, point at it, or press pause ---- */
all('[data-guests]').forEach((box) => {
  const pics = all('.g-pics img', box), caps = all('.g-cap', box), who = all('.g-who button:not(.g-hold)', box), hold = one('.g-hold', box); let now = 0, off = calm, over = false, near = false;
  const show = (i) => { now = i; pics.forEach((p, k) => { p.classList.toggle('on', k === i); p.toggleAttribute('aria-hidden', k !== i); if (k !== i) p.setAttribute('aria-hidden', 'true'); }); caps.forEach((c, k) => c.classList.toggle('on', k === i)); who.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); };
  const stop = (v) => { off = v; hold.classList.toggle('off', v); hold.setAttribute('aria-pressed', v); };
  who.forEach((b, i) => b.addEventListener('click', () => { stop(true); show(i); })); hold.addEventListener('click', () => stop(!off));
  box.addEventListener('pointerenter', () => { over = true; }); box.addEventListener('pointerleave', () => { over = false; });
  if (window.IntersectionObserver) new IntersectionObserver((e) => { near = e[e.length - 1].isIntersecting; }, { threshold: 0.4 }).observe(box);
  if (!calm) setInterval(() => { if (!off && !over && near && !document.hidden) show((now + 1) % pics.length); }, 6000);
});

/* ---- the film loads when you press play ---- */
all('[data-film]').forEach((box) => one('button', box).addEventListener('click', () => { const f = document.createElement('iframe'); f.className = 'film-on'; f.src = box.dataset.src; f.title = box.dataset.title; f.allow = 'fullscreen; autoplay'; f.allowFullscreen = true; box.replaceChildren(f); f.focus(); }));


/* ---- copy buttons ---- */
all('[data-copy]').forEach((b) => b.addEventListener('click', () => {
  const say = one('span', b), done = (t) => { say.textContent = t; };
  try { navigator.clipboard.writeText(one(b.dataset.copy).textContent).then(() => done(b.dataset.done), () => done(b.dataset.fail)); } catch (e) { done(b.dataset.fail); }
}));
})();
