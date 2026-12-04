/* The Angry Penne · interactions */
(function () {
  "use strict";
  var AP = window.AP;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Dishes without the restaurant's own photo get a sample photo, always labelled as one
  AP.items.forEach(function (it) {
    var sp = AP.samplePhotos && AP.samplePhotos[it.id];
    if (!it.img && sp) { it.img = sp.img; it.sample = sp; }
  });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['’]/g, ""); }
  function icon(id, cls) { return '<svg class="icon ' + (cls || "") + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }

  /* ---------- Saipan time (ChST = UTC+10, no DST) ---------- */
  function saipanNow() {
    var t = new Date(Date.now() + 10 * 3600 * 1000);
    return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate(), wd: t.getUTCDay(), h: t.getUTCHours(), m: t.getUTCMinutes(), s: t.getUTCSeconds() };
  }
  function toMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1]); }
  function fmtTime(hhmm, noSuffix) {
    var p = hhmm.split(":"), h = +p[0], m = +p[1];
    var suf = h >= 12 && h < 24 ? "PM" : "AM", h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (m ? ":" + pad(m) : "") + (noSuffix ? "" : " " + suf);
  }
  function period(hhmm) { var h = +hhmm.split(":")[0]; return h >= 12 && h < 24 ? "PM" : "AM"; }
  function fmtRange(s) {
    return period(s.open) === period(s.close) ? fmtTime(s.open, true) + "–" + fmtTime(s.close) : fmtTime(s.open) + " – " + fmtTime(s.close);
  }
  function dayHours(wd) { for (var i = 0; i < AP.hours.length; i++) if (AP.hours[i].day === wd) return AP.hours[i].sessions; return []; }

  function getStatus() {
    var n = saipanNow(), nm = n.h * 60 + n.m, today = dayHours(n.wd), i, s;
    for (i = 0; i < today.length; i++) {
      s = today[i];
      if (nm >= toMin(s.open) && nm < toMin(s.close)) {
        var left = toMin(s.close) - nm;
        return { cls: left <= 45 ? "is-soon" : "is-open", text: left <= 45 ? "Closing soon" : "Open now", detail: s.name + " until " + fmtTime(s.close), now: i };
      }
    }
    for (i = 0; i < today.length; i++) {
      s = today[i];
      if (toMin(s.open) > nm) {
        var mins = toMin(s.open) - nm;
        return { cls: mins <= 60 ? "is-soon" : "is-closed", text: mins <= 60 ? "Opens soon" : "Closed", detail: "Opens " + fmtTime(s.open) + " for " + s.name.toLowerCase() };
      }
    }
    for (var k = 1; k <= 7; k++) {
      var wd = (n.wd + k) % 7, ss = dayHours(wd);
      if (ss.length) return { cls: "is-closed", text: today.length ? "Closed" : "Closed today", detail: "Opens " + (k === 1 ? "tomorrow" : DAYS[wd]) + " " + fmtTime(ss[0].open) };
    }
    return { cls: "is-closed", text: "Closed", detail: "" };
  }

  /* ---------- Split headings into words for the reveal ---------- */
  function initSplit() {
    $$("[data-split]").forEach(function (el) {
      var i = 0;
      function walk(node, into) {
        Array.prototype.slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            c.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { into.appendChild(document.createTextNode(" ")); return; }
              var w = document.createElement("span"); w.className = "w";
              var inner = document.createElement("span"); inner.style.setProperty("--i", i++); inner.textContent = part;
              w.appendChild(inner); into.appendChild(w);
            });
          } else if (c.nodeType === 1) {
            var clone = c.cloneNode(false); walk(c, clone); into.appendChild(clone);
          }
        });
      }
      var frag = document.createElement("div");
      walk(el, frag);
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      el.innerHTML = "";
      while (frag.firstChild) el.appendChild(frag.firstChild);
      $$(".w", el).forEach(function (w) { w.setAttribute("aria-hidden", "true"); });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealIO;
  function observeReveal(els) {
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (e) { e.classList.add("is-in"); setTimeout(function () { e.dispatchEvent(new CustomEvent("revealed")); }, 0); });
      return;
    }
    if (!revealIO) revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); en.target.dispatchEvent(new CustomEvent("revealed")); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    els.forEach(function (e) { revealIO.observe(e); });
  }
  function initReveal() { observeReveal($$(".reveal, [data-split]").filter(function (e) { return !e.classList.contains("is-in"); })); }

  /* ---------- Header, progress, nav highlight ---------- */
  function initHeader() {
    var header = $("[data-header]"), bar = $("[data-progress]"), lastY = 0, ticking = false;
    function update() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      header.classList.toggle("is-solid", y > 40);
      header.classList.toggle("is-hidden", y > 640 && y > lastY + 4 && !document.querySelector("dialog[open]"));
      if (y < lastY - 4) header.classList.remove("is-hidden");
      lastY = y;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
    var links = $$(".primary-nav a");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      links.forEach(function (a) { var t = $(a.getAttribute("href")); if (t) io.observe(t); });
    }
  }

  /* ---------- Hero slideshow ---------- */
  function initHero() {
    var slides = $$(".hero-slide"), dotsWrap = $("[data-hero-dots]"), idx = 0, timer, MS = 7000;
    if (!slides.length) return;
    document.documentElement.style.setProperty("--hero-ms", MS + "ms");
    dotsWrap.innerHTML = slides.map(function (s, i) {
      return '<button class="hero-dot' + (i === 0 ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(s.getAttribute("data-name")) + "</button>";
    }).join("");
    var dots = $$(".hero-dot", dotsWrap);
    function go(i) {
      slides[idx].classList.remove("is-active");
      dots[idx].classList.remove("is-active"); dots[idx].setAttribute("aria-selected", "false");
      idx = (i + slides.length) % slides.length;
      var img = $("img", slides[idx]); if (img.loading === "lazy") img.loading = "eager";
      slides[idx].classList.add("is-active");
      void dots[idx].offsetWidth; // restart the progress fill
      dots[idx].classList.add("is-active"); dots[idx].setAttribute("aria-selected", "true");
      schedule();
    }
    function schedule() { clearTimeout(timer); if (!reduceMotion) timer = setTimeout(function () { go(idx + 1); }, MS); }
    dots.forEach(function (d) { d.addEventListener("click", function () { go(+d.getAttribute("data-i")); }); });
    document.addEventListener("visibilitychange", function () { if (document.hidden) clearTimeout(timer); else schedule(); });
    schedule();
  }

  /* ---------- Clock + status ---------- */
  function initClock() {
    var clock = $("[data-clock]"), day = $("[data-clock-day]"), pill = $("[data-status-pill]"), ptext = $("[data-status-text]"), sess = $("[data-today-sessions]");
    function tick() {
      var n = saipanNow(), h12 = n.h % 12 === 0 ? 12 : n.h % 12;
      if (clock) clock.innerHTML = h12 + ":" + pad(n.m) + "<small>" + (n.h < 12 ? "AM" : "PM") + "</small>";
      var st = getStatus();
      if (day) day.textContent = DAYS[n.wd] + " · " + st.detail;
      if (pill) { pill.className = "status-pill " + st.cls; ptext.textContent = st.text; }
      if (sess) {
        var ss = dayHours(n.wd);
        sess.innerHTML = ss.length ? ss.map(function (s, i) { return '<div class="' + (st.now === i ? "is-now" : "") + '"><dt>' + esc(s.name) + "</dt><dd>" + fmtRange(s) + "</dd></div>"; }).join("") : "<div><dt>Today</dt><dd>Closed Tuesdays</dd></div>";
      }
    }
    tick(); setInterval(tick, 15000);
  }

  /* ---------- Hours (table + footer) ---------- */
  function sessionsLabel(ss) { return ss.length ? ss.map(fmtRange).join(" · ") : "Closed"; }
  function initHours() {
    var order = [1, 2, 3, 4, 5, 6, 0], today = saipanNow().wd;
    var table = $("[data-hours-table]");
    if (table) table.innerHTML = "<tbody>" + order.map(function (d) {
      var ss = dayHours(d);
      return '<tr class="' + (d === today ? "is-today" : "") + '"><th scope="row">' + DAYS[d] + '</th><td class="' + (ss.length ? "" : "closed") + '">' + sessionsLabel(ss) + "</td></tr>";
    }).join("") + "</tbody>";
    var groups = [];
    order.forEach(function (d) {
      var key = sessionsLabel(dayHours(d)), g = groups.filter(function (x) { return x.key === key; })[0];
      if (g) g.days.push(DAYS_SHORT[d]); else groups.push({ key: key, days: [DAYS_SHORT[d]] });
    });
    var foot = $("[data-footer-hours]");
    if (foot) foot.innerHTML = groups.map(function (g) { return "<li><span>" + g.days.join(", ") + "</span><span>" + g.key + "</span></li>"; }).join("");
  }

  /* ---------- Ticker: duplicate for a seamless loop ---------- */
  function initTicker() {
    var t = $("[data-ticker]"); if (!t) return;
    var html = t.innerHTML; t.innerHTML = html + html;
    $$("span", t).slice(t.children.length / 2).forEach(function (s) { s.setAttribute("aria-hidden", "true"); });
  }

  /* ---------- Quick view modal ---------- */
  var modal, modalBody;
  function sectionName(id) { for (var i = 0; i < AP.sections.length; i++) if (AP.sections[i].id === id) return AP.sections[i].name; return ""; }
  function tagLabel(t) { return { favorite: "Guest favorite", share: "Good to share", "pre-order": "Pre-order", confirm: "Name to confirm", spicy: "Heat", seafood: "Seafood" }[t] || t; }
  function tagsHtml(it) { return (it.tags || []).map(function (t) { return '<span class="tag tag-' + esc(t) + '">' + esc(tagLabel(t)) + "</span>"; }).join(""); }
  function openModal(html) {
    modalBody.innerHTML = html;
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
  }
  function closeModal() { if (modal.open && modal.close) modal.close(); else modal.removeAttribute("open"); }
  function quickView(it) {
    openModal('<div class="qv' + (it.img ? "" : " no-img") + '">' +
      (it.img ? '<div class="qv-media"><img src="' + esc(it.img) + '" alt="' + esc((it.sample ? "Sample photo of a dish like the " : "") + it.name) + '"' + (it.imgPos ? ' style="object-position:' + esc(it.imgPos) + '"' : "") + ">" +
        (it.sample ? '<p class="qv-sample">Sample photo · not The Angry Penne’s dish · <a href="' + esc(it.sample.url) + '" target="_blank" rel="noopener">' + esc(it.sample.by) + " / Pexels</a></p>" : "") +
        "</div>" : "") +
      '<div class="qv-body"><p class="label" style="color:var(--tomato)">' + esc(sectionName(it.section)) + "</p>" +
      '<h2 id="modal-title">' + esc(it.name) + "</h2>" +
      (it.tags && it.tags.length ? '<div class="qv-tags">' + tagsHtml(it) + "</div>" : "") +
      "<p>" + esc(it.desc) + "</p>" +
      '<p class="qv-src"><strong>' + priceLabel(it) + '.</strong> Source: ' + esc(it.source) + ".</p>" +
      '<div class="btn-row"><a class="btn btn-tomato" href="tel:' + AP.phone + '">' + icon("i-phone") + " Ask about it</a>" +
      '<a class="btn btn-ghost" href="#reserve" data-modal-close>Book a table</a></div></div></div>');
  }
  function initModal() {
    modal = $("[data-modal]"); modalBody = $("[data-modal-body]");
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-modal-close]")) closeModal();
    });
  }
  function priceLabel(it) {
    if (it.price == null) return "Ask for price";
    return String(it.price).split("/").map(function (p) { var n = Number(p); return "$" + (n % 1 ? n.toFixed(2) : n); }).join(" / ");
  }
  function findItem(id) { for (var i = 0; i < AP.items.length; i++) if (AP.items[i].id === id) return AP.items[i]; return null; }

  /* ---------- Favorites carousel ---------- */
  function initCarousel() {
    var track = $("[data-car-track]"), vp = $("[data-car-viewport]"), count = $("[data-car-count]"), bar = $("[data-car-bar]");
    if (!track) return;
    var items = AP.favorites.map(findItem).filter(Boolean), total = items.length;
    track.innerHTML = items.map(function (it, i) {
      return '<article class="slide" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + total + '">' +
        '<div class="slide-media"><img src="' + esc(it.img) + '" alt="' + esc(it.name) + '" loading="lazy"></div>' +
        '<span class="slide-num">' + pad(i + 1) + "</span>" +
        '<div class="slide-body"><h3 class="slide-name">' + esc(it.name) + "</h3>" +
        '<p class="slide-price">' + priceLabel(it) + "</p>" +
        '<p class="slide-desc">' + esc(it.desc) + "</p>" +
        '<div class="slide-foot"><span class="source-tag">Source: ' + esc(it.source) + "</span>" +
        '<button class="btn btn-glass btn-sm" type="button" data-qv="' + it.id + '">Quick look ' + icon("i-arrow") + "</button></div></div></article>";
    }).join("");
    var slides = $$(".slide", track);
    function current() {
      var x = vp.scrollLeft, best = 0, bd = Infinity;
      slides.forEach(function (s, i) { var d = Math.abs(s.offsetLeft - track.offsetLeft - x); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function update() {
      var c = current(), max = vp.scrollWidth - vp.clientWidth;
      count.textContent = pad(c + 1) + " / " + pad(total);
      bar.style.transform = "scaleX(" + Math.max(1 / total, max > 0 ? (vp.scrollLeft / max) : 1) + ")";
    }
    function go(i) {
      i = Math.max(0, Math.min(total - 1, i));
      vp.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
    }
    $("[data-car-prev]").addEventListener("click", function () { go(current() - 1); });
    $("[data-car-next]").addEventListener("click", function () { go(current() + 1); });
    vp.addEventListener("scroll", function () { requestAnimationFrame(update); }, { passive: true });
    vp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
    });
    track.addEventListener("click", function (e) { var b = e.target.closest("[data-qv]"); if (b) quickView(findItem(b.getAttribute("data-qv"))); });
    // Mouse drag-to-scroll
    var down = false, startX = 0, startL = 0, moved = false;
    vp.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.target.closest("button")) return; down = true; moved = false; startX = e.clientX; startL = vp.scrollLeft; });
    addEventListener("pointermove", function (e) {
      if (!down) return; var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; vp.classList.add("is-dragging"); }
      vp.scrollLeft = startL - dx;
    });
    addEventListener("pointerup", function () { if (!down) return; down = false; vp.classList.remove("is-dragging"); if (moved) go(current()); });
    update();
  }

  /* ---------- Menu ---------- */
  function initMenu() {
    var list = $("[data-menu-list]"), chipsEl = $("[data-menu-chips]"), q = $("[data-menu-q]");
    if (!list) return;
    var state = { section: "all", q: "" };
    var counts = {}; AP.items.forEach(function (i) { counts[i.section] = (counts[i.section] || 0) + 1; });
    chipsEl.innerHTML = '<button class="chip-btn" type="button" data-sec="all" aria-pressed="true">All<span class="count">' + AP.items.length + "</span></button>" +
      AP.sections.map(function (s) { return '<button class="chip-btn" type="button" data-sec="' + s.id + '" aria-pressed="false">' + esc(s.name) + '<span class="count">' + (counts[s.id] || 0) + "</span></button>"; }).join("");
    function matches(it) {
      if (state.section !== "all" && it.section !== state.section) return false;
      if (!state.q) return true;
      var hay = norm(it.name + " " + it.desc + " " + sectionName(it.section) + " " + (it.tags || []).join(" "));
      return norm(state.q).split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; });
    }
    function dishHtml(it) {
      return '<article class="dish" id="dish-' + it.id + '" tabindex="0" role="button" aria-label="' + esc(it.name) + ', details" data-dish="' + it.id + '">' +
        '<div class="dish-thumb' + (it.sample ? " is-sample" : "") + '">' + (it.img ? '<img src="' + esc(it.img) + '" alt="" loading="lazy"' + (it.imgPos ? ' style="object-position:' + esc(it.imgPos) + (it.thumbZoom ? ";transform:scale(" + it.thumbZoom + ");transform-origin:" + esc(it.imgPos) : "") + '"' : "") + ">" : '<svg aria-hidden="true"><use href="#mark"/></svg>') + "</div>" +
        "<div><h4 class=\"dish-name\">" + esc(it.name) + tagsHtml(it) + "</h4>" +
        '<p class="dish-desc">' + esc(it.desc) + '</p><span class="dish-src">Source: ' + esc(it.source) +
        (it.sample ? " · Sample photo, not the restaurant's own" : "") + "</span></div>" +
        '<span class="dish-price' + (it.price == null ? " is-ask" : "") + '">' + priceLabel(it) + '</span></article>';
    }
    function render() {
      var html = "";
      AP.sections.forEach(function (s) {
        var its = AP.items.filter(function (i) { return i.section === s.id && matches(i); });
        if (!its.length) return;
        html += '<div class="menu-group"><div class="menu-group-head"><h3>' + esc(s.name) + "</h3><p>" + esc(s.blurb) + "</p></div>" + its.map(dishHtml).join("") + "</div>";
      });
      list.innerHTML = html || '<p class="menu-empty">No dishes match “' + esc(state.q) + '”. Call <a href="tel:' + AP.phone + '">' + AP.phoneDisplay + "</a> to ask what's on today.</p>";
      if (!reduceMotion) $$(".dish", list).forEach(function (d, i) { d.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: Math.min(i * 40, 400), easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); });
    }
    chipsEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-sec]"); if (!b) return;
      state.section = b.getAttribute("data-sec");
      $$("[data-sec]", chipsEl).forEach(function (c) { c.setAttribute("aria-pressed", c === b); });
      render();
    });
    q.addEventListener("input", function () { state.q = q.value.trim(); render(); });
    list.addEventListener("click", function (e) { var d = e.target.closest("[data-dish]"); if (d && !e.target.closest("a")) quickView(findItem(d.getAttribute("data-dish"))); });
    list.addEventListener("keydown", function (e) { var d = e.target.closest("[data-dish]"); if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); quickView(findItem(d.getAttribute("data-dish"))); } });
    render();
    var fm = $("[data-footer-menu]");
    if (fm) fm.innerHTML = AP.sections.map(function (s) { return '<li><a href="#menu" data-jump-sec="' + s.id + '">' + esc(s.name) + "</a></li>"; }).join("");
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-jump-sec]"); if (!a) return;
      var b = $('[data-sec="' + a.getAttribute("data-jump-sec") + '"]', chipsEl); if (b) b.click();
    });
    window.__apMenuFilter = function (sec) { var b = $('[data-sec="' + sec + '"]', chipsEl); if (b) b.click(); };
  }

  /* ---------- Gallery + lightbox ---------- */
  function initGallery() {
    var grid = $("[data-gallery]"), lb = $("[data-lightbox]"); if (!grid) return;
    var G = AP.gallery, idx = 0;
    grid.innerHTML = G.map(function (g, i) {
      return '<button class="g-item reveal" type="button" style="--d:' + (i % 3) * 0.08 + 's" data-g="' + i + '" aria-label="Open photo: ' + esc(g.cap) + '"><figure style="margin:0"><img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" width="' + g.w + '" height="' + g.h + '" loading="lazy"><figcaption>' + esc(g.cap) + "</figcaption></figure></button>";
    }).join("");
    observeReveal($$(".g-item", grid));
    var img = $("[data-lb-img]"), cap = $("[data-lb-cap]");
    function show(i) {
      idx = (i + G.length) % G.length;
      img.src = G[idx].src; img.alt = G[idx].alt; cap.textContent = G[idx].cap + "  ·  " + (idx + 1) + " / " + G.length;
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    }
    grid.addEventListener("click", function (e) { var b = e.target.closest("[data-g]"); if (!b) return; show(+b.getAttribute("data-g")); lb.showModal ? lb.showModal() : lb.setAttribute("open", ""); });
    $("[data-lb-prev]").addEventListener("click", function () { show(idx - 1); });
    $("[data-lb-next]").addEventListener("click", function () { show(idx + 1); });
    $("[data-lb-close]").addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1); });
    var tx = 0;
    lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- Booking request helper ---------- */
  function initReserve() {
    var form = $("[data-reserve-form]"); if (!form) return;
    var date = $("#r-date"), time = $("#r-time"), size = $("#r-size"), err = $("[data-form-error]");
    var ok = $("[data-reserve-success]"), sum = $("[data-reserve-summary]"), txt = $("[data-reserve-text]");
    var n = saipanNow(), todayISO = n.y + "-" + pad(n.mo) + "-" + pad(n.d);
    date.min = todayISO;
    var mx = new Date(Date.UTC(n.y, n.mo - 1, n.d + 90)); date.max = mx.getUTCFullYear() + "-" + pad(mx.getUTCMonth() + 1) + "-" + pad(mx.getUTCDate());
    var opts = ""; for (var i = 1; i <= 12; i++) opts += '<option value="' + i + '"' + (i === 2 ? " selected" : "") + ">" + i + (i === 1 ? " guest" : " guests") + "</option>";
    size.innerHTML = opts + '<option value="13+">13+ (group)</option>';
    function wdOf(iso) { var p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay(); }
    function slots() {
      if (!date.value) { time.innerHTML = '<option value="">Pick a date first</option>'; return; }
      var wd = wdOf(date.value), ss = dayHours(wd), nowMin = date.value === todayISO ? saipanNow().h * 60 + saipanNow().m + 30 : -1;
      if (!ss.length) { time.innerHTML = '<option value="">Closed on ' + DAYS[wd] + "s</option>"; return; }
      var html = '<option value="">Choose a time</option>';
      ss.forEach(function (s) {
        var group = "";
        for (var m = toMin(s.open); m <= toMin(s.close) - 60; m += 30) {
          if (m < nowMin) continue;
          var hh = pad(Math.floor(m / 60)) + ":" + pad(m % 60);
          group += '<option value="' + hh + '">' + fmtTime(hh) + "</option>";
        }
        if (group) html += '<optgroup label="' + esc(s.name) + '">' + group + "</optgroup>";
      });
      time.innerHTML = html === '<option value="">Choose a time</option>' ? '<option value="">No times left today</option>' : html;
    }
    date.addEventListener("change", slots);
    function fail(msg, field) { err.textContent = msg; err.hidden = false; if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); } }
    form.addEventListener("input", function (e) { e.target.removeAttribute("aria-invalid"); err.hidden = true; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim()) return fail("Please add your name.", f.name);
      if (f.phone.value.replace(/\D/g, "").length < 7) return fail("Please add a phone number the restaurant can call back.", f.phone);
      if (!date.value) return fail("Please choose a date.", date);
      if (!time.value) return fail(dayHours(wdOf(date.value)).length ? "Please choose a time." : "The Angry Penne is closed on Tuesdays. Please pick another day.", dayHours(wdOf(date.value)).length ? time : date);
      var wd = wdOf(date.value), p = date.value.split("-");
      var nice = DAYS[wd] + ", " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+p[1] - 1] + " " + (+p[2]);
      var occ = (form.querySelector("[name=occasion]:checked") || {}).value || "Dinner";
      var guests = f.size.value === "13+" ? "13+ guests" : f.size.value + (f.size.value === "1" ? " guest" : " guests");
      sum.textContent = guests + " · " + nice + " · " + fmtTime(time.value);
      txt.textContent = "Hi! I'd like to request a table at The Angry Penne.\n" +
        "Name: " + f.name.value.trim() + "\nPhone: " + f.phone.value.trim() + "\nWhen: " + nice + " at " + fmtTime(time.value) +
        "\nGuests: " + guests + "\nOccasion: " + occ +
        (f.tiramisu.checked ? "\nCould you please save tiramisu for our table?" : "") +
        (f.notes.value.trim() ? "\nNotes: " + f.notes.value.trim() : "");
      form.hidden = true; ok.hidden = false; ok.focus();
      ok.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
    $("[data-reserve-copy]").addEventListener("click", function () {
      var b = this, label = $("span", b), t = txt.textContent;
      function done() { label.textContent = "Copied"; setTimeout(function () { label.textContent = "Copy request"; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { fallback(); });
      else fallback();
      function fallback() { var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { } ta.remove(); }
    });
    $("[data-reserve-reset]").addEventListener("click", function () { form.reset(); slots(); ok.hidden = true; form.hidden = false; $("#r-name").focus(); });
  }

  /* ---------- Visit: map + links ---------- */
  function initVisit() {
    $$("[data-dir-link]").forEach(function (a) { a.href = AP.mapsDir; });
    $$("[data-map-link], [data-reviews-link]").forEach(function (a) { a.href = AP.mapsPlace; });
    var frame = $("[data-map]"); if (!frame) return;
    function load() { if (!frame.src || frame.src === "about:blank") frame.src = AP.mapsEmbed; }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: "400px" });
      io.observe(frame);
    } else load();
  }

  /* ---------- Ratings ---------- */
  function initRatings() {
    var wrap = $("[data-ratings]"), topics = $("[data-topics]");
    if (wrap) {
      wrap.innerHTML = AP.ratings.map(function (r, i) {
        var stars = "", pct = r.pct ? r.score : (r.score / r.of) * 100;
        for (var k = 0; k < 5; k++) stars += icon("i-star");
        return '<a class="rating reveal" style="--d:' + i * 0.08 + 's" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
          '<span class="rating-site">' + esc(r.site) + "</span>" +
          '<span class="rating-score" data-count="' + r.score + '" data-dec="' + (r.pct ? 0 : 1) + '">0' + "</span>" +
          '<span class="stars" aria-hidden="true"><span class="stars-base">' + stars + '</span><span class="stars-fill" style="width:' + pct + '%">' + stars + "</span></span>" +
          '<span class="rating-meta">' + esc(r.label) + "</span></a>";
      }).join("");
      $$("[data-count]", wrap).forEach(function (el) {
        var r = AP.ratings[$$("[data-count]", wrap).indexOf(el)];
        el.setAttribute("aria-label", r.label);
        var suffix = r.pct ? "<small>%</small>" : "<small>/5</small>";
        el.innerHTML = (r.pct ? "0" : "0.0") + suffix;
        el.parentNode.addEventListener("revealed", function () { countUp(el, r.score, r.pct ? 0 : 1, suffix); });
      });
      observeReveal($$(".rating", wrap));
    }
    if (topics) {
      var max = Math.max.apply(null, AP.topics.map(function (t) { return t.n; }));
      topics.innerHTML = AP.topics.map(function (t) { return "<li><span>" + esc(t.name) + "</span><b>" + t.n + '</b><span class="bar"><span data-w="' + (t.n / max * 100) + '%"></span></span></li>'; }).join("");
      var card = topics.closest(".topics-card");
      card.addEventListener("revealed", function () { $$("[data-w]", topics).forEach(function (b, i) { setTimeout(function () { b.style.width = b.getAttribute("data-w"); }, 150 + i * 120); }); });
      if (reduceMotion || !("IntersectionObserver" in window)) $$("[data-w]", topics).forEach(function (b) { b.style.width = b.getAttribute("data-w"); });
    }
  }
  function countUp(el, to, dec, suffix) {
    if (reduceMotion) { el.innerHTML = to.toFixed(dec) + suffix; return; }
    var t0 = performance.now(), D = 1400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4);
      el.innerHTML = (to * e).toFixed(dec) + suffix;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Command palette (Ctrl/⌘ K) ---------- */
  function initPalette() {
    var pal = $("[data-palette]"), input = $("[data-palette-input]"), list = $("[data-palette-list]");
    if (!pal) return;
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    $$("[data-kbd]").forEach(function (k) { k.textContent = isMac ? "⌘K" : "Ctrl K"; });
    var actions = [
      { name: "Call (670) 287-3245", sub: "Bookings, pickup and delivery", ico: "i-phone", href: "tel:" + AP.phone },
      { name: "Book a table", sub: "Prepare a booking request", ico: "i-calendar", href: "#reserve" },
      { name: "Get directions", sub: "Victoria Plaza, Second Floor", ico: "i-pin", href: AP.mapsDir, ext: true },
      { name: "Hours", sub: "Lunch & dinner, closed Tuesdays", ico: "i-calendar", href: "#visit" },
      { name: "Facebook page", sub: "News, closures and specials", ico: "i-facebook", href: AP.facebook, ext: true }
    ];
    var results = [], sel = 0;
    function search(q) {
      q = norm(q.trim());
      var dishes = AP.items.filter(function (i) { return !q || norm(i.name + " " + i.desc + " " + sectionName(i.section)).indexOf(q) > -1; });
      var secs = AP.sections.filter(function (s) { return !q || norm(s.name + " " + s.blurb).indexOf(q) > -1; });
      var acts = actions.filter(function (a) { return !q || norm(a.name + " " + a.sub).indexOf(q) > -1; });
      var out = [];
      if (dishes.length) { out.push({ group: "Dishes" }); dishes.slice(0, 8).forEach(function (d) { out.push({ name: d.name, sub: sectionName(d.section) + " · " + priceLabel(d), img: d.img, dish: d.id }); }); }
      if (secs.length) { out.push({ group: "Menu sections" }); secs.forEach(function (s) { out.push({ name: s.name, sub: s.blurb, ico: "i-fork", sec: s.id }); }); }
      if (acts.length) { out.push({ group: "Actions" }); acts.forEach(function (a) { out.push(a); }); }
      return out;
    }
    function render() {
      results = search(input.value);
      var selectable = results.filter(function (r) { return !r.group; });
      sel = Math.min(sel, Math.max(0, selectable.length - 1));
      var k = -1;
      list.innerHTML = selectable.length ? results.map(function (r) {
        if (r.group) return '<li class="p-group" role="presentation">' + esc(r.group) + "</li>";
        k++;
        return '<li role="option" data-k="' + k + '" aria-selected="' + (k === sel) + '"><span class="p-ico">' + (r.img ? '<img src="' + esc(r.img) + '" alt="">' : icon(r.ico || "i-fork")) + '</span><span><span class="p-name">' + esc(r.name) + '</span><br><span class="p-sub">' + esc(r.sub) + "</span></span></li>";
      }).join("") : '<li class="palette-empty">Nothing found. Try “pizza” or “prawns”.</li>';
    }
    function choose(k) {
      var r = results.filter(function (x) { return !x.group; })[k]; if (!r) return;
      close();
      if (r.dish) { setTimeout(function () { quickView(findItem(r.dish)); }, 60); return; }
      if (r.sec) { location.hash = "#menu"; if (window.__apMenuFilter) window.__apMenuFilter(r.sec); return; }
      if (r.ext) window.open(r.href, "_blank", "noopener"); else location.href = r.href;
    }
    function open() { input.value = ""; sel = 0; render(); if (pal.showModal) pal.showModal(); else pal.setAttribute("open", ""); setTimeout(function () { input.focus(); }, 20); }
    function close() { if (pal.open && pal.close) pal.close(); else pal.removeAttribute("open"); }
    $$("[data-palette-open]").forEach(function (b) { b.addEventListener("click", open); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? close() : open(); }
      else if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName) && !document.querySelector("dialog[open]")) { e.preventDefault(); open(); }
    });
    input.addEventListener("input", function () { sel = 0; render(); });
    input.addEventListener("keydown", function (e) {
      var n = results.filter(function (x) { return !x.group; }).length;
      if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(n, 1); render(); scrollSel(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + n) % Math.max(n, 1); render(); scrollSel(); }
      else if (e.key === "Enter") { e.preventDefault(); choose(sel); }
    });
    function scrollSel() { var el = $('[data-k="' + sel + '"]', list); if (el) el.scrollIntoView({ block: "nearest" }); }
    list.addEventListener("click", function (e) { var li = e.target.closest("[data-k]"); if (li) choose(+li.getAttribute("data-k")); });
    pal.addEventListener("click", function (e) { if (e.target === pal) close(); });
  }

  /* ---------- Motion details: magnetic buttons, tilt, parallax ---------- */
  function initMotion() {
    if (reduceMotion) return;
    if (finePointer) {
      $$(".magnetic").forEach(function (el) {
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
          el.style.transform = "translate(" + x * 0.18 + "px," + y * 0.28 + "px)";
        });
        el.addEventListener("pointerleave", function () { el.style.transform = ""; });
      });
      $$("[data-tilt]").forEach(function (el) {
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
          if (el.classList.contains("polaroid")) el.style.transform = "rotate(0deg) scale(1.04) perspective(600px) rotateY(" + px * 10 + "deg) rotateX(" + -py * 10 + "deg)";
          else { el.style.setProperty("--ry", px * 8 + "deg"); el.style.setProperty("--rx", -py * 8 + "deg"); }
        });
        el.addEventListener("pointerleave", function () { el.style.transform = ""; el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); });
      });
    }
    var par = $$("[data-parallax]"), ticking = false;
    function frame() {
      var vh = innerHeight;
      par.forEach(function (img) {
        var r = img.parentNode.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
        img.style.transform = "translateY(" + (p * -8) + "%) scale(1.08)";
      });
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { requestAnimationFrame(frame); ticking = true; } }, { passive: true });
    frame();
  }

  function boot() {
    initSplit();
    initModal();
    initTicker();
    initHero();
    initClock();
    initHours();
    initCarousel();
    initMenu();
    initGallery();
    initReserve();
    initVisit();
    initRatings();
    initPalette();
    initHeader();
    // Hold the hero's entrance until the opener dives into the page
    if (document.documentElement.classList.contains("has-intro") && !window.__apIntroDone) {
      document.addEventListener("ap:intro-done", initReveal, { once: true });
    } else initReveal();
    initMotion();
    $$("[data-year]").forEach(function (y) { y.textContent = saipanNow().y; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
