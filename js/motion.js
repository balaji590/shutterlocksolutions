/* Soft motion: glide scrolling, sequenced entrances, drifting shapes. */
(function (window, document) {
  "use strict";
  var root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("soft");

  // 1. Page glides to a stop (mouse and trackpad; touch keeps its own feel).
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.95,
      anchors: { offset: -70, duration: 1.6 },
      prevent: function (n) { return !!(n.closest && n.closest(".mobile-menu, [role=dialog], .modal, textarea")); },
    });
    window.siteScroll = lenis;
  }

  function init() {
  // 2. Sequenced entrances for the big set pieces.
  var pieces = document.querySelectorAll(".jy-step, .sv, .reels, .cta-section, .hero");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("go"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -24% 0px", threshold: 0.05 });
    pieces.forEach(function (p) { io.observe(p); });
  } else pieces.forEach(function (p) { p.classList.add("go"); });

  // 3. Shapes drift at their own pace, always easing towards the target.
  var movers = [];
  function add(sel, depth) { document.querySelectorAll(sel).forEach(function (el) { movers.push({ el: el, d: depth, y: 0 }); }); }
  add(".hero .orb", 0.22); add(".hero .ring", 0.12); add(".hero .pt", -0.12);
  add(".hero .hc-phone", -0.07); add(".jy .blob", -0.09); add(".jy .bead", -0.2); add(".jy-chart, .jy-note.n2", -0.05);
  var tick = function (now) {
    if (lenis) lenis.raf(now);
    var vh = window.innerHeight;
    movers.forEach(function (m) {
      var host = m.host || (m.host = m.el.closest(".jy-art, .hero"));
      var r = host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var isHero = host.classList.contains("hero");
      var t = (isHero ? -r.top : r.top + r.height / 2 - vh / 2) * m.d * (isHero ? 1 : -1);
      if (!isHero) t = Math.max(-34, Math.min(34, t));
      m.y += (t - m.y) * 0.07;
      m.el.style.translate = "0 " + m.y.toFixed(2) + "px";
    });
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);
  }
  // sections are rendered by script, so wait until they exist
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})(window, document);
