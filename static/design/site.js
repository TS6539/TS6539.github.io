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
