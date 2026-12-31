/* Seasonal opening engine (2026-12-24). One canvas, no images.
   Same tree all year; scene changes palette, canopy and particles.
   Scene key is set pre-paint by the inline script in
   layouts/_partials/seasonal-intro.html (Hiroshima date). */
(function () {
  'use strict';
  var section = document.getElementById('season-intro');
  if (!section) return;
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
    if (!persimmonScene && !pineScene) { drawCanopy(); makeParticles(); }
    if (reduced && !persimmonScene) { running = true; t0 = performance.now(); frame(t0); running = false; }
  }

  function setRunning(on) {
    if (reduced || persimmonScene) return;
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


/* Winter weather: one clock and two transparent layers, using actual text
   glyph silhouettes rather than text-box rectangles. All dimensions are in
   CSS pixels; time is in visible seconds, including after a tab is resumed. */
(function () {
  'use strict';
  var section = document.getElementById('season-intro');
  if (!section) return;
  var scene = document.documentElement.dataset.seasonScene || 'winter';
  var gate = scene === 'newyear' || scene === 'lunar';
  if (!gate && scene !== 'winter' && scene !== 'christmas') return;
  var snow = section.querySelector('.season-snow'), ground = section.querySelector('.season-ground');
  if (!snow || !ground) return;
  var ctx = snow.getContext('2d'), gc = ground.getContext('2d');
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var W=0,H=0,DPR=1,clock=0,last=0,raf=0,visible=true,ready=false,capRows=[],flakes=[],tracks=[],reveal=0;
  var rng = 38418;
  function rand() { rng = (Math.imul(1664525,rng)+1013904223)>>>0; return rng/4294967296; }
  function clamp(v,a,b) { return Math.min(b,Math.max(a,v)); }
  function smooth(v) { v=clamp(v,0,1); return v*v*(3-2*v); }
  function canvas(w,h) { var c=document.createElement('canvas'); c.width=w;c.height=h;return c; }
  function rgba(r,g,b,a) { return 'rgba('+r+','+g+','+b+','+a+')'; }
  function resizeCanvas(c,cx) {
    c.width=Math.round(W*DPR); c.height=Math.round(H*DPR);cx.setTransform(DPR,0,0,DPR,0,0);
  }
  var oldCaps=[];
  function measureCaps() {
    if (!W||!H) return;
    var sr=section.getBoundingClientRect();
    oldCaps=capRows;
    capRows=[];
    section.querySelectorAll('[data-season-catch], .season-name, .season-name-alt, .season-welcome, .season-line, .season-greeting').forEach(function(el) {
      if (!el.textContent.trim()) return;
      var style=getComputedStyle(el),fs=parseFloat(style.fontSize),er=el.getBoundingClientRect();
      var pad=10, scale=2, mw=Math.ceil(er.width+2*pad),mh=Math.ceil(er.height+2*pad);
      if(mw<1||mh<1)return;
      var mask=canvas(mw*scale,mh*scale),m=mask.getContext('2d',{willReadFrequently:true});
      m.scale(scale,scale);m.font=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
      m.textBaseline='alphabetic';m.fillStyle='#fff';
      var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),node,rows=new Map();
      while((node=walker.nextNode())) {
        var segments=typeof Intl.Segmenter==='function' ? Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(node.nodeValue)) : Array.from(node.nodeValue).map(function(segment,index){return {segment:segment,index:index};});
        segments.forEach(function(s){
          var range=document.createRange();range.setStart(node,s.index);range.setEnd(node,s.index+s.segment.length);
          var r=range.getBoundingClientRect();if(!r.width||!r.height)return;
          var key=Math.round(r.top*2)/2, row=rows.get(key);
          if(!row){row={left:r.left,right:r.right,top:r.top,bottom:r.bottom,chars:[]};rows.set(key,row);}
          row.left=Math.min(row.left,r.left);row.right=Math.max(row.right,r.right);row.chars.push({text:s.segment,r:r});
        });
      }
      rows.forEach(function(row){
        var text=row.chars.map(function(ch){return ch.text;}).join('');
        if(style.textTransform==='uppercase')text=text.toLocaleUpperCase();
        if('letterSpacing' in m) m.letterSpacing=style.letterSpacing==='normal'?'0px':style.letterSpacing;
        var metrics=m.measureText(text), ascent=metrics.fontBoundingBoxAscent||fs*.8, descent=metrics.fontBoundingBoxDescent||fs*.2;
        var baseline=(row.top+row.bottom+ascent-descent)/2-er.top+pad;
        var x=row.left-er.left+pad,y=baseline;
        // DOM Range gives the actual line width after indentation/centering.
        // Use per-grapheme placement for wide letter spacing on old engines.
        if(!('letterSpacing' in m)&&parseFloat(style.letterSpacing)>0) {
          row.chars.forEach(function(ch){m.fillText(style.textTransform==='uppercase'?ch.text.toLocaleUpperCase():ch.text,ch.r.left-er.left+pad,y);});
        } else { m.fillText(text,x,y,row.right-row.left+2); }
      });
      var pix=m.getImageData(0,0,mask.width,mask.height).data;
      var step=fs<32?.8:1.5, raw=[],max=clamp(fs*.032,.55,2.6), x0=er.left-sr.left-pad, y0=er.top-sr.top-pad;
      // Each column must have material under its top, and adjacent similar
      // top values. No bridges across open spaces nor tall vertical stems.
      for(var x=1;x<mw-1;x+=step) {
        var xx=Math.round(x*scale),top=-1;
        for(var y=1;y<mask.height-3;y++){
          if(pix[(y*mask.width+xx)*4+3]>(fs<32?80:130) && pix[((y+1)*mask.width+xx)*4+3]>(fs<32?62:95)){top=y/scale;break;}
        }
        raw.push({x:x+x0,y:top<0?-999:top+y0});
      }
      var prev=oldCaps.find(function(r){return r.key===el.className;});
      var list=[];
      raw.forEach(function(p,i){
        if(p.y===-999||!raw[i-1]||!raw[i+1])return;
        var a=raw[i-1].y,b=raw[i+1].y;
        var tol=fs<32?2.4:3.2;
        if((a===-999||Math.abs(a-p.y)>tol)&&(b===-999||Math.abs(b-p.y)>tol))return;
        var d=prev?prev.mean*max:Math.min(max,clock/240*max*.18);
        list.push({x:p.x,y:p.y,depth:mq.matches?max*.20:d,max:max*(.76+.24*rand()),index:i});
      });
      capRows.push({key:el.className,cols:list,mean:prev?prev.mean:0,step:step});
    });
    ready=true;
  }
  function resetFlake(f,initial){
    f.x=rand()*W;f.y=initial?rand()*H:-8-rand()*50;
    f.r=.95+Math.pow(rand(),2)*2.55;f.v=15+rand()*23;f.phase=rand()*6.283;f.a=.31+rand()*.43;f.wind=-4+rand()*9;
  }
  function deposit(f,oldY){
    if(!ready)return false;
    for(var j=0;j<capRows.length;j++){
      var cols=capRows[j].cols, lo=0, hi=cols.length;
      while(lo<hi){var mid=(lo+hi)>>1;if(cols[mid].x<f.x-2.3)lo=mid+1;else hi=mid;}
      for(var i=lo;i<cols.length && cols[i].x<=f.x+2.3;i++){
        var c=cols[i];
        if(Math.abs(c.x-f.x)>2.3)continue;
        var surface=c.y-c.depth;
        if(oldY<=surface&&f.y>=surface) {
          for(var k=Math.max(0,i-2);k<=Math.min(i+2,cols.length-1);k++){
            var n=cols[k],d=Math.abs(n.x-c.x);
            if(d<4&&Math.abs(n.y-c.y)<2.4)n.depth=Math.min(n.max,n.depth+.020*(1-d/4)*Math.min(f.r,1.5));
          }
          return true;
        }
      }
    }
    return false;
  }
  function weather(dt){
    ctx.clearRect(0,0,W,H);
    if(!mq.matches){
      flakes.forEach(function(f){
        var oldY=f.y;
        f.x+=(f.wind+Math.sin(clock*.55+f.phase)*6)*dt;f.y+=f.v*dt;
        if(f.x<-9)f.x=W+9;if(f.x>W+9)f.x=-9;
        if(deposit(f,oldY)||f.y>H+8)resetFlake(f,false);
        ctx.fillStyle=rgba(239,243,249,f.a);
        ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();
      });
    }
    capRows.forEach(function(row){
      var sum=0;
      row.cols.forEach(function(p){
        // Fine, near-invisible powder as well as visible flake impacts.
        // Slow and bounded: at most a few glyph-relative pixels after minutes.
        if(!mq.matches)p.depth=Math.min(p.max,p.depth+dt*p.max/460);
        sum+=p.depth/p.max;
      });
      row.mean=row.cols.length?sum/row.cols.length:0;
      var last=null;
      row.cols.forEach(function(p){
        if(p.depth<.16){last=null;return;}
        var a=p.depth/p.max;
        ctx.fillStyle=rgba(224,231,241,.34+.36*Math.min(1,a*2));
        ctx.beginPath();
        if(last && p.index===last.index+1 && Math.abs(p.y-last.y)<2.8 && last.depth>.16){
          ctx.moveTo(last.x,last.y+.15);ctx.lineTo(last.x,last.y-last.depth);
          ctx.quadraticCurveTo((last.x+p.x)*.5,(last.y-last.depth+p.y-p.depth)*.5-.12,p.x,p.y-p.depth);
          ctx.lineTo(p.x,p.y+.15);
        } else {
          ctx.ellipse(p.x,p.y-p.depth*.42,row.step*.5,Math.max(.23,p.depth*.62),0,0,6.283);
        }
        ctx.closePath();ctx.fill();last=p;
      });
    });
  }
  // The exact same 1536x1024 cover geometry as the gate artwork.
  var sc=1,ox=0,oy=0,windowX=0,windowY=0, floorY=0,lambW=0,moundX=0,moundY=0;
  function position(){
    sc=Math.max(W/1536,H/1024);
    ox=(W-1536*sc)*(W<=640?.68:.5);oy=(H-1024*sc)*.5;
    windowX=ox+1536*sc*.503;windowY=oy+1024*sc*.535;
    floorY=clamp(oy+1024*sc*.91,H*.82,H*.965);
    lambW=clamp(143*sc,75,155);
    moundX=clamp(ox+1536*sc*.235,76,W*.30);
    moundY=clamp(oy+1024*sc*.96,H*.89,H*.98);
  }
  function ellipse(c,x,y,rx,ry,fill){
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.283);c.fill();
  }
  function shadow(c,x,y,rx,ry,a){
    c.save();c.translate(x,y);c.scale(rx,ry);
    var g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,rgba(24,35,65,a));g.addColorStop(.55,rgba(32,45,75,a*.6));g.addColorStop(1,rgba(32,45,75,0));
    ellipse(c,0,0,1,1,g);c.restore();
  }
  // Use the original painted lamb body, with independently articulated legs.
  // Source coordinates in normalized 478x420 space, identical to the artwork.
  var lamb=new Image();lamb.src='/images/season-lamb.webp';
  var actor=canvas(550,470),ac=actor.getContext('2d');
  var body=canvas(478,420),bc=body.getContext('2d'),bodyReady=false;
  lamb.onload=function(){
    bc.save();bc.beginPath();
    // Trace the lower fleece edge; the fixed legs are excluded.
    bc.moveTo(0,0);bc.lineTo(478,0);bc.lineTo(478,270);
    bc.bezierCurveTo(454,268,432,269,421,277);bc.bezierCurveTo(403,269,396,280,383,288);
    bc.bezierCurveTo(364,278,350,291,334,290);bc.bezierCurveTo(313,283,303,297,284,294);
    bc.bezierCurveTo(259,302,233,288,209,299);bc.bezierCurveTo(189,296,176,286,157,289);
    bc.bezierCurveTo(134,268,103,278,78,264);bc.lineTo(0,262);bc.closePath();bc.clip();
    bc.drawImage(lamb,0,0,478,420);bc.restore();bodyReady=true;
    if(mq.matches&&visible)render(0);
  };
  // Sagittal leg solver: diagonally paired trot, constant backward contact
  // relative to the travelling body, and a smooth lifted recovery arc.
  var stride=.47, stance=.55, period=.68;
  function legState(travel,t,root,side,phase,bob){
    var u=(t/period+phase)%1, move=478*stride, dx, lift=0;
    if(u<stance) dx=-move*stance/2+move*u;
    else {
      var v=(u-stance)/(1-stance);
      dx=move*stance/2-move*stance*smooth(v)+move*(1-stance)*Math.sin(v*Math.PI*2)/(2*Math.PI)*.35;
      lift=48*Math.pow(Math.sin(v*Math.PI),1.3);
    }
    var foot={x:root+dx,y:420-lift}, hip={x:root,y:263+bob};
    var vx=foot.x-hip.x,vy=foot.y-hip.y,dist=Math.hypot(vx,vy);
    var l1=91,l2=93,dd=Math.min(l1+l2-.2,dist),a=(l1*l1-l2*l2+dd*dd)/(2*dd),hh=Math.sqrt(Math.max(0,l1*l1-a*a));
    var ux=vx/dist,uy=vy/dist, bend=side==='front'?-1:1;
    return {hip:hip,knee:{x:hip.x+a*ux+bend*(-uy)*hh,y:hip.y+a*uy+bend*ux*hh},foot:foot,contact:u<stance,phase:u};
  }
  // Hand-painted brush-like limb texture baked once, not generated per frame.
  var limbTex=canvas(64,120),lc=limbTex.getContext('2d');
  var grad=lc.createLinearGradient(0,0,64,0);grad.addColorStop(0,'#7d7e8c');grad.addColorStop(.25,'#b3acaa');grad.addColorStop(.54,'#d4c4b0');grad.addColorStop(.86,'#c1bbc1');grad.addColorStop(1,'#83869a');lc.fillStyle=grad;lc.fillRect(0,0,64,120);
  for(var i=0;i<260;i++){
    var lx=rand()*64,ly=rand()*120;lc.strokeStyle=rand()<.52?rgba(247,233,208,.18+rand()*.22):rgba(95,99,120,.10+rand()*.20);
    lc.lineWidth=1.2+rand()*3.5;lc.beginPath();lc.moveTo(lx-3,ly-3);lc.quadraticCurveTo(lx+3,ly-6,lx+5,ly+3);lc.stroke();
  }
  function leg(c,s,far){
    function segment(a,b,wa,wb){
      var len=Math.hypot(b.x-a.x,b.y-a.y);c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x)-Math.PI/2);
      c.beginPath();c.moveTo(-wa/2,-7);c.bezierCurveTo(-wa*.58,len*.25,-wb*.52,len*.76,-wb/2,len+4);
      c.quadraticCurveTo(0,len+9,wb/2,len+4);c.bezierCurveTo(wb*.55,len*.70,wa*.53,len*.24,wa/2,-7);c.closePath();c.clip();
      c.drawImage(limbTex,-wa*.6,-9,wa*1.2,len+20);if(far){c.fillStyle='rgba(49,62,92,.26)';c.fillRect(-wa,-10,2*wa,len+24);}
      c.restore();
    }
    segment(s.hip,s.knee,62,41);
    // The shin brush extends slightly past its endpoint. Trim that excess at
    // the hoof sole so the visible contact point and the projected stamp agree.
    c.save();c.beginPath();c.rect(-1000,-1000,2000,1000+s.foot.y+soleY);c.clip();
    segment(s.knee,s.foot,41,28);c.restore();
    c.save();c.translate(s.foot.x,s.foot.y);
    var hg=c.createLinearGradient(-14,-13,12,0);hg.addColorStop(0,far?'#555466':'#817168');hg.addColorStop(1,'#454a54');
    c.fillStyle=hg;c.beginPath();c.moveTo(-17,-4);c.quadraticCurveTo(-15,-16,-5,-18);c.lineTo(11,-13);c.lineTo(12,-2);c.quadraticCurveTo(-2,1,-17,-4);c.fill();c.restore();
  }
  // The hoof sole is the last quadratic in leg(): (12,-2), (-2,1), (-17,-4).
  // Its lowest visible point is at u=3/8, relative to the foot origin.
  // Keep the far-leg render offset and projection identical for print and shadow.
  var farLegY=-11, soleU=3/8, soleV=1-soleU;
  var soleX=12*soleV*soleV-4*soleV*soleU-17*soleU*soleU;
  var soleY=-2*soleV*soleV+2*soleV*soleU-4*soleU*soleU;
  function hoofContact(s,i,px,floor,unit){
    return {x:px+(s.foot.x+soleX)*unit,
            y:floor+(s.foot.y-420+(i<2?farLegY:0)+soleY)*unit};
  }
  var prevContacts=[false,false,false,false],lambStarted=false;
  function paintLamb(t){
    if(!bodyReady)return;
    var unit=lambW/478,speed=478*stride*unit/period;
    var start=11,et=t-start;
    if(mq.matches){et=(W*.28)/speed;}
    var center=W+lambW*.65-et*speed;
    if(et<0||center < -lambW*.7)return;
    var px=center-lambW/2,floor=floorY;
    var bob= mq.matches?0:-3-6*Math.cos((et/period)*Math.PI*4);
    var state=[legState(0,et,151,'front',0,bob),legState(0,et,352,'hind',.5,bob),legState(0,et,160,'front',.5,bob),legState(0,et,371,'hind',0,bob)];
    var dx=(center-windowX)/Math.max(1,W), warmth=.12*Math.exp(-Math.abs(dx)*4);
    // Warm local window wash and cast shadow extending away from the lamp.
    shadow(gc,center+Math.sign(dx)*lambW*.15,floor+lambW*.012,lambW*.6,lambW*.067,.40);
    state.forEach(function(s,i){
      var point=hoofContact(s,i,px,floor,unit),fx=point.x,fy=point.y;
      if(s.contact){
        shadow(gc,fx,fy,lambW*.055,lambW*.021,.51);
        if(!prevContacts[i]&&lambStarted&&!mq.matches&&fx>0&&fx<W){
          // The solver holds this projected point fixed throughout stance,
          // so a stamp made on the first sampled contact is at touchdown.
          // Store canvas coordinates once; never follow the moving animal.
          tracks.push({x:fx,y:fy,born:clock-s.phase*period,unit:unit});
        }
      }
      prevContacts[i]=s.contact;
    });lambStarted=true;
    ac.clearRect(0,0,550,470);ac.save();ac.translate(30,24);
    ac.save();ac.translate(0,farLegY);leg(ac,state[0],true);leg(ac,state[1],true);ac.restore();
    leg(ac,state[2],false);leg(ac,state[3],false);ac.drawImage(body,0,bob);
    ac.restore();
    // Directional illumination is clipped to the actual animal alpha.
    ac.globalCompositeOperation='source-atop';
    var shade=ac.createLinearGradient(windowX<center?0:550,0,windowX<center?550:0,0);
    shade.addColorStop(0,rgba(255,188,105,warmth+.04));shade.addColorStop(.48,rgba(173,183,211,.07));shade.addColorStop(1,rgba(32,48,88,.22));
    ac.fillStyle=shade;ac.fillRect(0,0,550,470);ac.globalCompositeOperation='source-over';
    gc.drawImage(actor,px-30*unit,floor-444*unit,550*unit,470*unit);
  }
  function paintTracks(){
    var life=28;
    tracks=tracks.filter(function(p){return clock-p.born<life;});
    tracks.forEach(function(p){
      var age=clamp((clock-p.born)/life,0,1);
      // Fresh powder gradually fills the shallow hollow from its edges.
      // Contrast and depression size diminish together; no hard stamped rim.
      var fill=smooth(age),remaining=1-fill,u=p.unit;
      var rx=13*u*(1-.58*fill),ry=4.8*u*(1-.48*fill);
      var a=.46*Math.pow(remaining,1.45);
      if(a<.002)return;
      gc.save();gc.translate(p.x,p.y);gc.scale(rx,ry);
      var g=gc.createRadialGradient(0,-.18,0,0,0,1);
      g.addColorStop(0,rgba(45,60,89,a));
      g.addColorStop(.50,rgba(57,73,101,a*.78));
      g.addColorStop(1,rgba(57,73,101,0));
      ellipse(gc,0,0,1,1,g);
      // A subdued cleft between the two hoof lobes. Its detail disappears
      // early as loose powder breaks the edges and fills the depression.
      var cleft=a*(1-smooth(age*1.7));
      ellipse(gc,-.34,-.06,.45,.58,rgba(43,57,88,cleft*.63));
      ellipse(gc,.34,-.06,.45,.58,rgba(43,57,88,cleft*.63));
      // Low-contrast snow inside the hollow grows inwards as the print fills.
      var powder=.18*Math.sin(Math.PI*fill)*remaining;
      ellipse(gc,0,.22,.80,.47,rgba(188,204,226,powder));
      gc.restore();
    });
  }
  // Textured mound/snowman: paint once in a fixed-resolution cache, then
  // composite at the artwork's depth. Irregular contours, cool shadow bloom,
  // low-contrast directional brush flecks, no vector-white circles.
  var mound=canvas(270,110),mc=mound.getContext('2d'),man=canvas(220,225),sm=man.getContext('2d');
  function snowShape(c,path,x,y,rx,ry){
    c.save();c.beginPath();path(c);c.clip();
    var g=c.createRadialGradient(x+rx*.36,y-ry*.42,3,x,y,rx*1.28);
    g.addColorStop(0,'#b8c9dc');g.addColorStop(.4,'#a5b9d2');g.addColorStop(.77,'#8399bd');g.addColorStop(1,'#5c7298');
    c.fillStyle=g;c.fillRect(x-rx*1.2,y-ry*1.3,rx*2.5,ry*2.6);
    for(var i=0;i<680;i++){
      var bx=x-rx+rand()*2*rx,by=y-ry+rand()*2*ry;
      c.strokeStyle=rand()<.57?rgba(224,230,235,.05+rand()*.12):rgba(69,89,127,.05+rand()*.1);
      c.lineWidth=.6+rand()*1.9;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+2,by-2,bx+3+rand()*5,by+.4);c.stroke();
    }c.restore();
  }
  snowShape(mc,function(c){c.moveTo(4,104);c.bezierCurveTo(29,96,33,83,55,78);c.bezierCurveTo(78,73,96,29,131,24);c.bezierCurveTo(164,13,181,45,202,54);c.bezierCurveTo(224,60,225,84,266,94);c.quadraticCurveTo(260,108,4,104);},135,79,135,63);
  mc.globalCompositeOperation='destination-in';var feather=mc.createLinearGradient(0,75,0,110);feather.addColorStop(0,'#fff');feather.addColorStop(.62,'rgba(255,255,255,.87)');feather.addColorStop(1,'rgba(255,255,255,0)');mc.fillStyle=feather;mc.fillRect(0,0,270,110);mc.globalCompositeOperation='source-over';
  function ball(cx,cy,rx,ry){snowShape(sm,function(c){c.moveTo(cx-rx,cy);c.bezierCurveTo(cx-rx*.9,cy-ry*.8,cx-rx*.45,cy-ry,cx+rx*.08,cy-ry);c.bezierCurveTo(cx+rx*.78,cy-ry*.91,cx+rx,cy-ry*.34,cx+rx*.99,cy);c.bezierCurveTo(cx+rx*.9,cy+ry*.7,cx+rx*.55,cy+ry,cx,cy+ry*.99);c.bezierCurveTo(cx-rx*.62,cy+ry*.88,cx-rx*.95,cy+ry*.54,cx-rx,cy);},cx,cy,rx,ry);}
  sm.lineCap='round';sm.strokeStyle='#615449';sm.lineWidth=4;
  sm.beginPath();sm.moveTo(79,138);sm.lineTo(45,108);sm.lineTo(36,83);sm.moveTo(45,108);sm.lineTo(25,105);sm.moveTo(142,139);sm.lineTo(176,110);sm.lineTo(192,86);sm.moveTo(176,110);sm.lineTo(199,105);sm.stroke();
  ball(110,174,57,46);ball(110,114,43,39);ball(108,63,35,33);
  sm.strokeStyle='#a24a40';sm.lineWidth=11;sm.beginPath();sm.moveTo(78,89);sm.quadraticCurveTo(114,101,141,89);sm.stroke();sm.strokeStyle='#813d38';sm.lineWidth=10;sm.beginPath();sm.moveTo(130,97);sm.quadraticCurveTo(138,119,132,137);sm.stroke();
  [84,127].forEach(function(x){ellipse(sm,x,57,3.8,4.1,'#434654');});[120,145,167].forEach(function(y){ellipse(sm,110,y,3.2,3.7,'#525764');});
  sm.fillStyle='#bc8865';sm.beginPath();sm.moveTo(108,67);sm.lineTo(128,71);sm.lineTo(110,77);sm.fill();
  function paintGround(){
    gc.clearRect(0,0,W,H);if(!gate)return;
    // The painted warm lattice window is x=.503, y=.535 in the original.
    var g=gc.createRadialGradient(windowX,windowY,0,windowX,windowY,115*sc);
    g.addColorStop(0,rgba(255,188,100,.085));g.addColorStop(1,rgba(255,188,100,0));gc.fillStyle=g;gc.fillRect(0,0,W,H);
    paintTracks();
    var scale=clamp(sc,.56,1.3), grow=mq.matches?.72:.24+.76*smooth(clock/130),mw=126*scale,mh=45*scale*grow;
    shadow(gc,moundX,moundY,mw*.60,8*scale,.27);
    gc.drawImage(mound,moundX-mw/2,moundY-mh,mw,mh);
    if(reveal){var sh=98*scale;gc.globalAlpha=mq.matches?1:smooth((clock-reveal)/1.9);gc.drawImage(man,moundX-sh*.44,moundY-sh-3*scale,sh*.977,sh);gc.globalAlpha=1;}
    if(!mq.matches)paintLamb(clock);
  }
  function render(dt){paintGround();weather(dt);}
  function resize(){
    W=section.clientWidth;H=section.clientHeight;if(!W||!H)return;
    DPR=Math.min(2,window.devicePixelRatio||1);resizeCanvas(snow,ctx);resizeCanvas(ground,gc);
    position();tracks=[];prevContacts=[false,false,false,false];lambStarted=false;flakes=[];var count=clamp(Math.round(W*H/11500),32,100);
    for(var i=0;i<count;i++){var f={};resetFlake(f,true);flakes.push(f);}
    if(ready||mq.matches)measureCaps();render(0);
  }
  function frame(now){
    if(!visible||document.hidden||mq.matches){raf=0;last=0;return;}
    if(last && now-last<30){raf=requestAnimationFrame(frame);return;}
    var dt=last?clamp((now-last)/1000,0,.10):0;last=now;clock+=dt;
    if(clock>1.6&&!ready)measureCaps();
    render(dt);raf=requestAnimationFrame(frame);
  }
  function running(){
    var on=visible&&!document.hidden;
    section.dataset.seasonActive=String(on);
    if(on&&!mq.matches){if(!raf){last=0;raf=requestAnimationFrame(frame);}}
    else {if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(on&&mq.matches){measureCaps();render(0);}}
  }
  var timer;
  function resized(){clearTimeout(timer);timer=setTimeout(resize,140);}
  // Do not continually remeasure layout. Fonts and actual container changes
  // are the only measurement triggers after the introductory transition.
  window.addEventListener('resize',resized,{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(resized).observe(section);
  if(document.fonts)document.fonts.ready.then(function(){if(ready||mq.matches)measureCaps();});
  if('IntersectionObserver' in window)new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;running();},{threshold:.01}).observe(section);
  document.addEventListener('visibilitychange',running);
  if(mq.addEventListener)mq.addEventListener('change',running);else if(mq.addListener)mq.addListener(running);
  // Gentle local brushing on text; pointer or touch can uncover the snowman.
  function pointer(e){
    if(e.pointerType==='touch'&&e.type==='pointermove')return;
    var r=section.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(!mq.matches)capRows.forEach(function(row){row.cols.forEach(function(p){var d=Math.hypot(x-p.x,y-p.y);if(d<14)p.depth=Math.max(0,p.depth-(1-d/14)*.45);});});
    if(gate&&!reveal&&Math.abs(x-moundX)<70&&Math.abs(y-moundY)<85){reveal=Math.max(.001,clock);if(mq.matches)render(0);}
  }
  section.addEventListener('pointermove',pointer,{passive:true});section.addEventListener('pointerdown',pointer,{passive:true});
  resize();running();
})();
