/**
 * HOME PAGE, first half: cinematic hero with live screens, service tiles,
 * design tiles, the four-step story and the before/after slider.
 * Text comes from content.config.js; pictures live in assets/home/.
 */
(function (window, document) {
  "use strict";
  const S = window.SLSShared, h = S.h, C = window.SITE_CONTENT;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const A = "assets/home/";
  const mount = (id, node) => { const m = document.getElementById(id); if (m) m.replaceWith(node); };
  const arrow = () => h("span", { class: "hm-go", "aria-hidden": "true" }, [h("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", html: '<path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' })]);

  /* ---- Hero ---- */
  // Screen corners (percent of the picture: top left, top right, bottom
  // right, bottom left), taken from the 3D scene the pictures come from.
  const SCENES = {
    wide: { ratio: 1.6, lap: [[48.234, 29.68], [81.727, 30.077], [81.671, 63.71], [47.122, 62.069]], ph: [[85.684, 38.272], [96.578, 38.818], [95.261, 76.728], [84.395, 75.142]] },
    tall: { ratio: 9 / 14, lap: [[24.146, 52.182], [74.476, 52.865], [73.352, 74.007], [21.331, 72.459]], ph: [[74.097, 59.697], [89.534, 60.366], [87.612, 83.589], [72.116, 82.296]] },
  };
  // CSS matrix that lays a w x h box onto four points.
  const project = (w, hh, p) => {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p;
    const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    const d = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / d, k = (dx1 * dy3 - dx3 * dy1) / d;
    return "matrix3d(" + [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / hh, (y3 - y0 + k * y3) / hh, 0, k / hh, 0, 0, 1, 0, x0, y0, 0, 1].join(",") + ")";
  };

  function hero() {
    const words = C.hero.headline.split(" "), cut = words.length - C.hero.headlineAccentWords;
    const pairs = C.hero.screens;
    const img = (src, eager) => h("img", { src: A + src + ".webp", alt: "", loading: eager ? "eager" : "lazy", decoding: "async" });
    const lap = h("div", { class: "hm-screen lap" }, [img("lap-" + pairs[0].lap, true)]);
    const ph = h("div", { class: "hm-screen ph" }, [img("ph-" + pairs[0].ph, true)]);
    const scene = h("div", { class: "hm-scene", "aria-hidden": "true" }, [
      h("picture", {}, [
        h("source", { media: "(max-width:1080px)", srcset: A + "hero-tall.webp" }),
        h("img", { src: A + "hero-wide.webp", alt: "", fetchpriority: "high" }),
      ]), lap, ph,
    ]);
    const now = h("a", { class: "hm-now", href: "designs/" }, []);
    const label = (i) => { now.textContent = ""; now.append("On screen: " + pairs[i].name + ".", h("u", {}, ["See all " + C.designs.projects.length + " designs"])); };
    label(0);
    const node = h("section", { class: "hero hm-hero", id: "top" }, [
      scene,
      h("div", { class: "hm-copy" }, [
        h("p", { class: "hm-eye" }, [C.hero.eyebrow]),
        h("h1", {}, [words.slice(0, cut).join(" ") + " ", h("span", {}, [words.slice(cut).join(" ")])]),
        h("p", { class: "hm-lead" }, [C.hero.lead]),
        h("div", { class: "hm-act" }, [h("a", { class: "btn-primary", href: C.hero.ctaPrimary.href }, [C.hero.ctaPrimary.label]), h("a", { class: "btn-outline", href: C.hero.ctaSecondary.href }, [C.hero.ctaSecondary.label])]),
      ]),
      now,
    ]);
    mount("hero-mount", node);

    // The picture covers the section; the two screens stay glued to it.
    const fit = () => {
      const W = node.clientWidth, H = node.clientHeight, s = window.innerWidth <= 1080 ? SCENES.tall : SCENES.wide;
      // Phones: a fixed picture along the bottom, under the text.
      const w = s === SCENES.tall ? W * 1.14 : Math.max(W, H * s.ratio), hh = w / s.ratio;
      scene.style.width = w + "px"; scene.style.height = hh + "px";
      // Keep the devices in view: right side on wide screens, middle on phones.
      scene.style.left = (s === SCENES.wide ? Math.min(0, W - w) * 0.92 : (W - w) * 0.62) + "px";
      scene.style.top = (s === SCENES.wide ? (H - hh) * 0.5 : H - hh) + "px";
      const at = (p) => p.map(([x, y]) => [x * w / 100, y * hh / 100]);
      lap.style.transform = project(960, 600, at(s.lap));
      ph.style.transform = project(350, 784, at(s.ph));
    };
    fit();
    window.addEventListener("resize", fit);
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(node);
    if (still) return;

    // Every few seconds the next design opens on both screens like a shutter.
    let i = 0, seen = true;
    if ("IntersectionObserver" in window) new IntersectionObserver((e) => { seen = e[0].isIntersecting; }).observe(node);
    const load = (src) => { const x = img(src, true); return (x.decode ? x.decode() : Promise.resolve()).then(() => x); };
    setInterval(() => {
      if (!seen || document.hidden) return;
      const n = (i + 1) % pairs.length;
      Promise.all([load("lap-" + pairs[n].lap), load("ph-" + pairs[n].ph)]).then(([a, b]) => {
        i = n;
        [[lap, a], [ph, b]].forEach(([box, x]) => {
          x.className = "open";
          box.appendChild(x);
          x.addEventListener("animationend", () => { while (box.firstChild !== x) box.firstChild.remove(); x.className = ""; }, { once: true });
        });
        label(n);
      }).catch(() => {});
    }, 4200);

    // The scene leans a little towards the mouse.
    if (window.matchMedia("(hover: hover)").matches) {
      let tx = 0, ty = 0, x = 0, y = 0, on = false;
      const glide = () => {
        x += (tx - x) * 0.06; y += (ty - y) * 0.06;
        scene.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px) scale(1.025)";
        if (Math.abs(tx - x) + Math.abs(ty - y) > 0.05) requestAnimationFrame(glide); else on = false;
      };
      node.addEventListener("pointermove", (e) => { tx = (0.5 - e.clientX / window.innerWidth) * 22; ty = (0.5 - e.clientY / window.innerHeight) * 14; if (!on) { on = true; requestAnimationFrame(glide); } });
    }
  }

  /* ---- Services ---- */
  function services() {
    mount("services-mount", h("section", { class: "hm-sec hm-services", id: "services" }, [
      h("div", { class: "hm-head reveal" }, [h("h2", {}, [C.services.heading]), h("p", {}, [C.valueStrip.heading])]),
      h("div", { class: "hm-bento" }, C.services.items.map((s) => {
        const t = s.tile;
        return h("a", { class: "hm-tile reveal" + (t.wide ? " wide" : ""), href: "services/index.html?service=" + s.slug, style: "--bg:" + t.bg + ";--fg:" + t.fg }, [
          h("img", { src: A + "svc-" + t.img + ".webp", alt: "", loading: "lazy", width: t.wide ? "1360" : "960", height: t.wide ? "1040" : "960" }),
          h("div", {}, [h("h3", {}, [s.title]), h("p", {}, [s.description])]),
          arrow(),
        ]);
      })),
    ]));
  }

  /* ---- Designs ---- */
  function designs() {
    const D = C.designs, pick = D.home.map((k) => D.projects.find((p) => p.key === k)).filter(Boolean);
    mount("designs-mount-home", h("section", { class: "hm-sec hm-designs" }, [
      h("div", { class: "hm-head reveal" }, [h("h2", {}, [D.heading]), h("p", {}, [D.lead])]),
      h("div", { class: "hm-shots" }, pick.map((p, i) => {
        const v = p.views[0];
        const el = h("a", { class: "hm-shot reveal", href: "designs/#" + p.key, style: "--bg:" + p.bg + ";--fg:" + p.fg }, [
          h("div", {}, [h("h3", {}, [p.title]), h("p", {}, [p.kind])]), arrow(),
          h("div", { class: "hm-peek" }, [h("img", { src: "assets/designs/" + v.img + ".webp", alt: p.title + " design", loading: "lazy", width: "1200", height: String(v.h) })]),
        ]);
        if (!still) {
          el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") el.classList.add("play"); });
          el.addEventListener("pointerleave", () => el.classList.remove("play"));
        }
        return el;
      })),
      h("div", { class: "hm-more reveal" }, [h("a", { class: "btn-primary", href: "designs/" }, ["Browse all " + D.projects.length + " designs"]), h("p", {}, [D.note])]),
    ]));
  }

  /* ---- Story: one website taking shape while the visitor scrolls ---- */
  function story() {
    const J = C.journey, P = C.process;
    const pic = (n) => h("img", { src: A + "site-" + n + ".webp", alt: "", loading: "lazy", width: "1200", height: "750" });
    const layers = [
      h("div", { class: "st-l st-brief" }, [h("div", {}, ["Who buys from you?"]), h("div", {}, ["What should the site do?"]), h("div", {}, ["Which sites do you like?"])]),
      h("div", { class: "st-l" }, [pic("wire")]),
      h("div", { class: "st-l" }, [pic("jewels")]),
      h("div", { class: "st-l st-live" }, [pic("jewels"), h("div", { class: "st-chart" }, ["Visitors", h("svg", { viewBox: "0 0 160 60", html: '<path pathLength="1" d="M2 54C30 50 42 44 62 40s34-6 52-20 28-14 42-16" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/>' })])]),
    ];
    const steps = J.steps.map((s, i) => h("li", {}, [h("h3", {}, [s.title]), h("div", {}, [h("div", {}, [h("p", {}, [s.description]), h("p", { class: "st-you" }, [P.steps[i].label + "."])])])]));
    const bar = h("i", {});
    const node = h("section", { class: "hm-story", id: "process" }, [
      h("div", { class: "st-pin" }, [
        h("div", { class: "st-text" }, [h("h2", {}, [J.heading]), h("p", { class: "st-lead" }, [J.lead]), h("ol", {}, steps)]),
        h("div", { class: "st-stage", "aria-hidden": "true" }, [h("div", { class: "st-frame" }, [h("div", { class: "st-bar" }, [h("b"), h("b"), h("b")]), h("div", { class: "st-view" }, layers)]), h("div", { class: "st-prog" }, [bar])]),
      ]),
    ]);
    mount("process-mount", node);
    let on = -1;
    const show = (n) => { if (n === on) return; on = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); layers.forEach((l, i) => l.classList.toggle("on", i <= n)); };
    show(0);
    let queued = false;
    const read = () => {
      queued = false;
      const r = node.getBoundingClientRect(), k = Math.max(0, Math.min(0.999, -r.top / (r.height - window.innerHeight)));
      show(Math.floor(k * steps.length));
      bar.style.transform = "scaleX(" + k.toFixed(3) + ")";
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    // Tapping a step goes to it.
    steps.forEach((s, i) => s.addEventListener("click", () => {
      const top = node.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / steps.length) * (node.offsetHeight - window.innerHeight);
      if (window.siteScroll) window.siteScroll.scrollTo(top); else window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
    }));
  }

  /* ---- Before and after ---- */
  function shift() {
    const T = C.transform;
    const box = h("div", { class: "sh-box reveal" });
    const range = h("input", { type: "range", min: "0", max: "100", value: "50", "aria-label": "Drag to compare the old and the new website" });
    const set = (v) => box.style.setProperty("--x", v + "%");
    range.addEventListener("input", () => { box.classList.add("used"); set(range.value); });
    set(50);
    box.append(
      h("img", { src: A + "site-jewels.webp", alt: "The same shop with a modern website", loading: "lazy", width: "1200", height: "750" }),
      h("div", { class: "sh-old" }, [h("img", { src: A + "site-old.webp", alt: "A shop with an outdated website", loading: "lazy", width: "1200", height: "750" })]),
      h("span", { class: "sh-tag a" }, [T.before.label]), h("span", { class: "sh-tag b" }, [T.after.label]),
      h("span", { class: "sh-line", "aria-hidden": "true" }, [h("span", {}, [h("svg", { viewBox: "0 0 24 24", width: "26", height: "26", fill: "none", html: '<path d="M9 6l-6 6 6 6M15 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' })])]),
      range,
    );
    const col = (x) => h("div", { class: "reveal" }, [h("h3", {}, [x.title]), h("ul", {}, x.points.map((p) => h("li", {}, [p])))]);
    mount("transform-mount", h("section", { class: "hm-sec hm-shift" }, [
      h("div", { class: "hm-head reveal" }, [h("h2", {}, [T.heading])]), box,
      h("div", { class: "sh-cols" }, [col(T.before), col(T.after)]),
    ]));
    // A small nudge the first time it is seen, so people know it moves.
    if (!still && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((e) => {
        if (!e[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const go = (t) => {
          const k = Math.min(1, (t - t0) / 2200);
          if (box.classList.contains("used")) return;
          const v = 50 + Math.sin(k * Math.PI * 2) * 26 * (1 - k * 0.3);
          range.value = v; set(v);
          if (k < 1) requestAnimationFrame(go);
        };
        setTimeout(() => requestAnimationFrame(go), 500);
      }, { threshold: 0.6 });
      io.observe(box);
    }
  }

  window.HomeStory = { boot() { hero(); services(); designs(); story(); shift(); } };
})(window, document);
