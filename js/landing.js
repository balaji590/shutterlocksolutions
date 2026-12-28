(function (d, w) {
  "use strict";
  var page = d.body.getAttribute("data-page");
  var still = w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // which button on which page brought the enquiry
  d.addEventListener("click", function (e) {
    var a = e.target.closest('a[href*="wa.me"]');
    if (a && typeof w.gtag === "function") w.gtag("event", "contact_whatsapp", { page: page, button: a.getAttribute("data-at") });
  });
  d.querySelectorAll("video[data-loop]").forEach(function (v) {
    if (still) { v.controls = true; return; }
    v.muted = true; var p = v.play(); if (p) p.catch(function () { v.controls = true; });
  });
  // one sample at a time
  var clips = d.querySelectorAll(".row video");
  clips.forEach(function (v) { v.addEventListener("play", function () { clips.forEach(function (o) { if (o !== v) o.pause(); }); }); });
  if (still || !("IntersectionObserver" in w)) return;
  d.documentElement.classList.add("js");
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: 0.12 });
  d.querySelectorAll(".r").forEach(function (el) { io.observe(el); });
})(document, window);
