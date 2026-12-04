/* The Angry Penne · opening sequence
   The page "loads" like a pan of sauce heating up: dolce (mild) → piccante (spicy) → arrabbiata (angry).
   A line-drawn penne fills with sauce as the page loads, fumes and shakes once it's "angry",
   then the camera dives through its open end into the homepage.
   Plays once per visit; skipped for deep links; add ?intro to the URL to replay it. */
(function () {
  "use strict";
  var root = document.documentElement;
  var el = document.querySelector("[data-opener]");
  if (!el) return;
  if (!root.classList.contains("has-intro")) { el.parentNode.removeChild(el); return; }
  try { sessionStorage.setItem("ap-intro", "1"); } catch (e) { /* private mode: still play once */ }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var k = window.innerWidth < 768 ? 0.85 : 1; // a little quicker on phones
  var $ =function (s) { return el.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); };
  var svg = $("[data-op-svg]"), pbox = $("[data-op-pbox]"), sauce = $("[data-op-sauce]");
  var mouth = $("[data-op-mouth]"), rim = $("[data-op-rimline]"), hole = $("[data-op-hole]");
  var copy = $("[data-op-copy]"), burstBox = $("[data-op-burst]");
  var zooms = $$("[data-op-zoom]"), places = $$("[data-op-place]");
  var ROT = -14, HOLE_X = 150; // penne tilt; centre of its open end in local units
  var W, H, P = { x: 0, y: 0, s: 1 };
  var fill = 0, fillTarget = 0, phase = 0, zooming = false, finished = false;
  var timers = [], raf = 0, last = performance.now();

  /* ---------- Layout: fit the penne to its box, in pixel units ---------- */
  function layout() {
    if (zooming) return;
    W = window.innerWidth; H = window.innerHeight;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var b = pbox.getBoundingClientRect();
    P = { x: b.left + b.width / 2, y: b.top + b.height / 2, s: Math.min(b.width / 460, b.height / 250, 1.4) };
    var t = "translate(" + P.x + " " + P.y + ") rotate(" + ROT + ") scale(" + P.s + ")";
    places.forEach(function (g) { g.setAttribute("transform", t); });
    burstBox.style.transform = "translate(" + P.x + "px," + P.y + "px)";
  }

  /* ---------- Chili flakes and seeds on the sauced penne ---------- */
  (function specks() {
    var g = $("[data-op-specks]"), ns = "http://www.w3.org/2000/svg", seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i < 22; i++) {
      var r = document.createElementNS(ns, "rect"), isSeed = i % 4 === 3;
      var w = isSeed ? 3.4 : 4 + rnd() * 4, h = isSeed ? 2.2 : 2.2 + rnd() * 1.6;
      var x = -140 + rnd() * 250, y = -46 + rnd() * 92;
      r.setAttribute("x", x); r.setAttribute("y", y); r.setAttribute("width", w); r.setAttribute("height", h); r.setAttribute("rx", 1);
      r.setAttribute("fill", isSeed ? "#f3c766" : (rnd() > .5 ? "#6e130b" : "#8f1d0e"));
      r.setAttribute("transform", "rotate(" + Math.round(rnd() * 180) + " " + (x + w / 2) + " " + (y + h / 2) + ")");
      g.appendChild(r);
    }
  })();

  /* ---------- Rising embers (the brick oven) ---------- */
  function embers() {
    var box = $("[data-op-embers]"), cols = ["#ef5a37", "#d9a548", "#ff8a4c", "#c7341e"], html = "";
    for (var i = 0; i < 18; i++) {
      var sz = (2 + Math.random() * 3).toFixed(1);
      html += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;--sz:" + sz + "px;--c:" + cols[i % 4] +
        ";--du:" + (2.6 + Math.random() * 2.4).toFixed(2) + "s;--de:" + (Math.random() * 1.8).toFixed(2) +
        "s;--dx:" + (Math.random() * 80 - 40).toFixed(0) + 'px"></i>';
    }
    box.innerHTML = html;
  }

  /* ---------- Flakes burst off the penne when it "gets angry" ---------- */
  function burst() {
    if (!burstBox.animate) return;
    var cols = ["#c7341e", "#ef5a37", "#8f1d0e", "#f3c766", "#ef5a37"];
    for (var i = 0; i < 22; i++) {
      var f = document.createElement("i"), a = Math.random() * Math.PI * 2, d = (110 + Math.random() * 240) * Math.max(P.s, .7);
      f.style.background = cols[i % cols.length];
      f.style.width = (5 + Math.random() * 6).toFixed(1) + "px";
      burstBox.appendChild(f);
      f.animate([
        { transform: "translate(0,0) rotate(0deg) scale(.6)", opacity: 0 },
        { opacity: 1, offset: .12 },
        { transform: "translate(" + Math.cos(a) * d + "px," + (Math.sin(a) * d * .75 + 40) + "px) rotate(" + (Math.random() * 720 - 360) + "deg) scale(1)", opacity: 0 }
      ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.15,.7,.25,1)", fill: "forwards" });
    }
  }

  /* ---------- Sauce level: eases toward the target, edge wobbles like liquid ---------- */
  function tick(now) {
    var dt = Math.min(64, now - last); last = now;
    fill += (fillTarget - fill) * Math.min(1, dt * .0055);
    var a = (13 * Math.sin(now * .007)).toFixed(1), b = (-a).toFixed(1);
    sauce.setAttribute("d", "M-640,-90 L0,-90 C" + a + ",-60 " + b + ",-30 0,0 C" + a + ",30 " + b + ",60 0,90 L-640,90 Z");
    sauce.setAttribute("transform", "translate(" + (-205 + 410 * fill).toFixed(1) + " 0)");
    if (!finished) raf = requestAnimationFrame(tick);
  }

  function step(n) {
    copy.style.setProperty("--step", n);
    $$(".op-track").forEach(function (t) {
      Array.prototype.forEach.call(t.children, function (s, i) { s.classList.toggle("is-cur", i === n); });
    });
  }
  function later(fn, ms) { timers.push(setTimeout(fn, ms * k)); }

  function signalDone() {
    if (window.__apIntroDone) return;
    window.__apIntroDone = true;
    document.dispatchEvent(new CustomEvent("ap:intro-done"));
  }
  function cleanup() {
    finished = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", layout);
    signalDone();
    if (el.parentNode) el.parentNode.removeChild(el);
    root.classList.remove("has-intro");
    root.classList.add("intro-done");
  }
  function skip() {
    if (finished || el.classList.contains("is-skipped")) return;
    timers.forEach(clearTimeout);
    el.classList.add("is-skipped");
    signalDone();
    setTimeout(cleanup, 450);
  }
  function onKey(e) { if (e.key === "Escape") skip(); }

  /* ---------- Ready = fonts + the first hero photo (capped, so a slow photo never traps anyone) ---------- */
  function whenReady(cb) {
    var called = false, cap = setTimeout(go, 4200);
    function go() { if (!called) { called = true; clearTimeout(cap); cb(); } }
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var dom = new Promise(function (res) {
      if (document.readyState !== "loading") res(); else document.addEventListener("DOMContentLoaded", res);
    });
    dom.then(function () {
      var img = document.querySelector(".hero-slide img");
      var pic = !img || img.complete ? Promise.resolve() : new Promise(function (res) { img.addEventListener("load", res); img.addEventListener("error", res); });
      return Promise.all([fonts, pic]);
    }).then(go, go);
  }

  /* ---------- The dive: zoom through the penne's open end ---------- */
  function dive() {
    zooming = true;
    var p = svg.createSVGPoint(); p.x = HOLE_X; p.y = 0;
    var h = p.matrixTransform(rim.getCTM());
    var cx = W / 2, cy = H / 2;
    // the hole's narrowest radius is ~17 local units; zoom until it clears the corners
    var Z = Math.max(24, Math.sqrt(W * W + H * H) / 2 / (15 * P.s) * 1.15);
    var lnZ = Math.log(Z), dur = 1000 * k, t0 = performance.now(), signalled = false;
    hole.removeAttribute("display");
    function ease(t) { return t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; }
    function frame(now) {
      var t = Math.min(1, (now - t0) / dur), e = ease(t);
      var z = Math.exp(lnZ * e);
      var tx = h.x + (cx - h.x) * e, ty = h.y + (cy - h.y) * e, rz = -ROT * e;
      var tr = "translate(" + tx + " " + ty + ") rotate(" + rz + ") scale(" + z + ") translate(" + -h.x + " " + -h.y + ")";
      zooms.forEach(function (g) { g.setAttribute("transform", tr); });
      mouth.style.opacity = Math.max(0, 1 - t / .32);
      if (!signalled && t > .38) { signalled = true; signalDone(); }
      if (t < 1) requestAnimationFrame(frame); else cleanup();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Run ---------- */
  layout();
  window.addEventListener("resize", layout);
  document.addEventListener("keydown", onKey);
  $("[data-op-skip]").addEventListener("click", skip);

  if (reduce) {
    // No movement: show the finished composition briefly, then fade to the site.
    el.classList.add("is-static", "is-on", "is-angry");
    fill = fillTarget = 1; step(2); tick(performance.now());
    whenReady(function () { timers.push(setTimeout(skip, 900)); });
    return;
  }

  embers();
  raf = requestAnimationFrame(tick);
  requestAnimationFrame(function () { el.classList.add("is-on"); });

  var isReady = false, waiting = false;
  whenReady(function () { isReady = true; if (waiting) angry(); });

  later(function () { step(0); fillTarget = .34; }, 450);
  later(function () { step(1); fillTarget = .68; }, 850);
  later(function () { if (isReady) angry(); else { waiting = true; fillTarget = .82; } }, 1250);

  function angry() {
    if (phase || finished) return;
    phase = 1;
    step(2); fillTarget = 1;
    el.classList.add("is-angry");
    timers.push(setTimeout(burst, 60));
    later(function () { el.classList.add("is-out"); }, 850);
    later(dive, 950);
  }
})();
