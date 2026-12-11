/* ==========================================================================
   Motion extras for tianshihao.org (2026-12-11, from Hao's reference
   video of product-UI micro-interactions; demo approved same day).
   Three patterns, adapted to this site's surfaces:
   - Language switcher: a filled thumb slides under the current
     language and previews under the hovered/focused one.
   - Copy-email buttons beside the homepage Contact addresses:
     Copy -> check + Copied, reverting after 1.6s.
   - Publications research-line groups: smooth accordion
     collapse/expand. Groups start OPEN (the full list stays visible
     for committees); collapsing is the visitor's choice.
   Progressive enhancement throughout: without JS (or with reduced
   motion for the sliding parts) every surface keeps its static form.
   ========================================================================== */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- language pill: sliding thumb ---------- */
  (function langPill() {
    var nav = document.querySelector(".hb-lang-links");
    if (!nav) return;
    var items = Array.prototype.slice.call(
      nav.querySelectorAll("a, .hb-lang-cur")
    );
    var cur = nav.querySelector(".hb-lang-cur");
    if (!cur || items.length < 2) return;
    var thumb = document.createElement("span");
    thumb.className = "hb-lang-thumb";
    thumb.setAttribute("aria-hidden", "true");
    nav.insertBefore(thumb, nav.firstChild);
    nav.classList.add("hb-lang-links--pill");
    function move(el) {
      thumb.style.width = el.offsetWidth + "px";
      thumb.style.transform = "translateX(" + el.offsetLeft + "px)";
    }
    move(cur);
    /* Fonts can shift widths after first paint; settle once loaded. */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { move(cur); });
    }
    window.addEventListener("resize", function () { move(cur); });
    if (reduced) return;
    items.forEach(function (el) {
      el.addEventListener("mouseenter", function () { move(el); });
      el.addEventListener("focus", function () { move(el); });
    });
    nav.addEventListener("mouseleave", function () { move(cur); });
    nav.addEventListener("focusout", function () { move(cur); });
  })();

  /* ---------- copy-email buttons (homepage Contact) ---------- */
  (function copyEmail() {
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    var labels = {
      en: ["Copy", "✓ Copied"],
      zh: ["复制", "✓ 已复制"],
      ja: ["コピー", "✓ コピー済み"]
    }[lang] || ["Copy", "✓ Copied"];
    var links = document.querySelectorAll(
      '.v4-home .v4-prose a[href^="mailto:"]'
    );
    links.forEach(function (a) {
      var email = a.getAttribute("href").replace(/^mailto:/, "").split("?")[0];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-email-btn";
      btn.textContent = labels[0];
      btn.setAttribute("aria-label", labels[0] + " " + email);
      a.after(btn);
      var timer = null;
      btn.addEventListener("click", function () {
        function done() {
          btn.textContent = labels[1];
          btn.classList.add("done");
          clearTimeout(timer);
          timer = setTimeout(function () {
            btn.textContent = labels[0];
            btn.classList.remove("done");
          }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done, function () {});
        }
      });
    });
  })();

  /* ---------- publications groups: accordion ---------- */
  (function pubAccordion() {
    var heads = document.querySelectorAll(
      ".flex.flex-col.items-center .pub-group-title"
    );
    heads.forEach(function (h) {
      var box = h.parentElement;
      var items = Array.prototype.slice.call(box.children).filter(function (el) {
        return el !== h;
      });
      if (!items.length) return;
      var body = document.createElement("div");
      body.className = "pub-acc-body";
      var inner = document.createElement("div");
      inner.className = "pub-acc-inner";
      box.insertBefore(body, items[0]);
      items.forEach(function (el) { inner.appendChild(el); });
      body.appendChild(inner);

      var meta = document.createElement("span");
      meta.className = "pub-acc-meta";
      meta.innerHTML =
        '<span class="pub-acc-count">' + items.length + "</span>" +
        '<span class="pub-acc-chev" aria-hidden="true">▾</span>';
      h.appendChild(meta);
      h.classList.add("pub-acc-head", "open");
      h.setAttribute("role", "button");
      h.setAttribute("tabindex", "0");
      h.setAttribute("aria-expanded", "true");

      var open = true;
      function toggle() {
        open = !open;
        h.classList.toggle("open", open);
        h.setAttribute("aria-expanded", String(open));
        if (reduced) {
          body.style.height = open ? "" : "0px";
          return;
        }
        if (open) {
          body.style.height = inner.offsetHeight + "px";
          body.addEventListener("transitionend", function clear(e) {
            if (e.propertyName === "height") {
              body.style.height = "";
              body.removeEventListener("transitionend", clear);
            }
          });
        } else {
          body.style.height = inner.offsetHeight + "px";
          /* Force reflow so the collapse transitions from full height. */
          void body.offsetHeight;
          body.style.height = "0px";
        }
      }
      h.addEventListener("click", toggle);
      h.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  })();
})();
