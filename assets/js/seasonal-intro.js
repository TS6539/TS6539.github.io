/* Seasonal opening engine (2026-12-24). One canvas, no images.
   Same tree all year; scene changes palette, canopy and particles.
   Scene key is set pre-paint by the inline script in
   layouts/_partials/seasonal-intro.html (Hiroshima date). */
(function () {
  'use strict';
  var section = document.getElementById('season-intro');
  if (!section || document.documentElement.classList.contains('season-seen')) return;
  var canvas = section.querySelector('.season-canvas');
  var ctx = canvas.getContext('2d');
  var scene = document.documentElement.dataset.seasonScene || 'winter';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = (document.documentElement.lang || 'en').slice(0, 2);

  var GREETINGS = {
    en: { christmas: 'Merry Christmas', newyear: 'Happy New Year', lunar: 'Happy Lunar New Year',
          sakura: 'Spring in Hiroshima', green: 'Spring in Hiroshima', summer: 'Summer in Hiroshima',
          autumn: 'Autumn in Hiroshima', winter: 'Winter in Hiroshima' },
    zh: { christmas: '圣诞快乐', newyear: '新年快乐', lunar: '新春快乐',
          sakura: '广岛的春天', green: '广岛的春天', summer: '广岛的夏天',
          autumn: '广岛的秋天', winter: '广岛的冬天' },
    ja: { christmas: 'メリークリスマス', newyear: 'あけましておめでとうございます', lunar: '春節おめでとうございます',
          sakura: '広島の春', green: '広島の春', summer: '広島の夏',
          autumn: '広島の秋', winter: '広島の冬' }
  };
  var greetEl = section.querySelector('[data-greeting]');
  if (greetEl) greetEl.textContent = (GREETINGS[lang] || GREETINGS.en)[scene] || '';
  section.dataset.scene = scene;

  var PALETTES = {
    christmas: { sky: ['#060d24', '#0b1a3a', '#13294f'], branch: '#2a1f18',
      leaf: ['#173d2a', '#1f5236', '#2a6b45', '#12301f'], snowcap: true, ornaments: true,
      particle: 'snow', pcolor: '255,255,255' },
    newyear: { sky: ['#0a1030', '#1c2450', '#5a3a4a'], branch: '#241a20',
      leaf: ['#2c3550', '#39466a', '#232c46'], lights: true, sunrise: true,
      particle: 'spark', pcolor: '255,214,140' },
    lunar: { sky: ['#160a1e', '#2b1030', '#471a38'], branch: '#2e1a16',
      leaf: ['#7a2b3d', '#9c3a4c', '#c25a6b', '#5e2130'], lanterns: true,
      particle: 'petal', pcolor: '244,180,190' },
    sakura: { sky: ['#050a20', '#0d1c42', '#1a3268'], branch: '#2c211c',
      leaf: ['#5f7fd6', '#87a6ea', '#c9d6f7', '#e8b7cf', '#f3d3e0'],
      particle: 'petal', pcolor: '240,205,224' },
    green: { sky: ['#071426', '#0e2a3d', '#17404f'], branch: '#2a2118',
      leaf: ['#2e6b3e', '#3f8a4f', '#63ab63', '#1f5230'],
      particle: 'petal', pcolor: '190,230,180' },
    summer: { sky: ['#04101e', '#0a2432', '#103a3a'], branch: '#1e2418',
      leaf: ['#1d4a2e', '#2a633c', '#3a7d4a', '#143620'],
      particle: 'firefly', pcolor: '255,240,170' },
    autumn: { sky: ['#120e26', '#2a1a3e', '#4a2545'], branch: '#2e1c14',
      leaf: ['#8a3324', '#b34a26', '#d97b36', '#e8a54b', '#6e281c'],
      particle: 'leaf', pcolor: '232,150,80' },
    winter: { sky: ['#060d24', '#0c1c3e', '#162c56'], branch: '#23202a',
      leaf: ['#2c3a58', '#3a4c74', '#222f4a'], snowcap: true,
      particle: 'snow', pcolor: '255,255,255' }
  };
  var pal = PALETTES[scene] || PALETTES.winter;
  // Christmas/winter use the pine artwork as CSS background; this
  // canvas then only adds twinkling lamps and their light spill.
  var pineScene = scene === 'christmas' || scene === 'winter';
  var persimmonScene = scene === 'newyear' || scene === 'lunar';
  var nameEl2 = section.querySelector('.season-name');
  // Lamp positions in artwork coordinates (fractions of 1672x941).
  var LAMPS = [
    [0.815,0.135],[0.868,0.148],[0.925,0.162],[0.972,0.185],
    [0.712,0.218],[0.775,0.228],[0.838,0.242],[0.905,0.262],[0.968,0.288],
    [0.705,0.335],[0.778,0.352],[0.852,0.368],[0.928,0.392],
    [0.612,0.462],[0.692,0.478],[0.772,0.492],[0.848,0.512],[0.938,0.538],
    [0.742,0.618],[0.818,0.638],[0.888,0.662]
  ];
  var lastGlow = -1;
  function drawPineLights(t) {
    ctx.clearRect(0, 0, W, H);
    // Same cover transform as the CSS background (right center on
    // desktop, 72% center on mobile) so lamps sit on the artwork.
    var iw = 1672, ih = 941, sc = Math.max(W / iw, H / ih);
    var posX = W < 640 ? 0.72 : 1;
    var ox = (W - iw * sc) * posX, oy = (H - ih * sc) / 2;
    function px(x) { return ox + x * iw * sc; }
    function py(y) { return oy + y * ih * sc; }
    var breath = 0.5 + 0.5 * Math.sin(t * 0.9);
    ctx.globalCompositeOperation = 'lighter';
    // Warm wash from the tree toward the text and snow around it.
    var wash = ctx.createRadialGradient(px(0.86), py(0.42), 10, px(0.86), py(0.42), Math.max(W, H) * 0.62);
    wash.addColorStop(0, 'rgba(255,186,92,' + (0.055 + 0.045 * breath).toFixed(3) + ')');
    wash.addColorStop(1, 'rgba(255,186,92,0)');
    ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < LAMPS.length; i++) {
      var lx = px(LAMPS[i][0]), ly = py(LAMPS[i][1]);
      if (lx < -60 || lx > W + 60 || ly < -60 || ly > H + 60) continue;
      var tw = 0.45 + 0.55 * Math.pow(0.5 + 0.5 * Math.sin(t * (1.6 + (i % 5) * 0.37) + i * 2.39), 2);
      var r = (17 + 21 * tw) * Math.min(1.4, sc + 0.35);
      var g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r);
      g.addColorStop(0, 'rgba(255,214,140,' + (0.30 * tw).toFixed(3) + ')');
      g.addColorStop(0.35, 'rgba(255,186,92,' + (0.11 * tw).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,186,92,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,232,180,' + (0.55 + 0.45 * tw).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(lx, ly, 1.6 + 1.5 * tw, 0, Math.PI * 2); ctx.fill();
    }
    // Lamp light shimmering on the sea.
    seed = 4242;
    for (var s3 = 0; s3 < 42; s3++) {
      var sx = px(0.04 + rnd() * 0.68), sy = py(0.915 + rnd() * 0.055);
      var sw = (14 + rnd() * 46) * sc;
      var sa = 0.05 + 0.16 * Math.pow(0.5 + 0.5 * Math.sin(t * (1.1 + rnd()) + s3 * 1.7), 2);
      ctx.fillStyle = 'rgba(255,205,130,' + sa.toFixed(3) + ')';
      ctx.fillRect(sx, sy, sw, 1.4);
    }
    ctx.globalCompositeOperation = 'source-over';
    // The lamps warm the right edge of the name, breathing with them.
    if (nameEl2 && !reduced) {
      var gv = Math.round(breath * 50) / 50;
      if (gv !== lastGlow) {
        lastGlow = gv;
        nameEl2.style.textShadow = (14 + 10 * gv) + 'px 0 ' + (34 + 22 * gv) +
          'px rgba(255,186,92,' + (0.08 + 0.11 * gv).toFixed(3) + '), 0 2px 18px rgba(3,6,16,.8)';
      }
    }
  }

  var W = 0, H = 0, DPR = 1, canopy = null, particles = [], raf = 0, running = false, t0 = 0;
  // Deterministic pseudo-random so the tree is the same every visit.
  var seed = 20261224;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }

  function drawCanopy() {
    canopy = document.createElement('canvas');
    canopy.width = W * DPR; canopy.height = H * DPR;
    var c = canopy.getContext('2d');
    c.scale(DPR, DPR);
    seed = 20261224;
    var mobile = W < 640;
    // Mobile: canopy stays in the top ~22% so it never reaches the text.
    var depth = mobile ? Math.min(H * 0.22, 190) : Math.max(90, H * 0.30);
    // Branches: recursive, entering from the top edge.
    function branch(x, y, angle, len, width, level) {
      if (level <= 0 || len < 6) return;
      var x2 = x + Math.cos(angle) * len, y2 = y + Math.sin(angle) * len;
      c.strokeStyle = pal.branch; c.lineWidth = width; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
      var n = level > 3 ? 2 : (rnd() < 0.7 ? 2 : 3);
      for (var i = 0; i < n; i++) {
        branch(x2, y2, angle + (rnd() - 0.5) * 1.15 + 0.12, len * (0.68 + rnd() * 0.16), Math.max(0.6, width * 0.66), level - 1);
      }
      if (level <= 5) cluster(x2, y2, Math.min(3, level));
    }
    function cluster(x, y, level) {
      var count = Math.round((level === 3 ? 26 : level === 2 ? 34 : 40) * (mobile ? 0.55 : 1));
      var spread = (level === 3 ? 34 : level === 2 ? 26 : 18) * (mobile ? 0.72 : 1);
      for (var i = 0; i < count; i++) {
        var a = rnd() * Math.PI * 2, r = Math.pow(rnd(), 0.6) * spread;
        var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.72;
        var s = (2.2 + rnd() * 4.6) * (mobile ? 0.8 : 1);
        c.fillStyle = pal.leaf[(rnd() * pal.leaf.length) | 0];
        c.globalAlpha = 0.55 + rnd() * 0.45;
        c.beginPath(); c.arc(px, py, s, 0, Math.PI * 2); c.fill();
        if (pal.snowcap && rnd() < 0.3) {
          c.fillStyle = 'rgba(240,246,255,0.85)';
          c.beginPath(); c.arc(px, py - s * 0.55, s * 0.62, Math.PI, Math.PI * 2); c.fill();
        }
      }
      c.globalAlpha = 1;
      if (pal.ornaments && rnd() < 0.5) {
        var cols = ['#d94f4f', '#e8b54b', '#f3e2b3', '#c23b4e'];
        for (var j = 0; j < 3; j++) {
          var ox = x + (rnd() - 0.5) * spread * 1.6, oy = y + rnd() * spread * 0.9;
          c.fillStyle = cols[(rnd() * cols.length) | 0];
          c.beginPath(); c.arc(ox, oy, (2.6 + rnd() * 2.2) * (mobile ? 0.7 : 1), 0, Math.PI * 2); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.75)';
          c.beginPath(); c.arc(ox - 1, oy - 1, 0.9, 0, Math.PI * 2); c.fill();
        }
      }
      if ((pal.lights || pal.ornaments) && rnd() < 0.8) {
        for (var k = 0; k < 5; k++) {
          var lx = x + (rnd() - 0.5) * spread * 2, ly = y + (rnd() - 0.5) * spread;
          var g = c.createRadialGradient(lx, ly, 0, lx, ly, 7);
          g.addColorStop(0, 'rgba(255,224,150,0.95)');
          g.addColorStop(1, 'rgba(255,224,150,0)');
          c.fillStyle = g; c.beginPath(); c.arc(lx, ly, 7, 0, Math.PI * 2); c.fill();
        }
      }
      if (pal.lanterns && rnd() < 0.34) {
        var nx = x + (rnd() - 0.5) * spread, ny = y + 16 + rnd() * 22;
        c.strokeStyle = 'rgba(232,181,75,0.8)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(nx, y); c.lineTo(nx, ny - 9); c.stroke();
        var lg = c.createRadialGradient(nx, ny, 1, nx, ny, 13);
        lg.addColorStop(0, 'rgba(255,120,90,0.95)');
        lg.addColorStop(0.55, 'rgba(217,60,50,0.92)');
        lg.addColorStop(1, 'rgba(217,60,50,0)');
        c.fillStyle = lg;
        c.beginPath(); c.ellipse(nx, ny, 9, 11, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e8b54b'; c.fillRect(nx - 3, ny - 12, 6, 3); c.fillRect(nx - 3, ny + 9, 6, 3);
      }
    }
    // Dense band along the top edge, tapering downward.
    for (var bx = -20; bx < W + 20; bx += mobile ? 34 : 26) {
      cluster(bx + rnd() * 18, -6 + rnd() * depth * 0.3, 3);
      if (rnd() < (mobile ? 0.55 : 0.75)) cluster(bx + rnd() * 22, depth * (0.28 + rnd() * 0.26), 2);
      if (rnd() < (mobile ? 0.18 : 0.4)) cluster(bx + rnd() * 22, depth * (0.55 + rnd() * 0.3), 1);
    }
    var roots = Math.max(5, Math.round(W / 220));
    for (var i = 0; i < roots; i++) {
      var x = (i + 0.15 + rnd() * 0.7) * (W / roots);
      branch(x, -30, Math.PI / 2 + (rnd() - 0.5) * 0.5, depth * (mobile ? 0.24 + rnd() * 0.1 : 0.34 + rnd() * 0.14), (7 + rnd() * 5) * (mobile ? 0.7 : 1), mobile ? 5 : 6);
    }
    // Stars.
    seed = 777;
    for (var s2 = 0; s2 < (mobile ? 70 : 130); s2++) {
      var sx = rnd() * W, sy = Math.pow(rnd(), 1.4) * H;
      c.fillStyle = 'rgba(255,255,255,' + (0.25 + rnd() * 0.65).toFixed(2) + ')';
      c.beginPath(); c.arc(sx, sy, rnd() < 0.12 ? 1.6 : 0.9, 0, Math.PI * 2); c.fill();
    }
  }

  function makeParticles() {
    var base = pal.particle === 'firefly' ? 42 : 80;
    var count = Math.round(base * Math.min(1.25, W / 1280) * (W < 640 ? 0.33 : 1));
    if (pal.particle === 'snow') count = 0; // name-snow layer owns snowfall
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        r: 1 + Math.random() * 2.6, vy: 0.25 + Math.random() * 0.75,
        ph: Math.random() * Math.PI * 2, sw: 0.4 + Math.random() * 1.1,
        rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 0.03
      });
    }
  }

  function frame(now) {
    if (!running) return;
    var t = (now - t0) / 1000;
    if (pineScene) {
      drawPineLights(reduced ? 2.4 : t);
      if (!reduced) raf = requestAnimationFrame(frame);
      return;
    }
    if (persimmonScene) {
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < particles.length; j++) {
        var q = particles[j];
        if (!reduced) {
          q.y += q.vy; q.x += Math.sin(t * q.sw + q.ph) * 0.55;
          if (q.y > H + 8) { q.y = -8; q.x = Math.random() * W; }
          if (q.x < -8) q.x = W + 8; if (q.x > W + 8) q.x = -8;
        }
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r * 0.8, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(frame);
      return;
    }
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, pal.sky[0]); grad.addColorStop(0.55, pal.sky[1]); grad.addColorStop(1, pal.sky[2]);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    if (pal.sunrise) {
      var sg = ctx.createRadialGradient(W / 2, H * 1.08, 10, W / 2, H * 1.08, H * 0.85);
      sg.addColorStop(0, 'rgba(255,190,110,0.85)');
      sg.addColorStop(0.4, 'rgba(240,130,90,0.35)');
      sg.addColorStop(1, 'rgba(240,130,90,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    }
    // Quiet zone behind the text.
    var qg = ctx.createRadialGradient(W / 2, H * 0.54, 40, W / 2, H * 0.54, Math.max(W, H) * 0.42);
    qg.addColorStop(0, 'rgba(4,8,20,0.55)'); qg.addColorStop(1, 'rgba(4,8,20,0)');
    ctx.fillStyle = qg; ctx.fillRect(0, 0, W, H);
    if (canopy) ctx.drawImage(canopy, 0, 0, W, H);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (!reduced) {
        if (pal.particle === 'firefly') {
          p.x += Math.sin(t * 0.7 + p.ph) * 0.35;
          p.y += Math.cos(t * 0.5 + p.ph * 1.7) * 0.28;
        } else if (pal.particle === 'spark') {
          p.y -= p.vy * 0.8; p.x += Math.sin(t + p.ph) * 0.3;
          if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
        } else {
          p.y += p.vy * (pal.particle === 'snow' ? 1 : 0.8);
          p.x += Math.sin(t * p.sw + p.ph) * 0.55;
          p.rot += p.vr;
          if (p.y > H + 8) { p.y = -8; p.x = Math.random() * W; }
        }
        if (p.x < -8) p.x = W + 8; if (p.x > W + 8) p.x = -8;
      }
      var tw = pal.particle === 'firefly' || pal.particle === 'spark'
        ? 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + p.ph)) : 0.85;
      ctx.fillStyle = 'rgba(' + pal.pcolor + ',' + (0.75 * tw).toFixed(2) + ')';
      if (pal.particle === 'petal' || pal.particle === 'leaf') {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.7, p.r, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else {
        if (pal.particle === 'firefly') {
          var fg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 8);
          fg.addColorStop(0, 'rgba(' + pal.pcolor + ',' + (0.8 * tw).toFixed(2) + ')');
          fg.addColorStop(1, 'rgba(' + pal.pcolor + ',0)');
          ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    if (!reduced) raf = requestAnimationFrame(frame);
  }

  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = section.clientWidth; H = section.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (persimmonScene) { makeParticles(); } else if (!pineScene) { drawCanopy(); makeParticles(); }
    if (reduced) { running = true; t0 = performance.now(); frame(t0); running = false; }
  }

  function setRunning(on) {
    if (reduced) return;
    if (on && !running) { running = true; t0 = performance.now() - (t0 ? performance.now() - t0 : 0); raf = requestAnimationFrame(frame); }
    if (!on && running) { running = false; cancelAnimationFrame(raf); }
  }

  resize();
  var resizeTimer;
  window.addEventListener('resize', function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 180); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      setRunning(entries[0].isIntersecting && !document.hidden);
    }, { threshold: 0.02 }).observe(section);
  } else setRunning(true);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) setRunning(false);
    else if (section.getBoundingClientRect().bottom > 0) setRunning(true);
  });

  // Gentle parallax + fade into the page background over the last 40%.
  var fade = section.querySelector('.season-fade');
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var rect = section.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      if (!reduced && !pineScene && !persimmonScene) canvas.style.transform = 'translateY(' + (p * rect.height * 0.22).toFixed(1) + 'px)';
      if (fade) fade.style.opacity = Math.min(1, Math.max(0, (p - 0.6) / 0.4)).toFixed(3);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* Snow on the name (2026-12-25, Hao approved demo; design with Claude
   Opus 5.6 Extra). Christmas/winter only: snow accumulates on the top
   edges of the "Tianshi Hao" glyphs, pointer brush sweeps a trench,
   hard scroll shakes slabs off, then it re-accumulates. Overlay
   canvas, pointer-events none; reduced motion gets a static cap. */
