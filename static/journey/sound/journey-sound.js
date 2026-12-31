/* journey-sound.js - the sound of "Journey" (32:14).
 *
 *   JourneySound.mount(film, {base: 'sounds/', cues: 'cues.json', button: element})
 *   JourneySound.on() / off() / isOn / setVolume(0..1) / destroy() / credits
 *
 * The film leads, the sound follows: film.time and film.playing are read ten
 * times a second and are never written. No libraries, only the Web Audio API.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  LEVELS - change these by hand. All in dB unless it says otherwise. *
   * ------------------------------------------------------------------ */
  const LEVELS = {
    master: 4,             // the whole film, before the limiter
    scene: 0,              // all street and nature sounds
    single: -4,            // all single sounds (bells, trains, doors)
    duck: -3,              // scene sound while a single sound plays
    inside: -1.5,          // scenes marked "inside"
    door: 0,               // the room behind a door that opens ("doors" in cues.json)
    insideLowpass: 3500,   // Hz, low-pass for the same scenes
    doorOpen: 2800, doorShut: 400,   // Hz, low-pass on that room while the door is open and shut

    musicBusy: -9,         // music against the scene sound in a busy place
    musicQuiet: -2,        // ... and in a quiet place (nearly equal)
    musicLeastBusy: -36,   // music never falls below this in a busy place (LUFS)
    musicLeastQuiet: -31,  // ... and in a quiet place (LUFS)
    musicAlone: -25,       // music where a scene has no sound of its own (LUFS)

    fileScene: -27,        // how loud the scene files are (LUFS)
    fileMusic: -20,        // how loud the music files are (LUFS)

    // 1 = busy street, 0 = quiet nature. Decides how far the music steps back.
    busy: {
      'S01-pigeon-whistles.m4a': 0.1, 'S02-beijing-lane.m4a': 0.6, 'S03-field-poplars.m4a': 0.1,
      'S04-schoolyard.m4a': 0.7, 'S05-beijing-evening-road.m4a': 1, 'S06-snack-stall.m4a': 0.9,
      'S07-airport-hall.m4a': 0.9, 'S08-jet-cabin.m4a': 0.7, 'S09-suburb-night.m4a': 0,
      'S10-us-city-day.m4a': 0.9, 'S11-highway-car.m4a': 0.8, 'S12-pacific-pier.m4a': 0.3,
      'S13-park-fountain.m4a': 0.2, 'S14-desert-wind.m4a': 0, 'S15-new-york-street.m4a': 1,
      'S16-station-hall.m4a': 0.9, 'S17-hawaii-beach.m4a': 0.3, 'S18-japan-street-dusk.m4a': 0.6,
      'S19-rice-frogs.m4a': 0.2, 'S20-canal.m4a': 0.2, 'S21-spring-campus.m4a': 0.2,
      'S22-snow-river.m4a': 0, 'S23-inland-sea.m4a': 0.1, 'S24-coast-road-car.m4a': 0.3,
      'S25-beijing-airport.m4a': 0.9, 'S26-la-airport.m4a': 0.9, 'S27-japan-airport-station.m4a': 0.9,
      'S28-us-supermarket-inside.m4a': 0.8, 'S29-us-campus.m4a': 0.3, 'S30-beijing-exam-morning.m4a': 0.5,
      'S31-japan-shopping-street.m4a': 0.7, 'S32-beijing-road-calm.m4a': 1, 'E23-slot-machines.m4a': 0.9,
      /* BJ-B the exam morning: many people talk, so the music steps back */ 'S33-exam-parents-talk.m4a': 1, 'S34-cicadas-exam-morning.m4a': 1,
      /* JP-N the platform */ 'S35-japan-platform.m4a': 0.9
    },
    // Small corrections for one file, in dB, for example {'S10-us-city-day.m4a': -1}
    trim: {}
  };

  /* Times in seconds. */
  const TIMES = {
    sceneFade: 1.6,        // from place to place, centered on the cut
    silenceFade: 3,        // into a scene without sound; ends exactly on the cut
    whistlesAlone: 2,      // first scene: the first loop is alone this long ...
    othersOver: 4,         // ... then the others come in over this time
    musicIn: 7.9,          // the music enters here ...
    musicInOver: 5,        // ... and is fully there after this time
    musicFade: 4,          // from one part of the music to the next
    musicLevel: 3,         // how slowly the music follows the place
    resync: 1.8,           // soft change when the music is brought back into time
    pause: 0.25, play: 0.4, late: 0.8,
    overlap: 1.5,          // loop end laid over the loop start
    doorOpens: 0.8, doorShuts: 1,    // how long a door takes
    cutIn: 0.25, cutOut: 0.4         // soft ends of a single sound that plays only a part of its file
  };

  /* Files that need something special. */
  const SPECIAL = {
    // "from": second in the file at which it starts. "add": the ends are soft already, so they are laid over each other without a further fade.
    'S01-pigeon-whistles.m4a': {from: 1.2, overlap: 2, add: true},
    // "calm": [from, to, dB] in file seconds, for one moment that stands far above the rest of its file.
    'S18-japan-street-dusk.m4a': {calm: [[24.3, 25.2, -8]]},   // the wind chime, 15 dB above its street
    'S23-inland-sea.m4a': {calm: [[28.6, 30.6, -4]]},          // one big wave
    // The three pieces are 40 bars at 68 bpm and share their harmony bar by bar. Their
    // files are true circles with a 4 ms fade at each end, so only that is overlapped.
    'M1-beijing.m4a': {overlap: 0.0045, add: true},
    'M2-united-states.m4a': {overlap: 0.0045, add: true},
    'M3-japan.m4a': {overlap: 0.0045, add: true},
    // The quiet part of M4, in file seconds. Only used when the film does not run at normal speed.
    'M4-ending.m4a': {dark: [74, 89], fadeOut: [242, 252]},
    // Pieces that run once with the film, from their first to their last second.
    'M5-us-road.m4a': {fadeOut: [255, 264]},
    'M6-us-coast.m4a': {fadeOut: [238, 247]},
    'M7-new-york.m4a': {fadeOut: [66, 75]},
    'M8-leaving-america.m4a': {fadeOut: [150, 159]},
    'M9-japan-home.m4a': {fadeOut: [166, 175]}
  };
  // One clock for M1 to M3: bar 1 falls on film second 14.118. With it the parts change in
  // the same bar, and a phrase ends exactly at 1680, where M4 begins.
  const BARS = {zero: 4 * 240 / 68, period: 40 * 240 / 68};

  const LIMITS = {loops: 6, music: 2, singles: 6, loading: 2,   // files at the same time
    slow: 6, giveUp: 45};   // seconds: a slow file no longer holds up the others; a stuck one is tried again
  const SPREAD = 0.40823;  // start place of a loop = fraction(scene id * SPREAD) of its length
  const TICK = 0.1, LOOK = 0.05, SPEEDS = [0.5, 1, 2, 4];

  const CREDITS = [
    'Original music by Dot for Journey; TimGM6mb SoundFont by Tim Brechbill and David Bolton',
    '\u201cwindy_driving.wav\u201d by joedeshon (Freesound), https://freesound.org/people/joedeshon/sounds/117094/, CC BY 4.0, edited/looped/EQ/mixed.',
    'Recorded by Robin Dupuy (https://robin-dupuy.com), via Freesound (https://freesound.org/people/Robin_Dupuy/sounds/853181/), licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/); edited and looped by Dot.',
    'Bejing airport ambient sounds. by fkunze (Freesound, CC BY 4.0), edited; optional credits: triadtravelogues and Aurelon (Freesound, CC0). Original chime by Dot.',
    'japaneseairport7.mp3 and japaneseairport.mp3 by morgantj (Freesound, CC BY 4.0), edited; optional credits muse88 and Aurelon (Freesound, CC0). Original chime and beeps by Dot.',
    '\u201cSubway Door Open.wav\u201d and \u201cSubway Door Close.wav\u201d by tweeterdj, CC BY 3.0; edited and combined with original warning beeps by Dot.',
    /* BJ-B */ 'Exam morning (voices, cicadas, whistle, cheer, steps): synthesised for Journey, no recordings; voices made with the icefall/sherpa-onnx VITS model trained on AISHELL-3 (Apache License 2.0).',
    /* JP-N */ 'Platform, Japanese voice: HTS Voice \u201cMei\u201d \u00a9 2009\u20132013 Nagoya Institute of Technology, Department of Computer Science, released by MMDAgent Project Team (http://www.mmdagent.jp/), CC BY 3.0; synthesized with Open JTalk (pyopenjtalk-plus) and adapted by Dot for Journey.',
    'Platform, ambience: with \u201cGrand Central Station\u201d by gaetanh (Freesound, https://freesound.org/people/gaetanh/sounds/462427/, CC0), edited; steps, melody, doors and train are original sounds by Dot for Journey.',
    'All other sounds: CC0 recordings from Freesound and original sound design by Dot.'
  ];

  /* ---------------------------- small helpers --------------------------- */
  const db = d => Math.pow(10, d / 20);
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const mod = (a, n) => ((a % n) + n) % n;
  const mix = (a, b, x) => a + (b - a) * x;
  const rise = x => Math.sin(clamp(x, 0, 1) * Math.PI / 2);   // equal power
  const fall = x => Math.cos(clamp(x, 0, 1) * Math.PI / 2);
  const warned = {};
  function warn(key, text) {
    if (!warned[key] && window.console) { warned[key] = 1; console.warn('[journey-sound] ' + text); }
  }
  const store = {
    get(k) { try { return window.sessionStorage.getItem('journey-sound-' + k); } catch (e) { return null; } },
    set(k, v) { try { window.sessionStorage.setItem('journey-sound-' + k, v); } catch (e) { /* private mode */ } }
  };

  /* ------------------------------- state -------------------------------- */
  let film = null, opt = {}, cues = null, cuesState = '', ui = null, timer = 0, test = null;
  let isOn = false, volume = 0.8, hidden = false;
  let ctx = null, chain = null, ownSuspend = false, lastResume = -9, idleSince = 0, frozen = null, needRebuild = false;
  let take = null, dying = [], live = [], done = {};
  let cache = {}, wanted = [];
  let seen = null, ratios = [], speed = 1, candidate = 1, candidateFor = 0, lastJump = -9, stillSince = null;
  let armed = false;

  const clock = () => test ? test.clock() : performance.now() / 1000;

  /* ============================== the mix =============================== *
   *  Everything here depends only on the film second, so a jump, a pause    *
   *  or another speed can never leave the sound in a wrong state.           *
   * ====================================================================== */
  function readCues(raw) {
    const num = v => typeof v === 'number' && isFinite(v);
    const loop = l => l && typeof l.file === 'string' && num(l.level);
    const out = {
      length: num(raw.filmLength) ? raw.filmLength : 1934,
      scenes: (raw.scenes || []).filter(s => s && num(s.start) && num(s.length)).map((s, i) => ({
        start: s.start, end: s.start + s.length, place: s.place || '', inside: !!s.inside,
        id: num(s.id) ? s.id : i + 1, loops: (s.loops || []).filter(loop)
      })).sort((a, b) => a.start - b.start),
      singles: (raw.singles || []).filter(s => s && num(s.at) && loop(s)).map(s => ({
        at: s.at, file: s.file, level: s.level, what: s.what || '',
        // optional: from = first second in the file, length = seconds heard (longer than the file: it
        // repeats), muffle = low-pass in Hz for a distant sound, duck: false = the scene stays as loud
        from: num(s.from) ? s.from : 0, length: num(s.length) ? s.length : 0, muffle: num(s.muffle) ? s.muffle : 0, duck: s.duck !== false
      })).sort((a, b) => a.at - b.at),
      // a door opens at "at", stays open for "length" seconds and shuts; "file" is the room behind it
      doors: (raw.doors || []).filter(d => d && num(d.at) && loop(d)).map(d => ({
        at: d.at, file: d.file, level: d.level, length: num(d.length) ? d.length : 3, from: num(d.from) ? d.from : 0
      })),
      music: (raw.music || []).filter(m => m && typeof m.file === 'string' && num(m.start) && num(m.end)).map(m => ({
        file: m.file, start: m.start, end: m.end, repeat: m.repeat !== false
      })).sort((a, b) => a.start - b.start)
    };
    out.scenes.forEach(s => { s.music = musicLevel(s); });
    return out;
  }

  function sceneAt(t) {
    const S = cues.scenes;
    let lo = 0, hi = S.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].start <= t) lo = m; else hi = m - 1; }
    return lo;
  }

  // The time in which scene i takes over from scene i - 1.
  function cutWindow(i) {
    const cut = cues.scenes[i].start;
    if (!cues.scenes[i].loops.length) return [cut - TIMES.silenceFade, cut];
    return [cut - TIMES.sceneFade / 2, cut + TIMES.sceneFade / 2];
  }

  // Which two scenes sound at second t, and how far the change has gone (0..1).
  function blendAt(t) {
    const S = cues.scenes, i = sceneAt(t);
    if (i + 1 < S.length) { const w = cutWindow(i + 1); if (t > w[0]) return {a: i, b: i + 1, x: (t - w[0]) / (w[1] - w[0])}; }
    if (i > 0) { const w = cutWindow(i); if (t < w[1]) return {a: i - 1, b: i, x: (t - w[0]) / (w[1] - w[0])}; }
    return {a: i, b: i, x: 1};
  }

  function loopLevel(i, l, n, t) {
    const s = cues.scenes[i];
    let g = l.level * db(LEVELS.scene + (LEVELS.trim[l.file] || 0) + (s.inside ? LEVELS.inside : 0));
    if (i === 0 && n > 0) g *= rise((t - TIMES.whistlesAlone) / TIMES.othersOver);
    return g;
  }

  // file -> {gain, cutoff, scene}
  function loopsAt(t) {
    const out = {}, m = blendAt(t), fc = i => cues.scenes[i].inside ? LEVELS.insideLowpass : 20000;
    if (m.a !== m.b) cues.scenes[m.a].loops.forEach((l, n) => {
      const g = loopLevel(m.a, l, n, t) * fall(m.x);
      out[l.file] = {gain: g, cutoff: fc(m.a), scene: m.a};
    });
    cues.scenes[m.b].loops.forEach((l, n) => {
      const g = loopLevel(m.b, l, n, t) * rise(m.x), o = out[l.file];
      if (o) { o.gain = Math.sqrt(o.gain * o.gain + g * g); o.cutoff = o.cutoff * Math.pow(fc(m.b) / o.cutoff, clamp(m.x, 0, 1)); }
      else out[l.file] = {gain: g, cutoff: fc(m.b), scene: m.b};
    });
    return out;
  }

  // How loud the music is in one scene, in dB for the file.
  function musicLevel(s) {
    let p = 0, b = 0;
    s.loops.forEach(l => { const w = l.level * l.level; p += w; b += w * (LEVELS.busy[l.file] === undefined ? 0.5 : LEVELS.busy[l.file]); });
    if (!p) return LEVELS.musicAlone - LEVELS.fileMusic;
    b /= p;
    const loud = LEVELS.fileScene + 10 * Math.log10(p) + LEVELS.scene + (s.inside ? LEVELS.inside : 0);
    const least = mix(LEVELS.musicLeastQuiet, LEVELS.musicLeastBusy, b);
    return clamp(loud + mix(LEVELS.musicQuiet, LEVELS.musicBusy, b), least, LEVELS.fileScene) - LEVELS.fileMusic;
  }
  function musicLevelAt(t) {
    const S = cues.scenes, i = sceneAt(t), h = TIMES.musicLevel / 2, ease = x => x * x * (3 - 2 * x);
    let d = S[i].music;
    if (i + 1 < S.length && t > S[i + 1].start - h) d = mix(d, S[i + 1].music, ease((t - S[i + 1].start + h) / (2 * h)));
    else if (i > 0 && t < S[i].start + h) d = mix(S[i - 1].music, d, ease((t - S[i].start + h) / (2 * h)));
    return db(d);
  }

  // When part i of the music can be heard. A part that must run in time with the film
  // (repeat: false) starts on its second; the part before it is gone by then.
  function partWindow(i) {
    const P = cues.music, p = P[i], h = TIMES.musicFade / 2, next = P[i + 1];
    const w = {};
    if (i === 0) { w.in0 = TIMES.musicIn; w.in1 = TIMES.musicIn + TIMES.musicInOver; }
    else if (p.repeat) { w.in0 = p.start - h; w.in1 = p.start + h; }
    else { w.in0 = p.start; w.in1 = p.start; }
    if (!next) { w.out0 = p.end; w.out1 = p.end; }
    else if (next.repeat) { w.out0 = p.end - h; w.out1 = p.end + h; }
    else { w.out0 = p.end - 2 * h + 0.3; w.out1 = p.end + 0.3; }
    return w;
  }
  function partGain(i, t) {
    const w = partWindow(i), sharp = i > 0 && !cues.music[i].repeat;   // sharp: its own first note is the start
    if (t < w.in0 - (sharp ? 0.3 : 0) || t >= w.out1) return 0;
    let g = sharp ? 1 : rise((t - w.in0) / (w.in1 - w.in0));
    if (t > w.out0) g *= fall((t - w.out0) / (w.out1 - w.out0));
    return g;
  }
  // Where in its file part i should be at film second t.
  function partPlace(i, t) {
    const p = cues.music[i];
    return p.repeat ? mod(t - BARS.zero, BARS.period) : t - p.start;
  }

  // The scene a single sound belongs to: the one that holds most of it. When that scene
  // ends, the single sound fades with it.
  function homeEnd(s, dur) {
    let best = 0, end = Infinity;
    cues.scenes.forEach((c, i) => {
      const o = Math.min(c.end, s.at + dur) - Math.max(c.start, s.at);
      if (o > best) { best = o; end = i + 1 < cues.scenes.length ? c.end : Infinity; }
    });
    return end;
  }
  const singleLength = (s, b) => s.length || Math.max(0.1, b.b - s.from);
  function singleGain(s, end, t) {
    let g = s.level * db(LEVELS.single + (LEVELS.trim[s.file] || 0)) * fall((t - end + TIMES.sceneFade / 2) / TIMES.sceneFade);
    if (s.from) g *= rise((t - s.at) / TIMES.cutIn);
    if (s.length) g *= fall((t - s.at - s.length + TIMES.cutOut) / TIMES.cutOut);
    return g;
  }

  // How far a door is open at second t (0..1).
  const doorAt = (d, t) => rise((t - d.at) / TIMES.doorOpens) * fall((t - d.at - d.length) / TIMES.doorShuts);

  /* =========================== audio context ============================ */
  // A gain that always moves in straight lines from where it is now, so that nothing clicks.
  function Line(param, v) {
    this.p = param; this.t0 = this.t1 = ctx.currentTime; this.v0 = this.v1 = v;
    param.value = v; param.setValueAtTime(v, this.t0);
  }
  Line.prototype.at = function (t) {
    if (t >= this.t1) return this.v1;
    if (t <= this.t0) return this.v0;
    return mix(this.v0, this.v1, (t - this.t0) / (this.t1 - this.t0));
  };
  Line.prototype.to = function (v, dur) {
    const a = Math.max(ctx.currentTime + LOOK, this.t0 + 0.001);
    if (Math.abs(v - this.v1) <= 1e-5 * Math.max(1, Math.abs(v))) return;   // it is there or on its way
    const va = this.at(a);
    this.p.cancelScheduledValues(a);
    this.p.linearRampToValueAtTime(va, a);
    this.p.linearRampToValueAtTime(v, a + dur);
    this.t0 = a; this.v0 = va; this.t1 = a + dur; this.v1 = v;
  };

  function makeContext() {
    if (test) ctx = test.context;
    else {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { warn('ctx', 'this browser has no Web Audio'); return false; }
      try { ctx = new AC({latencyHint: 'balanced'}); } catch (e) { ctx = new AC(); }
    }
    // takes -> level -> limiter -> safety curve -> volume -> out
    const input = ctx.createGain(), limiter = ctx.createDynamicsCompressor(),
      after = ctx.createGain(), curve = ctx.createWaveShaper(), out = ctx.createGain();
    input.gain.value = db(LEVELS.master);
    limiter.threshold.value = -6; limiter.knee.value = 6; limiter.ratio.value = 12;
    limiter.attack.value = 0.002; limiter.release.value = 0.2;
    // Browsers make a compressor louder by a fixed amount; this takes it back.
    after.gain.value = db(-LIMITER_MAKEUP);
    // Straight up to 0.7, then bends and never passes 0.87 (-1.2 dBFS).
    const n = 4097, c = new Float32Array(n), k = 0.7, top = 0.87;
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1) * 2 - 1, a = Math.abs(x);
      c[i] = (x < 0 ? -1 : 1) * (a <= k ? a : k + (top - k) * Math.tanh((a - k) / (top - k)));
    }
    curve.curve = c;
    input.connect(limiter); limiter.connect(after); after.connect(curve); curve.connect(out); out.connect(ctx.destination);
    chain = {input: input, out: out, volume: new Line(out.gain, volumeGain())};
    if (!test) ctx.onstatechange = stateChanged;
    ownSuspend = false; frozen = null; needRebuild = false; idleSince = clock();
    return true;
  }
  const LIMITER_MAKEUP = 2.13;   // dB, measured with the settings above
  const volumeGain = () => test ? 1 : volume * volume;

  function resume() {
    if (!ctx || test || ctx.state === 'running') return;
    ownSuspend = false;
    lastResume = clock();
    try { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* waits for the next tap */ }
  }
  // Must run inside a tap, click or key press.
  function unlock() {
    if (!ctx || test) return;
    if (needRebuild) { const old = ctx; purge(); try { old.onstatechange = null; old.close(); } catch (e) { /* gone */ } makeContext(); }
    resume();
    try { // iOS wants a real sound started inside the tap
      const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate); s.connect(ctx.destination); s.start(0);
    } catch (e) { /* not needed elsewhere */ }
  }
  function stateChanged() {
    if (!ctx || !isOn) return;
    // A phone call, Siri or another app took the sound away: stop everything, wait for a tap.
    if (ctx.state !== 'running' && !ownSuspend) { purge(); arm(true); }
  }

  function arm(on) {
    if (armed === on || test) return;
    armed = on;
    ['click', 'touchend', 'pointerup', 'keydown'].forEach(n =>
      document[on ? 'addEventListener' : 'removeEventListener'](n, gesture, true));
  }
  function gesture(e) {
    if (ui && e.composedPath && e.composedPath().indexOf(ui.host) >= 0) return;   // the button looks after itself
    if (!isOn) {                                                                   // after a reload: the choice of this visit
      if (store.get('on') !== '1') { arm(false); return; }
      if (e.type === 'click' || (e.type === 'keydown' && (e.key === 'Enter' || e.key === ' '))) turnOn();
      return;
    }
    if (ctx && (ctx.state !== 'running' || needRebuild)) unlock(); else arm(false);
  }

  /* ============================== loading =============================== */
  const kindOf = f => /^M\d/.test(f) || cues.music.some(m => m.file === f) ? 'music' : cues.singles.some(s => s.file === f) ? 'single' :
    cues.scenes.some(s => s.loops.some(l => l.file === f)) ? 'loop' : 'single';   // a room that is only heard through a door
  const limitOf = {loop: 'loops', music: 'music', single: 'singles'};

  function wantedAt(t) {
    const list = [], add = f => { if (list.indexOf(f) < 0) list.push(f); }, S = cues.scenes, i = sceneAt(t);
    const far = speed > 1 ? speed : 1;
    const singles = (a, b) => cues.singles.concat(cues.doors).forEach(s => { if (s.at + Math.max(20, s.length) > a && s.at < b) add(s.file); });
    S[i].loops.forEach(l => add(l.file));
    singles(t, t + 5);
    cues.music.forEach((p, n) => { const w = partWindow(n); if (t >= w.in0 - 12 && t < w.out1) add(p.file); });
    for (let n = i + 1; n <= i + 2 && n < S.length; n++) S[n].loops.forEach(l => add(l.file));
    singles(t, t + 25);
    cues.music.forEach((p, n) => { const w = partWindow(n); if (t >= w.in0 - 40 * far && t < w.in0) add(p.file); });
    return list;
  }

  function inUse(f) { return !!take && (!!take.loops[f] || take.music.some(v => v.file === f) || take.singles.some(v => v.s.file === f) || take.doors.some(v => v.d.file === f)); }

  function room(kind) {
    const names = Object.keys(cache).filter(f => cache[f].kind === kind && cache[f].state !== 'failed');
    if (names.length < LIMITS[limitOf[kind]]) return true;
    const old = names.filter(f => cache[f].state === 'ready' && wanted.indexOf(f) < 0 && !inUse(f)).sort((a, b) => cache[a].used - cache[b].used)[0];
    if (!old) return false;
    delete cache[old];
    return true;
  }

  function pump(t) {
    const now = clock();
    wanted = wantedAt(t);
    wanted.forEach(f => { if (cache[f]) cache[f].used = now; });
    let loading = 0;
    Object.keys(cache).forEach(f => {
      const e = cache[f];
      if (e.state !== 'loading') return;
      if (now - e.began < LIMITS.slow) loading++;
      if (now - e.began > LIMITS.giveUp) { if (e.ctl) e.ctl.abort(); fail(f, e, 'no answer'); }
    });
    for (let i = 0; i < wanted.length && loading < LIMITS.loading; i++) {
      const f = wanted[i], e = cache[f];
      if (e && !(e.state === 'failed' && now > e.retry && e.tries < 4)) continue;
      const kind = kindOf(f);
      if (room(kind)) { load(f, kind, e ? e.tries : 0); loading++; }
    }
  }
  function dropUnwanted() {   // after a jump: do not finish loading what is no longer needed
    Object.keys(cache).forEach(f => {
      const e = cache[f];
      if (e.state === 'loading' && wanted.indexOf(f) < 0) { if (e.ctl) e.ctl.abort(); delete cache[f]; }
    });
  }

  function load(f, kind, tries) {
    const e = cache[f] = {state: 'loading', kind: kind, used: clock(), tries: tries + 1, began: clock(), ctl: window.AbortController ? new AbortController() : null};
    const mine = () => cache[f] === e;
    fetch(opt.base + encodeURI(f), e.ctl ? {signal: e.ctl.signal} : undefined)
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
      .then(a => { if (!mine() || !ctx) return null; return decode(a); })
      .then(b => {
        if (!b || !mine() || e.state !== 'loading') return;
        e.sound = prepare(f, kind, b); e.state = 'ready'; e.seconds = b.duration;
        e.bytes = b.length * b.numberOfChannels * 4;
      })
      .catch(x => { if (mine() && e.state === 'loading') fail(f, e, x && x.message || x); });
  }
  function fail(f, e, why) {
    e.state = 'failed'; e.retry = clock() + 5 * e.tries * e.tries;
    warn(f, f + ' could not be loaded (' + why + '), going on without it');
  }
  function decode(a) {
    return new Promise((ok, no) => {
      const p = ctx.decodeAudioData(a, ok, no || (() => {}));   // old Safari only knows the callbacks
      if (p && p.then) p.then(ok, no);
    });
  }

  // Lay the end of a loop over its beginning, inside the decoded file itself (no second
  // copy), and let the browser repeat it. The join is then exact to the sample.
  function prepare(f, kind, b) {
    const s = SPECIAL[f] || {}, sr = b.sampleRate, N = b.length;
    const repeat = kind === 'loop' || (kind === 'music' && cues.music.some(m => m.file === f && m.repeat));
    if (!repeat) return {buffer: b, a: 0, b: N / sr};
    const ch = []; for (let c = 0; c < b.numberOfChannels; c++) ch.push(b.getChannelData(c));
    (s.calm || []).forEach(m => {   // in 0.15 s down, in 1 s back
      const i0 = Math.max(0, Math.round((m[0] - 0.15) * sr)), i1 = Math.min(N, Math.round((m[1] + 1) * sr));
      for (let i = i0; i < i1; i++) {
        const t = i / sr, k = db(m[2] * clamp(Math.min((t - m[0]) / 0.15 + 1, m[1] + 1 - t), 0, 1));
        for (let c = 0; c < ch.length; c++) ch[c][i] *= k;
      }
    });
    let a = 0, z = N;
    if (s.add) {   // some decoders leave a little silence at the ends: skip it
      const most = Math.min(Math.round(0.1 * sr), N >> 2), loud = i => ch.some(x => Math.abs(x[i]) > 1e-4);
      while (a < most && !loud(a)) a++;
      while (z > N - most && !loud(z - 1)) z--;
      if (a === most) a = 0;
      if (z === N - most) z = N;
    }
    const n = Math.min(Math.round((s.overlap || TIMES.overlap) * sr), Math.floor((z - a) / 3));
    ch.forEach(x => {
      for (let i = 0; i < n; i++) {
        const k = (i + 0.5) / n;
        x[z - n + i] = s.add ? x[z - n + i] + x[a + i] : x[z - n + i] * fall(k) + x[a + i] * rise(k);
      }
    });
    return {buffer: b, a: a / sr, n: n / sr, b: z / sr, loop: true};
  }
  const roundLength = s => s.b - s.a - s.n;      // length of one round of a loop
  // Place in the loop (0 = its first second) -> second in the buffer.
  function place(s, pos) {
    if (!s.loop) return clamp(pos, 0, s.b);
    if (pos >= 0 && pos < s.b - s.a) return s.a + pos;
    return s.a + s.n + mod(pos - s.n, roundLength(s));
  }

  /* =============================== takes ================================ *
   *  A take is everything that sounds between two stops of the film. Pause, *
   *  jump, off and hidden all end the take; its sources get a stop time at  *
   *  once, so nothing can be left hanging. Then a new take begins.          *
   * ====================================================================== */
  function source(sound, when, offset, to) {
    const s = ctx.createBufferSource();
    s.buffer = sound.buffer;
    if (sound.loop) { s.loop = true; s.loopStart = sound.a + sound.n; s.loopEnd = sound.b; }
    s.connect(to);
    s.start(when, offset);
    live.push(s);
    s.onended = () => { const i = live.indexOf(s); if (i >= 0) live.splice(i, 1); try { s.disconnect(); } catch (e) { /* done */ } };
    return s;
  }

  function beginTake() {
    const node = ctx.createGain(), duck = ctx.createGain();
    duck.connect(node); node.connect(chain.input);
    take = {node: node, duckNode: duck, loops: {}, singles: [], doors: [], music: [], born: ctx.currentTime, fresh: true};
    take.gain = new Line(node.gain, 0);
    take.duck = new Line(duck.gain, 1);
    take.gain.to(1, TIMES.play - LOOK);
  }
  const takeSources = k => Object.keys(k.loops).map(f => k.loops[f].src).concat(k.singles.map(v => v.src), k.doors.map(v => v.src), k.music.map(v => v.src));

  function endTake(fade) {
    if (!take) return;
    const k = take; take = null; idleSince = clock();
    k.gain.to(0, fade - LOOK > 0.05 ? fade - LOOK : 0.05);
    const end = k.gain.t1 + 0.02;
    takeSources(k).forEach(s => { try { s.stop(end); } catch (e) { /* not started */ } });
    k.end = end; dying.push(k);
  }
  function sweep() {
    dying = dying.filter(k => { if (ctx.currentTime < k.end + 0.05) return true; k.node.disconnect(); return false; });
  }
  function purge() {   // at once, for a stopped audio clock
    if (take) { dying.push(take); take = null; idleSince = clock(); }
    dying.forEach(k => { k.node.disconnect(); takeSources(k).forEach(s => { try { s.stop(0); } catch (e) { /* fine */ } }); });
    dying = [];
    live = [];
  }

  function ready(f) { const e = cache[f]; return e && e.state === 'ready' ? e.sound : null; }

  function follow(t) {
    const k = take, now = ctx.currentTime, ahead = LOOK + TICK, tA = t + ahead * speedNow(), normal = isNormal();

    /* scene sounds */
    const want = loopsAt(tA);
    Object.keys(want).forEach(f => {
      const w = want[f];
      let v = k.loops[f];
      if (!v) {
        const s = ready(f);
        if (!s || w.gain <= 0) return;
        const c = cues.scenes[w.scene], sp = SPECIAL[f];
        const from = sp && sp.from !== undefined ? sp.from : (c.id * SPREAD % 1) * roundLength(s);
        const g = ctx.createGain(), lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.Q.value = -3.01;
        lp.connect(g); g.connect(k.duckNode);
        v = k.loops[f] = {late: !k.fresh && t > cutStart(w.scene) + 0.3, born: now};
        v.gain = new Line(g.gain, k.fresh ? w.gain : 0);
        v.cut = new Line(lp.frequency, w.cutoff);
        v.src = source(s, now + LOOK, place(s, from + t + LOOK - c.start), lp);
        v.node = g;
      }
      v.gain.to(w.gain * (v.late ? rise((now + ahead - v.born) / TIMES.late) : 1), TICK);
      v.cut.to(w.cutoff, TICK);
    });
    Object.keys(k.loops).forEach(f => {
      if (want[f] && want[f].gain > 0) return;
      const v = k.loops[f];
      v.gain.to(0, TICK); v.src.stop(v.gain.t1 + 0.02); delete k.loops[f];
    });

    /* single sounds */
    cues.singles.forEach((s, i) => {
      if (done[i] || t < s.at - 0.25 || t > s.at + 60) return;
      let v = k.singles.filter(x => x.i === i)[0];
      if (!v) {
        const b = ready(s.file);
        if (!b || !normal) return;
        const len = singleLength(s, b), left = s.at + len - t, into = t - s.at;
        if (left <= 1 && into > 0) { done[i] = 1; return; }
        const end = homeEnd(s, len), when = Math.max(now + LOOK, now + (s.at - t)), skip = Math.max(0, into + LOOK);
        if (t > end) return;
        const g = ctx.createGain(); g.connect(k.node);
        let to = g;
        if (s.muffle) { to = ctx.createBiquadFilter(); to.type = 'lowpass'; to.Q.value = -3.01; to.frequency.value = s.muffle; to.connect(g); }
        v = {i: i, s: s, home: end, start: when - (into > 0 ? skip : 0), stop: when + len - (into > 0 ? skip : 0), born: now, soft: into > 0.15};
        v.gain = new Line(g.gain, v.soft ? 0 : singleGain(s, end, t));
        const at = s.from + (into > 0 ? skip : 0), again = s.length > b.b - s.from;
        v.src = source(again ? {buffer: b.buffer, a: 0, n: 0, b: b.b, loop: true} : b, when, again ? at % b.b : at, to);
        if (s.length) v.src.stop(v.stop + 0.1);
        k.singles.push(v);
      }
      v.gain.to(singleGain(s, v.home, tA) * (v.soft ? rise((now + ahead - v.born) / 0.3) : 1), TICK);
    });
    k.singles = k.singles.filter(v => {
      const over = now >= v.stop, away = !normal || t > v.home + TIMES.sceneFade / 2;
      const drift = Math.abs((now - v.start) - (t - v.s.at)) > 0.4 && now > v.born + 0.5;
      if (!over && !away && !drift) return true;
      if (over) done[v.i] = 1;
      else { v.gain.to(0, 0.3); v.src.stop(v.gain.t1 + 0.02); done[v.i] = 1; }
      return false;
    });
    const talking = k.singles.some(v => v.s.duck && now + ahead > v.start && now < v.stop - 0.6);
    k.duck.to(talking ? db(LEVELS.duck) : 1, talking ? 0.35 : 0.8);

    /* doors: the room behind, muffled, only as long as the door is open */
    cues.doors.forEach((d, i) => {
      const end = d.at + d.length + TIMES.doorShuts;
      let v = k.doors.filter(x => x.i === i)[0];
      if (!v) {
        const s = ready(d.file);
        if (!s || !normal || t < d.at - 0.2 || t > end - 0.5) return;
        const g = ctx.createGain(), lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.Q.value = -3.01; lp.connect(g); g.connect(k.node);
        v = {i: i, d: d, born: now, late: t > d.at + 0.3, gain: new Line(g.gain, 0), cut: new Line(lp.frequency, LEVELS.doorShut)};
        v.src = source(s, now + LOOK, place(s, Math.max(0, d.from + t + LOOK - d.at)), lp);
        k.doors.push(v);
      }
      const x = normal ? doorAt(d, tA) : 0;
      v.gain.to(d.level * db(LEVELS.door + (LEVELS.trim[d.file] || 0)) * x * (v.late ? rise((now + ahead - v.born) / 0.4) : 1), normal ? TICK : 0.3);
      v.cut.to(LEVELS.doorShut * Math.pow(LEVELS.doorOpen / LEVELS.doorShut, x), TICK);
    });
    k.doors = k.doors.filter(v => {
      if (normal && t < v.d.at + v.d.length + TIMES.doorShuts) return true;
      v.src.stop(v.gain.t1 + 0.02); return false;
    });

    /* music */
    const level = musicLevelAt(tA);
    cues.music.forEach((p, i) => {
      const w = partWindow(i);
      if (t < w.in0 - 0.25 || t >= w.out1) return;
      const s = ready(p.file);
      let v = k.music.filter(x => x.i === i && !x.dies)[0];
      if (!s) return;
      if (!v) { startMusic(i, t, k.fresh || t < w.in0 + 0.3 ? 0 : TIMES.resync, null); return; }
      // Is it still in time with the film?
      const at = musicPlace(v, now);
      let off = at - partPlace(i, t);
      if (p.repeat) off = mod(off + BARS.period / 2, BARS.period) - BARS.period / 2;
      if (now < v.born + 0.2) return;
      if (normal) {
        const slack = v.free ? 0.12 : p.repeat ? 0.5 : 0.15;
        v.lost = Math.abs(off) > slack ? (v.lost || 0) + 1 : 0;
        const pause = v.free ? 0 : p.repeat ? 30 : 8;
        if (v.lost > 6 && now - (v.synced || -99) > pause) startMusic(i, t, TIMES.resync, v);
        else if (v.free && !v.lost) v.free = false;
      } else {
        v.free = true;
        if (!p.repeat) {   // keep the dark part dark and do not run out of music
          const d = (SPECIAL[p.file] || {}).dark, e = (SPECIAL[p.file] || {}).fadeOut, x = t - p.start;
          const seg = y => !d ? 0 : y < d[0] ? 0 : y < d[1] ? 1 : 2;
          const ranOut = e && at > e[0] && x < e[0];
          if ((seg(x) !== 1 && seg(at) !== seg(x) || ranOut) && now - (v.synced || -99) > 3) startMusic(i, t, TIMES.resync, v);
        }
      }
    });
    k.music = k.music.filter(v => {
      const p = cues.music[v.i], w = partWindow(v.i);
      if (t >= w.out1 || (v.dies && now > v.dies + TIMES.resync)) { v.gain.to(0, 0.05); v.src.stop(v.gain.t1 + 0.02); return false; }
      let g = partGain(v.i, tA) * level * db(LEVELS.trim[v.file] || 0);
      if (v.over) g *= rise((now + ahead - v.born) / v.over);
      if (v.dies) g *= fall((now + ahead - v.dies) / TIMES.resync);
      if (!normal && !p.repeat) g *= edges(p, tA);
      if (!v.set) { v.set = true; v.gain = new Line(v.node.gain, k.fresh && !v.over ? g : 0); }
      v.gain.to(g, TICK);
      return true;
    });
    k.fresh = false;
  }
  const cutStart = i => i ? cutWindow(i)[0] : 0;
  // At other speeds M4 does not run with the film, so its silence and its end are made here.
  function edges(p, t) {
    const x = t - p.start, d = (SPECIAL[p.file] || {}).dark, e = (SPECIAL[p.file] || {}).fadeOut;
    let g = 1;
    if (d && x > d[0] - 1 && x < d[1] + 2) g = Math.max(0.02, x < d[1] ? fall((x - d[0] + 1) / 3) : rise((x - d[1]) / 2));
    if (e && x > e[0]) g *= fall((x - e[0]) / (e[1] - e[0]));
    return g;
  }

  function startMusic(i, t, over, old) {
    const p = cues.music[i], s = ready(p.file), now = ctx.currentTime, w = partWindow(i), sp = speedNow();
    const wait = Math.max(LOOK, (w.in0 - t) / sp);
    let pos = partPlace(i, t + wait * sp);
    if (!isNormal() && p.repeat && !old) {   // at other speeds the parts still change in the same bar
      const other = take.music.filter(v => !v.dies && cues.music[v.i].repeat)[0];
      if (other) pos = musicPlace(other, now + wait);
    }
    if (!p.repeat && pos >= s.b - 0.05) return;
    const g = ctx.createGain(); g.gain.value = 0; g.connect(take.node);
    const v = {i: i, file: p.file, node: g, over: over, born: now, t0: now + wait, pos0: pos, sound: s, synced: old || over ? now : -99, free: !isNormal()};
    v.src = source(s, now + wait, place(s, pos), g);
    if (old) old.dies = now;
    take.music.push(v);
  }
  // Where a piece is now, in seconds of its file.
  function musicPlace(v, now) {
    const s = v.sound, x = v.pos0 + now - v.t0;
    return s.loop ? place(s, x) - s.a : x;
  }

  /* ========================= following the film ========================= */
  const isNormal = () => speed === 1;
  const speedNow = () => speed || 1;

  function observe(t, now, playing) {
    const p = seen;
    seen = {t: t, now: now, playing: playing};
    if (!p) return 'jump';
    const dt = now - p.now, adv = t - p.t;
    if (!playing) { stillSince = null; ratios = []; return Math.abs(adv) > 0.3 ? 'jump' : ''; }
    if (adv < -0.05 || adv > dt * 4.7 + 0.35) { ratios = []; stillSince = null; return 'jump'; }
    if (adv < 0.001) { if (stillSince === null) stillSince = p.now; } else stillSince = null;
    if (p.playing && dt > 0.02) {
      ratios.push(adv / dt); if (ratios.length > 7) ratios.shift();
      if (ratios.length >= 4) {
        const m = ratios.slice().sort((a, b) => a - b)[ratios.length >> 1];
        let c = SPEEDS.filter(x => Math.abs(m / x - 1) < 0.22)[0];
        if (!c && m > 0.72 && m < 1.4) c = 1;           // a slow computer, not a chosen speed
        if (c && c !== speed) {
          if (c === candidate) candidateFor++; else { candidate = c; candidateFor = 1; }
          if (candidateFor >= 3) { speed = c; candidateFor = 0; }
        } else { candidate = speed; candidateFor = 0; }
      }
    }
    return '';
  }

  function tick() {
    if (!isOn || !film || !ctx) return;
    if (!cues) { loadCues(); return; }
    const now = clock(), t = Number(film.time);
    if (!isFinite(t)) return;
    const playing = !!film.playing && !film.ended && !hidden && t < cues.length;
    const what = observe(t, now, playing);
    if (what === 'jump') { lastJump = now; done = {}; endTake(TIMES.pause); }
    pump(clamp(t, 0, cues.length));
    if (what === 'jump') dropUnwanted();

    const standing = stillSince !== null && now - stillSince > 0.35;
    const sound = playing && !standing;

    if (!test) {
      if (sound || take) {
        if (ctx.state !== 'running') { if (now - lastResume > 1) resume(); if (now - lastResume > 0.4) arm(true); if (take) purge(); return; }
        // iOS can say "running" while its clock stands still after a call.
        if (!frozen || frozen.at !== ctx.currentTime) frozen = {at: ctx.currentTime, since: now};
        else if (now - frozen.since > 1.5) { purge(); needRebuild = true; arm(true); return; }
      } else {
        frozen = null;
        if (ctx.state === 'running' && !dying.length && now - idleSince > 3) { ownSuspend = true; try { ctx.suspend(); } catch (e) { /* keep running */ } }
      }
    }
    sweep();
    if (!sound) { endTake(TIMES.pause); return; }
    if (!take) {
      if (!firstTake && now - lastJump < 0.22) return;    // still jumping: wait until it rests
      firstTake = false;
      beginTake();
    }
    follow(t);
  }
  let firstTake = true;

  function visibility() {
    hidden = !!document.hidden;
    if (!ctx || !isOn) return;
    if (hidden) endTake(0.15);
    else { purge(); firstTake = false; lastJump = clock() - 0.1; }
  }

  /* ============================== on / off ============================== */
  function loadCues() {
    if (cues || cuesState === 'loading') return;
    if (opt.cues && typeof opt.cues === 'object') { cues = readCues(opt.cues); return; }
    cuesState = 'loading';
    fetch(opt.cues || 'cues.json').then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => { cues = readCues(j); cuesState = ''; })
      .catch(e => { warn('cues', 'the cue list could not be loaded (' + e.message + ')'); setTimeout(() => { cuesState = ''; }, 5000); });
  }

  let freeTimer = 0;
  function turnOn() {
    if (!film || isOn) return;
    if (!ctx && !makeContext()) return;
    clearTimeout(freeTimer);
    isOn = true; hidden = !test && !!document.hidden; seen = null; firstTake = true; ratios = []; stillSince = null;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* only on iOS */ }
    unlock();
    store.set('on', '1');
    loadCues();
    if (!test) { clearInterval(timer); timer = setInterval(tick, TICK * 1000); }
    if (ui) ui.draw();
    tick();
  }
  function turnOff() {
    if (!isOn) return;
    isOn = false;
    endTake(TIMES.pause);
    clearInterval(timer);
    store.set('on', '0');
    arm(false);
    if (ui) ui.draw();
    if (test) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) { /* only on iOS */ }
    // Give the memory back when the sound stays off.
    freeTimer = setTimeout(() => {
      if (isOn || !ctx) return;
      purge(); ownSuspend = true; ctx.suspend();
      Object.keys(cache).forEach(f => { if (cache[f].ctl && cache[f].state === 'loading') cache[f].ctl.abort(); });
      cache = {};
    }, 1500);
  }
  function setVolume(v) {
    v = Number(v);
    if (!isFinite(v)) return;
    volume = clamp(v, 0, 1);
    store.set('volume', String(volume));
    if (chain) chain.volume.to(volumeGain(), 0.08);
    if (ui) ui.draw();
  }

  /* ============================= the button ============================= */
  function makeButton(where) {
    const host = document.createElement('span');
    host.className = 'journey-sound';
    host.style.cssText = 'display:inline-block;width:24px;height:24px;flex:none;vertical-align:middle;line-height:0';
    const root = host.attachShadow({mode: 'open'});
    root.innerHTML = '<style>' +
      'button{all:unset;box-sizing:border-box;display:block;width:24px;height:24px;padding:4px;color:#fff;cursor:pointer;border-radius:6px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
      'button:hover{background:rgba(255,255,255,.12)}' +
      'button:focus-visible{outline:2px solid #fff;outline-offset:1px;box-shadow:0 0 0 5px rgba(24,20,30,.75)}' +
      'svg{display:block;width:16px;height:16px;pointer-events:none}' +
      '.w1,.w2,.x{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;opacity:0;transition:opacity .15s}' +
      '.on .w1,.on.loud .w2,.off .x{opacity:1}' +
      '.off .body{opacity:.7}' +
      '.pop{all:unset;box-sizing:border-box;position:fixed;width:112px;height:28px;padding:0 10px;display:none;align-items:center;background:rgba(24,20,30,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:12px;z-index:2147483000}' +
      '.pop.open{display:flex}' +
      'input{all:unset;-webkit-appearance:none;appearance:none;display:block;width:92px;height:24px;cursor:pointer;background:linear-gradient(#fff,#fff) 0 50%/var(--v,80%) 2px no-repeat,linear-gradient(rgba(255,255,255,.35),rgba(255,255,255,.35)) 0 50%/100% 2px no-repeat;touch-action:none}' +
      'input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:12px;height:12px;border-radius:50%;background:#fff;border:0}' +
      'input::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:0}' +
      'input:focus-visible{outline:2px solid #fff;outline-offset:2px;border-radius:6px}' +
      '@media (prefers-reduced-motion:reduce){.w1,.w2,.x{transition:none}}' +
      '</style>' +
      '<button type="button"><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">' +
      '<path class="body" fill="currentColor" d="M1.5 5.6v4.8h2.7L8 13.6V2.4L4.2 5.6z"/>' +
      '<path class="w1" d="M10.2 5.8a3.1 3.1 0 0 1 0 4.4"/><path class="w2" d="M12.2 3.8a5.9 5.9 0 0 1 0 8.4"/>' +
      '<path class="x" d="M10.6 6l4 4M14.6 6l-4 4"/></svg></button>' +
      '<div class="pop"><input type="range" min="0" max="100" step="5" aria-label="Sound volume"></div>';
    const btn = root.querySelector('button'), pop = root.querySelector('.pop'), range = root.querySelector('input');
    const top = typeof pop.showPopover === 'function';   // shown above everything, never cut off by the bar
    if (top) pop.setAttribute('popover', 'manual');
    let closeTimer = 0, open = false;

    function put() {
      const r = btn.getBoundingClientRect(), W = 112, H = 28, gap = 8, vw = document.documentElement.clientWidth || window.innerWidth;
      let x = clamp(r.left + r.width / 2 - W / 2, 8, Math.max(8, vw - W - 8)), y = r.top - H - gap;
      if (y < 4) y = r.bottom + gap;
      if (!top) { pop.style.position = 'absolute'; const h = host.getBoundingClientRect(); x -= h.left; y -= h.top; host.style.position = 'relative'; }
      pop.style.left = x + 'px'; pop.style.top = y + 'px';
    }
    function show() {
      clearTimeout(closeTimer);
      if (open) return;
      open = true; pop.classList.add('open');
      if (top) { try { pop.showPopover(); } catch (e) { /* shown as a normal box */ } }
      put();
      window.addEventListener('scroll', put, true); window.addEventListener('resize', put);
    }
    function hide() {
      clearTimeout(closeTimer);
      if (!open) return;
      open = false; pop.classList.remove('open');
      if (top) { try { pop.hidePopover(); } catch (e) { /* closed */ } }
      window.removeEventListener('scroll', put, true); window.removeEventListener('resize', put);
    }
    const later = ms => { clearTimeout(closeTimer); closeTimer = setTimeout(hide, ms); };
    let touch = false;
    [btn, pop].forEach(el => {
      el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(); });
      el.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch' && !root.querySelector(':focus-visible')) later(350); });
    });
    btn.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; });
    btn.addEventListener('click', () => {
      if (isOn && ctx && !test && (needRebuild || (ctx.state !== 'running' && !ownSuspend))) unlock();   // the tap after a call brings it back
      else if (isOn) turnOff(); else turnOn();
      if (touch) { if (isOn) { show(); later(3000); } else hide(); }
    });
    root.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) show(); });
    root.addEventListener('focusout', e => { if (!e.relatedTarget || !root.contains(e.relatedTarget)) later(120); });
    root.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
    range.addEventListener('input', () => {
      if (touch) later(3000);
      setVolume(range.value / 100);
      if (!isOn && volume > 0) turnOn();
    });
    // Do not let the player's own shortcuts or dragging react to the slider.
    ['keydown', 'pointerdown', 'click'].forEach(n => pop.addEventListener(n, e => { if (e.key !== 'Tab' && e.key !== 'Escape') e.stopPropagation(); }));

    where.appendChild(host);
    return {
      host: host,
      draw() {
        const label = isOn ? 'Turn sound off' : 'Turn sound on', v = Math.round(volume * 100);
        btn.setAttribute('aria-label', label); btn.title = label;
        btn.className = (isOn ? (volume > 0 ? 'on' : '') : 'off') + (volume > 0.5 ? ' loud' : '');
        if (Number(range.value) !== v) range.value = v;
        range.style.setProperty('--v', v + '%');
        range.setAttribute('aria-valuetext', v + ' percent');
      },
      remove() { hide(); host.remove(); }
    };
  }

  /* =============================== public =============================== */
  function mount(f, options) {
    destroy();
    if (!f) throw new Error('JourneySound.mount: the film is missing');
    film = f; opt = Object.assign({base: 'sounds/', cues: 'cues.json', button: null}, options || {});
    if (opt.base && opt.base.slice(-1) !== '/') opt.base += '/';
    test = opt.test || null;   // {context, clock}: lets a program render the sound into a file; not for the page
    const v = parseFloat(store.get('volume'));
    if (isFinite(v)) volume = clamp(v, 0, 1);
    if (opt.button) { ui = makeButton(opt.button); ui.draw(); }
    if (!test) {
      hidden = !!document.hidden;
      document.addEventListener('visibilitychange', visibility);
      window.addEventListener('pagehide', leaving);
      if (store.get('on') === '1') arm(true);      // on before the reload: the next click brings it back
    }
    return api;
  }
  function leaving() { if (ctx && isOn) endTake(0.05); }

  function destroy() {
    clearInterval(timer); clearTimeout(freeTimer);
    arm(false);
    document.removeEventListener('visibilitychange', visibility);
    window.removeEventListener('pagehide', leaving);
    isOn = false;
    if (ctx) {
      purge();
      if (!test) { ctx.onstatechange = null; try { ctx.close(); } catch (e) { /* closed */ } }
    }
    Object.keys(cache).forEach(f => { if (cache[f].state === 'loading' && cache[f].ctl) cache[f].ctl.abort(); });
    if (ui) ui.remove();
    film = null; cues = null; cuesState = ''; ui = null; test = null; ctx = null; chain = null;
    take = null; dying = []; live = []; done = {}; cache = {}; wanted = []; seen = null; speed = 1; ratios = []; stillSince = null; lastJump = -9; needRebuild = false; frozen = null;
  }

  const api = {
    mount: mount, on: turnOn, off: turnOff, setVolume: setVolume, destroy: destroy,
    get isOn() { return isOn; },
    get credits() { return CREDITS.slice(); },

    /* For the test page only: what runs now, how loud, what is in memory. */
    _status() {
      const run = [], now = ctx ? ctx.currentTime : 0;
      if (take) {
        Object.keys(take.loops).forEach(f => run.push({file: f, kind: 'loop', level: take.loops[f].gain.at(now) * take.duck.at(now), cutoff: take.loops[f].cut.at(now)}));
        take.doors.forEach(v => run.push({file: v.d.file, kind: 'door', level: v.gain.at(now), cutoff: v.cut.at(now)}));
        take.singles.forEach(v => run.push({file: v.s.file, kind: 'single', level: v.gain.at(now), at: v.s.from + now - v.start}));
        take.music.forEach(v => run.push({file: v.file, kind: 'music', level: v.gain ? v.gain.at(now) : 0, at: musicPlace(v, now), leaving: !!v.dies}));
      }
      const files = Object.keys(cache);
      return {
        on: isOn, state: ctx ? ctx.state : 'none', clock: now, speed: speed, volume: volume, running: run, fading: dying.length, sources: live.length,
        ready: files.filter(f => cache[f].state === 'ready'), loading: files.filter(f => cache[f].state === 'loading'), failed: files.filter(f => cache[f].state === 'failed'),
        megabytes: files.reduce((s, f) => s + (cache[f].bytes || 0), 0) / 1048576, wanted: wanted.slice()
      };
    },
    _out() { return chain ? chain.out : null; },
    _context() { return ctx; },
    _tick: tick,
    _busy() { return (isOn && !cues) || wanted.some(f => !cache[f] || cache[f].state === 'loading'); }
  };
  window.JourneySound = api;
})();