(function () {
  'use strict';
  var section = document.getElementById('season-intro');
  if (!section || document.documentElement.classList.contains('season-seen')) return;
  var scene = document.documentElement.dataset.seasonScene || 'winter';
  if (scene !== 'christmas' && scene !== 'winter' && scene !== 'newyear' && scene !== 'lunar') return;
  var nameEl = section.querySelector('.season-name');
  var snow = section.querySelector('.season-snow');
  if (!nameEl || !snow) return;
  var ctx = snow.getContext('2d');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, DPR = 1, cols = [], flakes = [], clumps = [];
  var t0 = performance.now(), lastNow = t0, raf = 0, running = false;
  var COLW = 2, MAXD = 20;

  function measure() {
    var prev = cols; cols = [];
    var r = nameEl.getBoundingClientRect(), sr = section.getBoundingClientRect();
    // Subtract the text rise-animation offset so caps land on the
    // settled glyph tops, not the mid-animation position.
    var ty = 0, tr = getComputedStyle(nameEl.parentElement).transform;
    if (tr && tr !== 'none') { var parts = tr.match(/matrix\(([^)]+)\)/); if (parts) ty = parseFloat(parts[1].split(',')[5]) || 0; }
    var cs = getComputedStyle(nameEl);
    var fs = parseFloat(cs.fontSize);
    MAXD = Math.min(20, fs * 0.19);
    var off = document.createElement('canvas');
    off.width = Math.ceil(r.width); off.height = Math.ceil(r.height);
    if (!off.width || !off.height) return;
    var o = off.getContext('2d');
    o.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    o.textAlign = 'center'; o.textBaseline = 'alphabetic';
    var m = o.measureText(nameEl.textContent);
    var asc = m.actualBoundingBoxAscent || r.height * 0.72;
    o.fillStyle = '#fff';
    o.fillText(nameEl.textContent, r.width / 2, (r.height + asc - (m.actualBoundingBoxDescent || 0)) / 2);
    var img;
    try { img = o.getImageData(0, 0, off.width, off.height).data; } catch (e) { return; }
    var tops = [];
    for (var x = 0; x < off.width; x += COLW) {
      var top = -1;
      for (var y = 0; y < off.height; y++) {
        if (img[(y * off.width + x) * 4 + 3] > 90) { top = y; break; }
      }
      tops.push(top);
    }
    for (var i = 0; i < tops.length; i++) {
      if (tops[i] < 0) continue;
      var l = tops[i - 2], rr = tops[i + 2];
      var slope = Math.max(l < 0 ? 9 : Math.abs(tops[i] - l), rr < 0 ? 9 : Math.abs(tops[i] - rr));
      var hold = Math.max(0.12, 1 - slope / 7);
      var ratio = 0;
      if (prev.length) {
        var pc = prev[Math.min(prev.length - 1, cols.length)];
        ratio = pc.depth / Math.max(1, pc.max);
      }
      cols.push({ x: r.left - sr.left + i * COLW, y: r.top - ty - sr.top + tops[i] - fs * 0.03,
        depth: reduced ? MAXD * hold : MAXD * hold * ratio, max: MAXD * hold });
    }
    for (var pass = 0; pass < 2; pass++) for (var j = 1; j < cols.length - 1; j++) {
      if (Math.abs(cols[j].x - cols[j - 1].x) <= COLW * 1.5 && Math.abs(cols[j + 1].x - cols[j].x) <= COLW * 1.5)
        cols[j].max = (cols[j - 1].max + cols[j].max * 2 + cols[j + 1].max) / 4;
    }
  }
  function colAt(x) {
    var best = null, bd = 1e9;
    for (var i = 0; i < cols.length; i++) { var d = Math.abs(cols[i].x - x); if (d < bd) { bd = d; best = cols[i]; } }
    return bd <= COLW * 2 ? best : null;
  }
  function shed(c, amount, vx) {
    var take = Math.min(c.depth, amount); if (take <= 0.4) return;
    c.depth -= take;
    clumps.push({ x: c.x, y: c.y - take, vx: (vx || 0) + (Math.random() - 0.5) * 0.6, vy: 0.2, r: 1.6 + take * 0.55, a: 0.95 });
  }
  function brush(x, y, speed) {
    if (reduced) return;
    var R = 34 + Math.min(30, speed * 0.9);
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i], dx = c.x - x, dy = (c.y - c.depth) - y, d = Math.hypot(dx, dy);
      if (d < R) shed(c, c.depth * (1 - d / R) * Math.min(1, 0.35 + speed / 28), dx * 0.03);
    }
  }
  var lastY = window.scrollY, lastT = performance.now(), shakeCool = 0;
  function shake(force) {
    if (reduced || force < 0.55 || !running) return;
    var now = performance.now(); if (now - shakeCool < 450) return; shakeCool = now;
    var frac = Math.min(0.92, 0.3 + force * 0.45);
    for (var i = 0; i < cols.length; i++)
      if (Math.random() < frac) shed(cols[i], cols[i].depth * (0.45 + Math.random() * 0.55), (Math.random() - 0.5) * 1.4);
  }
  window.addEventListener('scroll', function () {
    var now = performance.now(), dt = Math.max(16, now - lastT);
    var v = Math.abs(window.scrollY - lastY) / dt; lastY = window.scrollY; lastT = now;
    shake(v / 2.6);
  }, { passive: true });
  window.addEventListener('wheel', function (e) { shake(Math.abs(e.deltaY) / 260); }, { passive: true });
  var px = null, py = null;
  section.addEventListener('pointermove', function (e) {
    var r = section.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (px !== null) brush(x, y, Math.hypot(x - px, y - py));
    px = x; py = y;
  });
  function spawnFlake(anywhere) {
    flakes.push({ x: Math.random() * W, y: anywhere ? Math.random() * H : -6,
      r: 0.9 + Math.random() * 2.2, vy: 0.45 + Math.random() * 0.85,
      ph: Math.random() * 7, sw: 0.4 + Math.random() });
  }
  function frame(now) {
    if (!running && !reduced) return;
    var t = (now - t0) / 1000, dt = Math.min(1, Math.max(0, (now - lastNow) / 1000)); lastNow = now;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!reduced) {
      while (flakes.length < (W < 640 ? 55 : 120)) spawnFlake(flakes.length < 40);
      for (var i = flakes.length - 1; i >= 0; i--) {
        var f = flakes[i];
        f.y += f.vy; f.x += Math.sin(t * f.sw + f.ph) * 0.55;
        var c = colAt(f.x);
        if (c && f.y >= c.y - c.depth - 1 && f.y < c.y + 6) {
          c.depth = Math.min(c.max, c.depth + 0.15); flakes.splice(i, 1); continue;
        }
        if (f.y > H + 8) { flakes.splice(i, 1); continue; }
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.8, 0, 7); ctx.fill();
      }
      for (var j = 0; j < cols.length; j++)
        cols[j].depth = Math.min(cols[j].max, cols[j].depth + cols[j].max * dt / 12.0);
      for (var k = clumps.length - 1; k >= 0; k--) {
        var cl = clumps[k];
        cl.vy += 0.16; cl.x += cl.vx; cl.y += cl.vy; cl.a -= 0.008;
        if (cl.y > H + 10 || cl.a <= 0) { clumps.splice(k, 1); continue; }
        ctx.fillStyle = 'rgba(244,248,255,' + cl.a + ')';
        ctx.beginPath(); ctx.arc(cl.x, cl.y, cl.r, 0, 7); ctx.fill();
      }
    }
    ctx.fillStyle = 'rgba(233,244,255,0.98)';
    ctx.shadowColor = 'rgba(190,214,245,0.55)'; ctx.shadowBlur = 5;
    var run = [];
    function flush() {
      if (run.length < 2) { run = []; return; }
      ctx.beginPath();
      ctx.moveTo(run[0].x, run[0].y + 1.5);
      for (var i = 0; i < run.length; i++) ctx.lineTo(run[i].x, run[i].y - run[i].depth);
      for (var j = run.length - 1; j >= 0; j--) ctx.lineTo(run[j].x, run[j].y + 1.5);
      ctx.closePath(); ctx.fill(); run = [];
    }
    for (var n = 0; n < cols.length; n++) {
      if (cols[n].depth < 0.5) { flush(); continue; }
      if (run.length && cols[n].x - run[run.length - 1].x > COLW * 2.2) flush();
      run.push(cols[n]);
    }
    flush(); ctx.shadowBlur = 0;
    if (!reduced && running) raf = requestAnimationFrame(frame);
  }
  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = section.clientWidth; H = section.clientHeight;
    snow.width = W * DPR; snow.height = H * DPR;
    measure();
    if (reduced) frame(performance.now());
  }
  function setRunning(on) {
    if (reduced) return;
    if (on && !running) { running = true; lastNow = performance.now(); raf = requestAnimationFrame(frame); }
    if (!on && running) { running = false; cancelAnimationFrame(raf); }
  }
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 180); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
  resize();
  // Re-measure after the text rise animation settles (transform offset).
  setTimeout(resize, 1600);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      setRunning(entries[0].isIntersecting && !document.hidden);
    }, { threshold: 0.02 }).observe(section);
  } else setRunning(true);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) setRunning(false);
    else if (section.getBoundingClientRect().bottom > 0) setRunning(true);
  });
})();

/* Snow pile that grows under falling snow at lower left of the gate
   scene; brushing it with the pointer uncovers a little snowman
   (Hao 2026-12-30). Pile stays, snowman stays once revealed. */
(function () {
  'use strict';
  var section = document.getElementById('season-intro');
  if (!section || document.documentElement.classList.contains('season-seen')) return;
  var scene = document.documentElement.dataset.seasonScene || 'winter';
  if (scene !== 'newyear' && scene !== 'lunar') return;
  var snow = document.createElement('canvas');
  snow.className = 'season-snow';
  snow.style.zIndex = '1';
  section.appendChild(snow);
  var ctx = snow.getContext('2d');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var grow = reduced ? 1 : 0, reveal = 0, raf = 0, last = performance.now();
  function draw(now) {
    var dt = Math.min(50, now - last); last = now;
    if (grow < 1) grow = Math.min(1, grow + dt / 26000);
    var W = section.clientWidth, H = section.clientHeight;
    var DPR = Math.min(2, window.devicePixelRatio || 1);
    if (snow.width !== W * DPR) { snow.width = W * DPR; snow.height = H * DPR; }
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var cx = W * 0.13, base = H * 0.965, maxW = Math.min(210, W * 0.2), maxH = maxW * 0.34;
    var w = maxW * (0.25 + 0.75 * grow), h = maxH * grow;
    ctx.save();
    if (h > 2) {
      var g = ctx.createLinearGradient(0, base - h, 0, base);
      g.addColorStop(0, 'rgba(255,255,255,0.96)'); g.addColorStop(1, 'rgba(203,216,238,0.92)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - w / 2, base);
      ctx.quadraticCurveTo(cx - w * 0.28, base - h * 1.15, cx, base - h);
      ctx.quadraticCurveTo(cx + w * 0.3, base - h * 1.1, cx + w / 2, base);
      ctx.closePath(); ctx.fill();
    }
    if (reveal > 0) {
      var a = Math.min(1, reveal), s = maxW / 210;
      ctx.globalAlpha = a;
      var by = base - 6 * s;
      ctx.fillStyle = '#f7faff';
      ctx.beginPath(); ctx.arc(cx, by - 26 * s, 30 * s, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, by - 72 * s, 21 * s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#26303f';
      ctx.beginPath(); ctx.arc(cx - 7 * s, by - 78 * s, 2.4 * s, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 7 * s, by - 78 * s, 2.4 * s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8762c';
      ctx.beginPath(); ctx.moveTo(cx, by - 72 * s); ctx.lineTo(cx + 20 * s, by - 68 * s); ctx.lineTo(cx, by - 66 * s); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 24 * s, by - 34 * s); ctx.lineTo(cx - 52 * s, by - 58 * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 24 * s, by - 34 * s); ctx.lineTo(cx + 52 * s, by - 62 * s); ctx.stroke();
      ctx.fillStyle = '#26303f';
      [-38, -26, -14].forEach(function (dy) { ctx.beginPath(); ctx.arc(cx, by + dy * s, 2.6 * s, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#b3312a';
      ctx.fillRect(cx - 16 * s, by - 56 * s, 32 * s, 8 * s);
      ctx.fillRect(cx + 6 * s, by - 52 * s, 8 * s, 24 * s);
    }
    ctx.restore();
    if (grow < 1 || (reveal > 0 && reveal < 1)) raf = requestAnimationFrame(draw);
  }
  section.addEventListener('pointermove', function (e) {
    var r = section.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    if (grow > 0.35 && Math.abs(x - r.width * 0.13) < 90 && y > r.height * 0.8 && reveal === 0) {
      reveal = 0.01; last = performance.now();
      (function fade(now) { reveal = Math.min(1, reveal + 0.02); draw(now); if (reveal < 1) requestAnimationFrame(fade); })(performance.now());
    }
  });
  raf = requestAnimationFrame(draw);
})();

/* Lamb surprise after a patient wait, gate scenes only. */
(function () {
  'use strict';
  var section = document.getElementById('season-intro');
  if (!section || document.documentElement.classList.contains('season-seen')) return;
  var scene = document.documentElement.dataset.seasonScene || 'winter';
  if (scene !== 'newyear' && scene !== 'lunar') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setTimeout(function () {
    var img = document.createElement('img');
    img.className = 'season-lamb';
    img.src = '/images/season-lamb.webp';
    img.alt = '';
    section.appendChild(img);
    requestAnimationFrame(function () { img.classList.add('go'); });
    setTimeout(function () { img.remove(); }, 13500);
  }, 9000);
})();
