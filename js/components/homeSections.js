/**
 * ==========================================================================
 * COMPONENT BUILDERS (Page Object Model)
 * ==========================================================================
 * Each function below is a "page object" for one homepage section:
 * it knows how to render itself from SITE_CONTENT and knows how to
 * wire up its own interactions. index.html only contains empty
 * <section id="..."> mount points — nothing is hardcoded in markup.
 *
 * Pattern per component:
 *   ComponentName.render(container)  -> builds and inserts DOM
 *   ComponentName.bind()             -> attaches events (if any)
 *
 * This keeps content, structure and behaviour separated so that future
 * changes only ever touch content.config.js, not this file.
 * ==========================================================================
 */
(function (window, document) {
  "use strict";

  const C = window.SITE_CONTENT;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------
   * Small DOM helpers (framework-free, works in every modern browser)
   * ------------------------------------------------------------------- */
  const SVG_NS = "http://www.w3.org/2000/svg";
  const SVG_TAGS = ["svg", "path", "circle", "rect", "line", "polyline", "polygon", "g", "defs", "clipPath", "linearGradient", "stop", "ellipse", "text", "tspan"];

  function h(tag, attrs, children) {
    const node = SVG_TAGS.indexOf(tag) !== -1
      ? document.createElementNS(SVG_NS, tag)
      : document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach((key) => {
      if (key === "class") {
        // className is read-only on SVG elements in some browsers; setAttribute works for both.
        node.setAttribute("class", attrs[key]);
      }
      else if (key === "html") node.innerHTML = attrs[key];
      else if (key.indexOf("on") === 0 && typeof attrs[key] === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), attrs[key]);
      } else {
        node.setAttribute(key, attrs[key]);
      }
    });
    (children || []).forEach((child) => {
      if (child == null) return;
      if (typeof child === "string") node.appendChild(document.createTextNode(child));
      else node.appendChild(child);
    });
    return node;
  }

  function whatsappLink(prefillMessage) {
    const msg = encodeURIComponent(prefillMessage || C.contact.whatsappMessage);
    return "https://wa.me/" + C.contact.whatsappNumber + "?text=" + msg;
  }

  // Fires a Google Analytics (GA4) event if gtag is available. Safe no-op
  // otherwise, so nothing breaks if analytics is blocked/unavailable.
  function trackEvent(name, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, params || {});
    }
  }

  function logoImg(assetPrefix, extraClass) {
    const src = (assetPrefix || "") + C.brand.logoSrc;
    return h("img", { src, alt: C.brand.name + " logo", class: "logo-mark" + (extraClass ? " " + extraClass : ""), width: "48", height: "48" });
  }

  /* ---------------------------------------------------------------------
   * SERVICE ICON REGISTRY — one small line-icon per service key. Services
   * reference an icon by name (content.config.js -> services.items[].icon)
   * so the actual SVG markup lives in exactly one place.
   * ------------------------------------------------------------------- */
  const SERVICE_ICONS = {
    website: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9s1.3-6.5 3.8-9z" stroke="currentColor" stroke-width="1.6" fill="none"/>',
    cart: '<circle cx="9" cy="20" r="1.4" fill="currentColor"/><circle cx="17" cy="20" r="1.4" fill="currentColor"/><path d="M2.5 3h2.4l2 12.2a2 2 0 002 1.7h8.4a2 2 0 002-1.6l1.5-7.8H6.2" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    invoice: '<rect x="5" y="2.5" width="14" height="19" rx="1.6" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    megaphone: '<path d="M3 10v4a1.5 1.5 0 001.5 1.5H6l1 5h2l-1-5h1l9 4V6l-9 4H4.5A1.5 1.5 0 003 10z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M19 9.5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M19.5 19.5l-4.3-4.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    play: '<circle cx="11" cy="11" r="8.6" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M9 7.4l6 3.6-6 3.6z" fill="currentColor"/>',
    video: '<rect x="2.5" y="5.5" width="14" height="13" rx="2" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16.5 10l5-3v10l-5-3" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none"/>',
  };
  function serviceIcon(key, cls) {
    const paths = SERVICE_ICONS[key] || SERVICE_ICONS.website;
    // Decorative only — every icon sits next to a visible text label, so it
    // is hidden from assistive tech and removed from the tab order.
    return h("svg", {
      class: cls || "", viewBox: "0 0 22 22", width: "16", height: "16", fill: "none",
      "aria-hidden": "true", focusable: "false", html: paths,
    });
  }

  /* ---------------------------------------------------------------------
   * PROCESS ICON REGISTRY — one icon per journey stage. Steps reference an
   * icon by name (content.config.js -> process.steps[].icon).
   * ------------------------------------------------------------------- */
  const PROCESS_ICONS = {
    discover: '<circle cx="10" cy="10" r="6.5" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M19 19l-4.4-4.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    plan: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.6" stroke="currentColor" stroke-width="1.7" fill="none"/><rect x="3" y="13.5" width="7.5" height="5.5" rx="1.6" stroke="currentColor" stroke-width="1.7" fill="none"/><rect x="13.5" y="3" width="5.5" height="16" rx="1.6" stroke="currentColor" stroke-width="1.7" fill="none"/>',
    build: '<path d="M7.5 6.5L3 11l4.5 4.5M14.5 6.5L19 11l-4.5 4.5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    grow: '<path d="M3 17l5-5.5 3.5 3L19 5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 5h5v5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  function processIcon(key) {
    const paths = PROCESS_ICONS[key] || PROCESS_ICONS.discover;
    return h("svg", {
      viewBox: "0 0 22 22", width: "18", height: "18", fill: "none",
      "aria-hidden": "true", focusable: "false", html: paths,
    });
  }

  function mount(id, node) {
    const target = document.getElementById(id);
    if (!target) return;
    target.appendChild(node);
  }

  /* ---------------------------------------------------------------------
   * HEADER + MOBILE MENU
   * ------------------------------------------------------------------- */
  const HeaderComponent = {
    render(basePath) {
      basePath = basePath || ""; // "" on homepage, "../index.html" on service pages
      const linkHref = (href) => (href.indexOf("#") === 0 ? basePath + href : href);
      const assetPrefix = basePath ? "../" : "";

      const logoLink = h("a", { href: basePath ? "../index.html" : "#top", class: "pill-logo", "aria-label": C.brand.name + " home" }, [
        logoImg(assetPrefix),
        h("span", { class: "site-name" }, [C.brand.name]),
      ]);

      const deskNav = h("nav", { class: "desknav" }, [
        h("ul", {}, C.nav.map((item) => h("li", {}, [h("a", { href: linkHref(item.href) }, [item.label])]))),
      ]);

      const navRight = h("div", { class: "nav-right" }, [
        h("a", { href: linkHref(C.hero.ctaPrimary.href), class: "nav-cta" }, [C.hero.ctaPrimary.label]),
        h("button", { class: "burger", id: "burgerBtn", "aria-label": "Open menu", "aria-expanded": "false", "aria-controls": "mobileMenu" }, [
          h("span", {}), h("span", {}), h("span", {}),
        ]),
      ]);

      const navPill = h("div", { class: "pill-nav" }, [deskNav, navRight]);

      const header = h("header", { id: "siteHeader", class: basePath ? "always-solid" : "" }, [logoLink, navPill]);

      const mobileMenu = h("div", { class: "mobile-menu", id: "mobileMenu" }, [
        h("div", { class: "mtop" }, [
          h("div", { class: "logo" }, [logoImg(assetPrefix), C.brand.name]),
          h("button", { class: "close-x", id: "closeMenu", "aria-label": "Close menu" }, ["✕"]),
        ]),
        h("ul", {}, C.nav.map((item) => h("li", {}, [h("a", { href: linkHref(item.href) }, [item.label])]))),
        h("a", { href: linkHref(C.hero.ctaPrimary.href), class: "btn-primary mcta" }, [C.hero.ctaPrimary.label]),
      ]);

      document.body.insertBefore(mobileMenu, document.body.firstChild);
      document.body.insertBefore(header, document.body.firstChild);
    },
    bind() {
      const header = document.getElementById("siteHeader");
      const burger = document.getElementById("burgerBtn");
      const menu = document.getElementById("mobileMenu");
      const closeBtn = document.getElementById("closeMenu");

      // Which menu item matches the section under the pill.
      const links = Array.prototype.slice.call(header.querySelectorAll(".desknav a[href^='#']"));
      const mark = () => {
        let best = null;
        links.forEach((a) => {
          const t = document.getElementById(a.getAttribute("href").slice(1));
          if (!t) return;
          const r = t.getBoundingClientRect(), line = window.innerHeight * 0.4;
          if (r.top <= line && r.bottom > line) best = a;
        });
        links.forEach((a) => { if (a === best) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      };
      const onScroll = () => { header.classList.toggle("solid", window.scrollY > 30); mark(); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      function openMenu() {
        menu.classList.add("open");
        burger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      }
      function closeMenu() {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
      burger.addEventListener("click", openMenu);
      closeBtn.addEventListener("click", closeMenu);
      menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menu.classList.contains("open")) closeMenu();
      });
    },
  };

  /* ---------------------------------------------------------------------
   * HERO
   * ------------------------------------------------------------------- */
  /* ---------------------------------------------------------------------
   * WHY US
   * ------------------------------------------------------------------- */
  /* ---------------------------------------------------------------------
   * QUIZ — "Which service do I need?" lightweight 2-step decision tree.
   * Reads entirely from C.quiz + C.servicesDetail (for result content),
   * so adding/editing options is a config-only change.
   * ------------------------------------------------------------------- */
  const QuizComponent = {
    render() {
      const q = C.quiz;
      const card = h("div", { class: "quiz-card reveal", id: "quizCard" });

      const section = h("section", { class: "quiz" }, [
        h("div", { class: "p-head reveal" }, [
          h("span", { class: "tag mono" }, [q.tag]),
          h("h2", {}, [q.heading]),
          h("p", {}, [q.lead]),
        ]),
        card,
      ]);
      mount("quiz-mount", section);
      this.renderStep("step1");
    },
    renderStep(stepKey) {
      const q = C.quiz;
      const card = document.getElementById("quizCard");
      if (!card) return;
      const step = q[stepKey];
      card.innerHTML = "";
      card.appendChild(
        h("div", { class: "quiz-progress" }, [
          h("span", { class: stepKey === "step1" ? "dot active" : "dot" }),
          h("span", { class: stepKey === "step2" ? "dot active" : "dot" }),
        ])
      );
      card.appendChild(h("h3", { class: "quiz-question" }, [step.question]));
      const optionsWrap = h("div", { class: "quiz-options" });
      step.options.forEach((opt) => {
        const btn = h("button", { type: "button", class: "quiz-option" }, [opt.label]);
        btn.addEventListener("click", () => {
          if (opt.next) this.renderStep(opt.next);
          else this.renderResult(opt.result);
        });
        optionsWrap.appendChild(btn);
      });
      card.appendChild(optionsWrap);
    },
    renderResult(slug) {
      const q = C.quiz;
      const service = C.servicesDetail[slug];
      const card = document.getElementById("quizCard");
      if (!card || !service) return;
      card.innerHTML = "";
      card.appendChild(
        h("div", { class: "quiz-result" }, [
          h("span", { class: "tag mono", style: "color:var(--blue);display:block;margin-bottom:10px;" }, ["Recommended For You"]),
          h("h3", {}, [service.navLabel]),
          h("p", {}, [service.hero.description]),
          h("div", { class: "quiz-result-actions" }, [
            h("a", { href: "services/index.html?service=" + slug, class: "btn-primary" }, [q.resultCtaPrimary + " →"]),
            h("a", { href: whatsappLink("Hi ShutterLockSolutions, I'm interested in " + service.navLabel + " for my business."), target: "_blank", rel: "noopener", class: "btn-outline-dark" }, [q.resultCtaSecondary]),
          ]),
          h("button", { type: "button", class: "quiz-retake" }, [q.retakeLabel]),
        ])
      );
      card.querySelector(".quiz-retake").addEventListener("click", () => this.renderStep("step1"));
    },
  };

  const WhyComponent = {
    render() {
      const section = h("section", { class: "why", id: "why" }, [
        h("div", { class: "p-head reveal" }, [
          h("span", { class: "tag mono" }, [C.why.tag]),
          h("h2", { class: "lit" }, C.why.heading.split(" ").reduce((a, w) => a.concat(h("span", {}, [w]), " "), [])),
        ]),
        h("div", { class: "why-grid" }, C.why.items.map((w) =>
          h("div", { class: "why-card reveal" }, [
            h("div", { class: "wn" }, [w.num]),
            h("h3", {}, [w.title]),
            h("p", {}, [w.description]),
          ])
        )),
      ]);
      mount("why-mount", section);
    },
    bind() {
      // Words light up as the heading travels up the screen.
      const el = document.querySelector(".why .lit");
      if (!el || reduceMotion) return;
      const words = el.querySelectorAll("span");
      let queued = false;
      const paint = () => {
        queued = false;
        const r = el.getBoundingClientRect(), vh = window.innerHeight;
        const p = (vh * 0.88 - r.top) / (vh * 0.42 + r.height * 0.5);
        words.forEach((w, i) => { w.style.opacity = Math.max(0.2, Math.min(1, 0.2 + (p * (words.length + 3) - i) * 0.4)).toFixed(2); });
      };
      const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
      window.addEventListener("scroll", ask, { passive: true });
      window.addEventListener("resize", ask);
      paint();
    },
  };

  /* ---------------------------------------------------------------------
   * PROCESS
   * ------------------------------------------------------------------- */
  const ProcessComponent = {
    render(data, mountId) {
      data = data || C.process;
      mountId = mountId || "process-mount";
      const section = h("section", { class: "process", id: "process" }, [
        h("div", { class: "p-head reveal" }, [
          h("span", { class: "tag mono" }, [data.tag]),
          h("h2", {}, [data.heading]),
        ]),
        h("ol", { class: "process-track" }, data.steps.map((s) =>
          h("li", { class: "process-node reveal" }, [
            h("div", { class: "pn-head" }, [
              h("span", { class: "pdot" }, [s.icon ? processIcon(s.icon) : null]),
              h("span", { class: "pnum" }, [s.num]),
            ]),
            h("div", { class: "pn-body" }, [
              h("h3", {}, [s.title]),
              s.label ? h("span", { class: "pn-label" }, [s.label]) : null,
              h("p", {}, [s.description]),
            ]),
          ])
        )),
      ]);
      mount(mountId, section);
    },
  };

  /* ---------------------------------------------------------------------
   * WORK
   * ------------------------------------------------------------------- */
  const WorkComponent = {
    render() {
      const projects = (C.work.hasProjects && C.work.projects) || [];
      const featured = projects.filter((p) => p.featured);
      const others = projects.filter((p) => !p.featured);

      // Stylised browser preview. This is deliberately an abstract
      // representation of the project's layout, not a screenshot — the repo
      // has no project imagery and none is invented here.
      const buildPreview = (p) =>
        h("div", { class: "cs-visual reveal" }, [
          h("div", { class: "cs-frame" }, [
            h("div", { class: "browser-bar" }, [
              h("div", { class: "browser-dots" }, [h("span", {}), h("span", {}), h("span", {})]),
              h("div", { class: "browser-url" }, [p.previewUrl || ""]),
            ]),
            p.tour
              ? h("div", { class: "tour" }, [h("img", { src: p.tour.desktop, alt: p.previewImageAlt || p.title, loading: "lazy", width: "1120", height: "3264" })])
              : p.previewImage
              ? h("img", { class: "cs-screenshot", src: p.previewImage, alt: p.previewImageAlt || (p.title + " website screenshot"), loading: "lazy", width: "1400", height: "637" })
              : h("div", { class: "cs-screen", "aria-hidden": "true" }, [
                  h("div", { class: "cs-shop-head" }, [
                    h("span", { class: "cs-line w30" }),
                    h("span", { class: "cs-pillbar" }),
                  ]),
                  h("div", { class: "cs-products" }, [1, 2, 3, 4, 5, 6].map((i) =>
                    h("div", { class: "cs-product" }, [
                      h("span", { class: "cs-thumb" }),
                      h("span", { class: "cs-line w80" }),
                      h("span", { class: "cs-line w40" }),
                    ])
                  )),
                  h("div", { class: "cs-cartbar" }, [
                    h("span", { class: "cs-line w30" }),
                    h("span", { class: "cs-cta" }),
                  ]),
                ]),
          ]),
          p.tour ? h("div", { class: "tour-phone" }, [h("div", { class: "tour" }, [h("img", { src: p.tour.phone, alt: p.title + " on a phone", loading: "lazy", width: "460", height: "5001" })])]) : null,
          p.tour ? h("div", { class: "tour-switch", role: "group", "aria-label": "Preview size" }, ["Desktop", "Phone"].map((n, k) =>
            h("button", { type: "button", "aria-pressed": String(!k), onclick: (e) => {
              const box = e.currentTarget.closest(".cs-visual");
              box.classList.toggle("phone", !!k);
              e.currentTarget.parentNode.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(j === k)));
            } }, [n]))) : null,
        ]);

      const buildCaseStudy = (p) =>
        h("article", { class: "case-study" }, [
          buildPreview(p),
          h("div", { class: "cs-info reveal" }, [
            h("span", { class: "tag mono cs-tag" }, ["Featured Project"]),
            h("h3", {}, [p.title]),
            p.category ? h("p", { class: "cs-category" }, [p.category]) : null,
            h("p", { class: "cs-desc" }, [p.description]),
            p.capabilities && p.capabilities.length
              ? h("ul", { class: "cs-caps" }, p.capabilities.map((c) => h("li", {}, [c])))
              : null,
            p.meta && p.meta.length
              ? h("dl", { class: "cs-meta" }, p.meta.reduce((acc, m) => {
                  acc.push(h("div", {}, [h("dt", {}, [m.label]), h("dd", {}, [m.value])]));
                  return acc;
                }, []))
              : null,
            p.link
              ? h("a", { class: "btn-primary cs-cta-btn", href: p.link, target: "_blank", rel: "noopener" }, [
                  (p.ctaLabel || "View Project") + " →",
                ])
              : null,
            h("a", { class: "cs-more", href: "designs/" }, ["See more website designs"]),
          ]),
        ]);

      let body;
      if (featured.length) {
        body = h("div", { class: "cs-wrap" }, [
          ...featured.map(buildCaseStudy),
          // Additional (non-featured) projects fall back to the compact card
          // grid, so future entries need no component changes.
          others.length
            ? h("div", { class: "work-grid reveal" }, others.map((p) =>
                p.link
                  ? h("a", { class: "work-card", href: p.link, target: "_blank", rel: "noopener" }, [
                      h("h3", {}, [p.title]), h("p", {}, [p.description]),
                      h("span", { class: "work-card-link" }, ["Visit site →"]),
                    ])
                  : h("div", { class: "work-card" }, [h("h3", {}, [p.title]), h("p", {}, [p.description])])
              ))
            : null,
        ]);
      } else if (others.length) {
        body = h("div", { class: "work-grid reveal" }, others.map((p) =>
          p.link
            ? h("a", { class: "work-card", href: p.link, target: "_blank", rel: "noopener" }, [
                h("h3", {}, [p.title]), h("p", {}, [p.description]),
                h("span", { class: "work-card-link" }, ["Visit site →"]),
              ])
            : h("div", { class: "work-card" }, [h("h3", {}, [p.title]), h("p", {}, [p.description])])
        ));
      } else {
        body = h("div", { class: "work-empty reveal" }, [
          h("div", { class: "wmark" }, [
            h("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", html:
              '<path d="M12 2v20M2 12h20" stroke="#12302c" stroke-width="1.6"/>' }),
          ]),
          h("h3", {}, [C.work.emptyState.title]),
          h("p", {}, [C.work.emptyState.description]),
          h("a", { href: C.work.emptyState.cta.href, class: "btn-outline", style: "color:var(--text-dark);border-color:var(--paper-line);" }, [C.work.emptyState.cta.label]),
        ]);
      }

      const reelPanel = (t) => h("div", { class: "wt-reels" }, [
        h("div", { class: "reels-grid" }, C.reels.items.map((i, n) => i.group !== t.key ? null : h("figure", { class: "reel-card" }, [
          h("button", { type: "button", class: "reel-open", "data-reel": String(n), "aria-label": "Play " + i.label }, [
            h("img", { src: i.poster, alt: "", loading: "lazy", width: "720", height: "1280" }),
            h("span", { class: "reel-play", "aria-hidden": "true" }, [h("svg", { viewBox: "0 0 24 24", width: "26", height: "26", html: '<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>' })]),
          ]),
          h("figcaption", {}, [i.label]),
        ]))),
        h("div", { class: "wt-side" }, [
          h("h3", {}, [C.reels.heading]),
          h("a", { class: "btn-primary", href: t.cta.href }, [t.cta.label + " →"]),
        ]),
      ]);
      const tabs = C.work.tabs;
      const section = h("section", { class: "work wt", id: "work" }, [
        h("div", { class: "p-head reveal" }, [
          h("span", { class: "tag mono" }, [C.work.tag]),
          h("h2", {}, [C.work.heading]),
        ]),
        h("div", { class: "wt-tabs", role: "tablist", "aria-label": C.work.tag }, [h("span", { class: "wt-ink", "aria-hidden": "true" })].concat(tabs.map((t, i) =>
          h("button", { type: "button", role: "tab", id: "wt-" + t.key, "aria-controls": "wp-" + t.key, "aria-selected": String(!i), tabindex: i ? "-1" : "0", "data-key": t.key }, [serviceIcon(t.icon), t.label])
        ))),
        h("div", { class: "wt-stage reveal" }, tabs.map((t, i) =>
          h("div", { class: "wt-panel" + (i ? "" : " on"), role: "tabpanel", id: "wp-" + t.key, "aria-labelledby": "wt-" + t.key }, [t.key === "site" ? body : reelPanel(t)])
        )),
      ]);
      mount("work-mount", section);
    },
    bind() {
      const btns = Array.prototype.slice.call(document.querySelectorAll(".wt-tabs button"));
      const ink = document.querySelector(".wt-ink");
      if (!btns.length) return;
      const moveInk = () => {
        const b = btns.find((x) => x.getAttribute("aria-selected") === "true");
        ink.style.width = b.offsetWidth + "px";
        ink.style.transform = "translateX(" + b.offsetLeft + "px)";
      };
      // The frame takes the height of the open panel.
      const stage = document.querySelector(".wt-stage");
      const fit = () => { stage.style.height = stage.querySelector(".wt-panel.on").offsetHeight + "px"; };
      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(fit);
        stage.querySelectorAll(".wt-panel").forEach((n) => ro.observe(n));
      }
      const select = (key, focus) => {
        btns.forEach((b) => {
          const on = b.dataset.key === key;
          b.setAttribute("aria-selected", String(on));
          b.tabIndex = on ? 0 : -1;
          if (on && focus) b.focus();
          const panel = document.getElementById("wp-" + b.dataset.key);
          panel.classList.toggle("on", on);
          if (!on) panel.querySelectorAll("video").forEach((v) => v.pause());
        });
        moveInk();
        fit();
      };
      btns.forEach((b, i) => {
        b.addEventListener("click", () => select(b.dataset.key));
        b.addEventListener("keydown", (e) => {
          const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (d) { e.preventDefault(); select(btns[(i + d + btns.length) % btns.length].dataset.key, true); }
        });
      });
      window.addEventListener("work-tab", (e) => select(e.detail));
      // On desktop the play button follows the mouse inside each reel.
      if (!reduceMotion && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
        document.querySelectorAll(".reel-open").forEach((card) => {
          const play = card.querySelector(".reel-play");
          card.addEventListener("pointermove", (e) => {
            const r = card.getBoundingClientRect();
            play.style.translate = (e.clientX - r.left - r.width / 2).toFixed(0) + "px " + (e.clientY - r.top - r.height / 2).toFixed(0) + "px";
          });
          card.addEventListener("pointerleave", () => { play.style.translate = "0 0"; });
        });
      }
      window.addEventListener("resize", moveInk);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInk);
      moveInk();
    },
  };

  /* ---------------------------------------------------------------------
   * TRANSFORMATION
   * ------------------------------------------------------------------- */
  /* ---------------------------------------------------------------------
   * AI VIDEO — homepage teaser for the AI Promotional Videos service.
   * Reuses the video-frame/waveform mockup built for the service page
   * (Phase 2) and the capability-chip styling from the portfolio case
   * study — no new visual system introduced for this section.
   * ------------------------------------------------------------------- */
  /* Full-screen reel viewer: swipe, arrow keys or buttons to move. */
  const ReelViewerComponent = {
    render() {
      const arrow = (d) => h("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", "aria-hidden": "true", html: '<path d="' + d + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' });
      document.body.appendChild(h("dialog", { class: "rv", id: "reelViewer", "aria-label": "Reel viewer", "data-lenis-prevent": "" }, [
        h("button", { type: "button", class: "rv-btn rv-close", "aria-label": "Close" }, [arrow("M6 6l12 12M18 6L6 18")]),
        h("div", { class: "rv-body" }, [
          h("button", { type: "button", class: "rv-btn rv-prev", "aria-label": "Previous reel" }, [arrow("M15 5l-7 7 7 7")]),
          h("video", { controls: "controls", playsinline: "playsinline", preload: "none" }),
          h("button", { type: "button", class: "rv-btn rv-next", "aria-label": "Next reel" }, [arrow("M9 5l7 7-7 7")]),
        ]),
        h("div", { class: "rv-foot" }, [
          h("p", { "aria-live": "polite" }, [h("strong", {}), h("span", {})]),
          h("a", { class: "btn-primary", target: "_blank", rel: "noopener" }, ["I want a video like this"]),
        ]),
      ]));
    },
    bind() {
      const box = document.getElementById("reelViewer");
      if (!box || !box.showModal) {
        // Very old browsers: open the file directly.
        document.querySelectorAll(".reel-open").forEach((b) => b.addEventListener("click", () => window.open(C.reels.items[+b.dataset.reel].video)));
        return;
      }
      const items = C.reels.items, video = box.querySelector("video"), link = box.querySelector(".rv-foot a");
      let list = [], at = 0;
      const show = (step) => {
        at = (at + step + list.length) % list.length;
        const it = items[list[at]];
        video.poster = it.poster;
        video.src = it.video;
        video.setAttribute("aria-label", it.label);
        box.querySelector("strong").textContent = it.label;
        box.querySelector(".rv-foot span").textContent = (at + 1) + " of " + list.length;
        link.href = whatsappLink("Hi ShutterLockSolutions, I saw your \"" + it.label + "\" and I want a video like this for my business.");
        const p = video.play();
        if (p) p.catch(() => {});
        trackEvent("reel_view", { reel: it.label });
      };
      // The opened tab's reels come first, then the rest.
      const order = Array.prototype.map.call(document.querySelectorAll(".reel-open"), (b) => +b.dataset.reel);
      document.querySelectorAll(".reel-open").forEach((b) => b.addEventListener("click", () => {
        list = order; at = order.indexOf(+b.dataset.reel);
        box.showModal();
        if (window.siteScroll) window.siteScroll.stop();
        show(0);
      }));
      box.querySelector(".rv-prev").addEventListener("click", () => show(-1));
      box.querySelector(".rv-next").addEventListener("click", () => show(1));
      box.querySelector(".rv-close").addEventListener("click", () => box.close());
      box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("rv-body")) box.close(); });
      box.addEventListener("close", () => {
        video.pause(); video.removeAttribute("src"); video.load();
        if (window.siteScroll) window.siteScroll.start();
      });
      box.addEventListener("keydown", (e) => {
        if (e.target === video) return;
        if (e.key === "ArrowRight") show(1);
        if (e.key === "ArrowLeft") show(-1);
      });
      let x0 = 0, y0 = 0;
      video.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      video.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
        // Ignore drags that start on the seek bar.
        if (y0 > video.getBoundingClientRect().bottom - 70) return;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 55) show((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? 1 : -1);
      }, { passive: true });
    },
  };

  /* Project planner: choices turn into a WhatsApp message. */
  const chip = (type, name, label) => h("label", { class: "chip" }, [h("input", { type, name, value: label }), h("span", {}, [label])]);
  const PlanComponent = {
    render() {
      const p = C.plan;
      mount("plan-mount", h("section", { class: "plan", id: "plan" }, [
        h("div", { class: "p-head reveal" }, [h("span", { class: "tag mono" }, [p.tag]), h("h2", {}, [p.heading])]),
        h("form", { class: "plan-grid reveal", id: "planForm" }, [
          h("div", { class: "plan-ask" }, [
            h("fieldset", {}, [h("legend", {}, [p.needLabel]), h("div", { class: "chips" }, p.needs.map((n) => chip("checkbox", "need", n)))]),
            h("label", { class: "plan-biz" }, [h("span", {}, [p.bizLabel]), h("input", { type: "text", name: "biz", maxlength: "80", placeholder: p.bizPlaceholder, autocomplete: "organization" })]),
            h("fieldset", {}, [h("legend", {}, [p.whenLabel]), h("div", { class: "chips" }, p.whens.map((n) => chip("radio", "when", n)))]),
          ]),
          h("div", { class: "plan-out" }, [
            h("p", { class: "plan-msg", "aria-live": "polite" }),
            h("a", { class: "btn-primary", target: "_blank", rel: "noopener" }, [p.sendLabel + " →"]),
            h("small", {}, [p.note]),
          ]),
        ]),
      ]));
    },
    bind() {
      const form = document.getElementById("planForm");
      if (!form) return;
      const msg = form.querySelector(".plan-msg"), send = form.querySelector(".plan-out a");
      const update = () => {
        const d = new FormData(form), needs = d.getAll("need"), biz = d.get("biz").trim(), when = d.get("when");
        const lines = ["Hi ShutterLockSolutions,"];
        lines.push(needs.length ? "I need: " + needs.join(", ") + "." : "I want to talk about a project.");
        if (biz) lines.push("My business: " + biz + ".");
        if (when) lines.push(when === "Just exploring" ? "I'm just exploring for now." : "I want to start " + when.toLowerCase() + ".");
        const text = lines.join("\n");
        msg.textContent = text;
        send.href = whatsappLink(text);
      };
      form.addEventListener("input", update);
      form.addEventListener("submit", (e) => { e.preventDefault(); send.click(); });
      update();
    },
  };

  /* Call request: a day and a part of the day, sent on WhatsApp. */
  const CallTimeComponent = {
    node() {
      const c = C.callback, days = [];
      for (let i = 1; i <= 5; i++) {
        const d = new Date(); d.setDate(d.getDate() + i);
        days.push(d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }));
      }
      const form = h("form", { class: "calltime reveal" }, [
        h("h3", {}, [c.heading]),
        h("div", { class: "chips", role: "group", "aria-label": "Day" }, days.map((d) => chip("radio", "day", d))),
        h("div", { class: "chips", role: "group", "aria-label": "Time" }, c.slots.map((d) => chip("radio", "slot", d))),
        h("a", { class: "btn-primary", target: "_blank", rel: "noopener" }, [c.sendLabel + " →"]),
        h("small", {}, [c.note]),
      ]);
      form.querySelector("[name=day]").checked = true;
      form.querySelector("[name=slot]").checked = true;
      const update = () => {
        const d = new FormData(form);
        form.querySelector("a").href = whatsappLink("Hi ShutterLockSolutions, please call me on " + d.get("day") + ", " + d.get("slot").toLowerCase() + ".");
      };
      form.addEventListener("input", update);
      form.addEventListener("submit", (e) => e.preventDefault());
      update();
      return form;
    },
  };

  const AiVideoComponent = {
    render() {
      const av = C.aiVideoSection;
      const words = av.heading.split(" ");
      const splitAt = Math.max(words.length - (av.headingAccentWords || 1), 0);
      const plain = words.slice(0, splitAt).join(" ");
      const accent = words.slice(splitAt).join(" ");

      const visual = h("div", { class: "av-visual reveal" }, [
        h("div", { class: "av-frame" }, [
          h("video", {
            class: "av-real-video", poster: "assets/video/ecoconnex-promo-poster.jpg",
            controls: "controls", preload: "metadata", playsinline: "playsinline",
          }, [
            h("source", { src: "assets/video/ecoconnex-promo.mp4", type: "video/mp4" }),
          ]),
          h("div", { class: "sv-mock-waveform", style: "margin-top:16px;" }, [30, 55, 40, 70, 45, 65, 35, 60, 42, 50].map((v) => h("i", { style: "height:" + v + "%" }))),
        ]),
        // Vertical reel preview — a second device layer signalling the
        // output is native to short-form/social video, not a flat panel.
        h("div", { class: "av-reel", "aria-hidden": "true" }, [
          h("div", { class: "reel-fill" }, [
            h("span", { class: "reel-play" }, [h("svg", { width: "10", height: "10", viewBox: "0 0 24 24", fill: "none", focusable: "false", html: '<path d="M6 4l14 8-14 8V4z" fill="#0A0A0B"/>' })]),
          ]),
          h("div", { class: "reel-bar", style: "width:70%;" }), h("div", { class: "reel-bar", style: "width:45%;" }),
        ]),
        h("div", { class: "av-chip", "aria-hidden": "true" }, [h("span", { class: "dot" }), "AI-generated"]),
      ]);

      const info = h("div", { class: "av-info reveal" }, [
        h("span", { class: "tag mono" }, [av.tag]),
        h("h2", {}, [plain + (plain ? " " : ""), h("span", { class: "av-accent" }, [accent])]),
        h("p", {}, [av.lead]),
        h("ul", { class: "cs-caps av-caps" }, av.capabilities.map((c) => h("li", {}, [c]))),
        h("a", { class: "btn-primary", href: "ai-video/" }, [av.ctaLabel + " →"]),
      ]);

      const section = h("section", { class: "ai-video" }, [
        h("div", { class: "av-grid" }, [visual, info]),
      ]);
      mount("aivideo-mount", section);
    },
  };


  const PricingComponent = {
    render() {
      const p = C.pricing;
      if (!p) return;
      mount("pricing-mount", h("section", { class: "pricing", id: "pricing" }, [
        h("div", { class: "vp-head reveal" }, [h("span", { class: "tag mono" }, [p.tag]), h("h2", {}, [p.heading]), h("p", {}, [p.lead])]),
        h("div", { class: "price-grid" }, p.plans.map((plan) => h("div", { class: "price-card reveal" + (plan.featured ? " featured" : "") }, [
          plan.badge ? h("span", { class: "price-badge" }, [plan.badge]) : null,
          h("h3", {}, [plan.name]),
          h("div", { class: "price-amount" }, [h("strong", {}, [plan.price]), h("span", {}, [plan.unit])]),
          h("ul", {}, plan.points.map((t) => h("li", {}, [t]))),
          h("a", { class: "btn-primary", target: "_blank", rel: "noopener",
            href: whatsappLink("Hi ShutterLockSolutions, I want to book the " + plan.name + " (" + plan.price + ")."),
            onclick: () => trackEvent("select_plan", { plan: plan.name }) }, [p.cta]),
        ]))),
      ]));
    },
  };

  /* ---------------------------------------------------------------------
   * FAQ (accordion — one open at a time, keyboard + ARIA accessible)
   * ------------------------------------------------------------------- */
  const FaqComponent = {
    render(data, mountId, idPrefix) {
      data = data || C.faq;
      mountId = mountId || "faq-mount";
      idPrefix = idPrefix || "faq";
      const items = data.items.map((item, i) => {
        const qId = idPrefix + "-h-" + i;
        const aId = idPrefix + "-a-" + i;
        return h("div", { class: "faq-item", "data-open": "false" }, [
          h("h3", {}, [
            h("button", { class: "faq-q", "aria-expanded": "false", "aria-controls": aId, id: qId }, [
              item.q,
              h("span", { class: "plus", "aria-hidden": "true" }),
            ]),
          ]),
          h("div", { class: "faq-a-wrap", id: aId, role: "region", "aria-labelledby": qId }, [
            h("div", { class: "faq-a-inner" }, [h("p", { class: "faq-a" }, [item.a])]),
          ]),
        ]);
      });

      const section = h("section", { class: "faq", id: mountId === "faq-mount" ? "faq" : mountId.replace("-mount", "") }, [
        h("div", { class: "p-head reveal" }, [
          h("span", { class: "tag mono" }, [data.tag]),
          h("h2", {}, [data.heading]),
          h("p", {}, [data.lead]),
        ]),
        h("div", { class: "faq-list reveal" }, items),
      ]);
      mount(mountId, section);
    },
    bind() {
      const items = Array.from(document.querySelectorAll(".faq-item"));
      items.forEach((item) => {
        const btn = item.querySelector(".faq-q");
        btn.addEventListener("click", () => {
          const isOpen = item.getAttribute("data-open") === "true";
          items.forEach((other) => {
            other.setAttribute("data-open", "false");
            other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          });
          if (!isOpen) {
            item.setAttribute("data-open", "true");
            btn.setAttribute("aria-expanded", "true");
          }
        });
        btn.addEventListener("keydown", (e) => {
          const idx = items.indexOf(item);
          if (e.key === "ArrowDown") { e.preventDefault(); (items[idx + 1] || items[0]).querySelector(".faq-q").focus(); }
          if (e.key === "ArrowUp") { e.preventDefault(); (items[idx - 1] || items[items.length - 1]).querySelector(".faq-q").focus(); }
        });
      });
    },
  };

  /* ---------------------------------------------------------------------
   * CTA
   * ------------------------------------------------------------------- */
  const CtaComponent = {
    render(data, mountId) {
      data = data || C.cta;
      mountId = mountId || "cta-mount";
      const primaryHref = (data.ctaPrimary && data.ctaPrimary.href) || C.hero.ctaPrimary.href;
      const primaryLabel = (data.ctaPrimary && data.ctaPrimary.label) || C.cta.ctaPrimary.label;
      const secondaryLabel = (data.ctaSecondary && data.ctaSecondary.label) || C.cta.ctaSecondary.label;
      const section = h("section", { class: "cta-section" }, [
        h("div", { class: "inner reveal" }, [
          h("h2", {}, [data.heading]),
          h("p", {}, [data.lead]),
          h("div", { class: "cta-actions" }, [
            h("a", { href: primaryHref, class: "btn-primary" }, [primaryLabel + " →"]),
            h("a", { href: whatsappLink(), target: "_blank", rel: "noopener", class: "btn-outline" }, [secondaryLabel]),
          ]),
        ]),
      ]);
      mount(mountId, section);
    },
  };

  /* ---------------------------------------------------------------------
   * CONTACT
   * ------------------------------------------------------------------- */
  const ContactComponent = {
    render() {
      const f = C.contactSection.form;
      const icon = (pathHtml) => h("div", { class: "ic" }, [h("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html: pathHtml })]);

      const details = h("div", { class: "contact-details reveal" }, [
        h("div", { class: "cdrow" }, [
          icon('<path d="M20.5 3.5A11 11 0 003.7 17.4L3 21l3.7-1a11 11 0 0013.8-16.5z" stroke="#12302c" stroke-width="1.6"/>'),
          h("div", {}, [h("small", {}, ["WhatsApp"]), h("a", { href: whatsappLink(), target: "_blank", rel: "noopener" }, [C.contact.phoneDisplay])]),
        ]),
        h("div", { class: "cdrow" }, [
          icon('<path d="M3 5c0 9 7 16 16 16l3-4-6-3-2 2c-2-1-4-3-5-5l2-2-3-6-4 1" stroke="#12302c" stroke-width="1.6" stroke-linejoin="round"/>'),
          h("div", {}, [h("small", {}, ["Phone"]), h("a", { href: "tel:" + C.contact.phoneE164 }, [C.contact.phoneDisplay])]),
        ]),
        h("div", { class: "cdrow" }, [
          icon('<rect x="3" y="5" width="18" height="14" rx="2" stroke="#12302c" stroke-width="1.6"/><path d="M3 7l9 6 9-6" stroke="#12302c" stroke-width="1.6"/>'),
          h("div", {}, [h("small", {}, ["Email"]), h("a", { href: "mailto:" + C.contact.email }, [C.contact.email])]),
        ]),
      ]);

      const reassurance = (C.contactSection.reassurance || []).length
        ? h("ul", { class: "contact-reassure reveal" }, C.contactSection.reassurance.map((r) =>
            h("li", {}, [
              h("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false",
                html: '<path d="M4 12.5l5 5L20 6.5" stroke="#12302c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' }),
              r,
            ])
          ))
        : null;

      // Fields are built from config so labels/order/types stay in one place.
      // The `name` attribute is passed through verbatim — Formspree depends
      // on these exact values.
      const buildField = (fd) => {
        const id = "cf-" + fd.name;
        const labelNode = h("label", { for: id }, [
          fd.label,
          fd.required ? h("span", { class: "req", "aria-hidden": "true" }, [" *"]) : null,
        ]);

        let control;
        if (fd.type === "select") {
          control = h("select", {
            id, name: fd.name,
            ...(fd.required ? { required: "required" } : {}),
          }, [
            h("option", { value: "", disabled: "disabled", selected: "selected" }, [f.servicePlaceholder || "Select"]),
            ...f.services.map((s) => h("option", {}, [s])),
          ]);
        } else if (fd.type === "textarea") {
          control = h("textarea", {
            id, name: fd.name, rows: String(fd.rows || 4),
            ...(fd.required ? { required: "required" } : {}),
          });
        } else {
          control = h("input", {
            id, name: fd.name, type: fd.type,
            ...(fd.autocomplete ? { autocomplete: fd.autocomplete } : {}),
            ...(fd.required ? { required: "required" } : {}),
          });
        }
        return h("div", { class: "field" + (fd.half ? " field-half" : "") }, [labelNode, control]);
      };

      const form = h("form", { class: "enquiry reveal" }, [
        h("div", { class: "field-grid" }, f.fields.map(buildField)),
        f.requiredNote ? h("p", { class: "form-required-note" }, [f.requiredNote]) : null,
        h("button", { type: "submit" }, [f.submitLabel]),
        f.submitNote ? h("p", { class: "form-submit-note" }, [f.submitNote]) : null,
        h("p", { class: "form-status", "aria-live": "polite" }),
      ]);

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = C.contactSection.form;
        const button = form.querySelector("button");
        const status = form.querySelector(".form-status");
        const endpoint = f.endpoint;

        if (!endpoint) {
          // No form service configured yet — keep the site usable without
          // pretending the message was sent anywhere. See README for setup.
          status.textContent = "Contact form isn't fully set up yet — please reach out via WhatsApp, phone, or email above.";
          status.classList.add("form-status-error");
          return;
        }

        button.disabled = true;
        button.textContent = f.submitLabelSending;
        status.textContent = "";
        status.classList.remove("form-status-error", "form-status-success");

        fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        })
          .then((res) => {
            if (res.ok) {
              button.textContent = f.submitLabelSuccess;
              status.textContent = "Thanks — we'll get back to you soon.";
              status.classList.add("form-status-success");
              trackEvent("generate_lead", { form_name: "contact_form" });
              form.reset();
            } else {
              throw new Error("Form submission failed");
            }
          })
          .catch(() => {
            button.disabled = false;
            button.textContent = f.submitLabel;
            status.textContent = f.submitLabelError + " — or reach us directly via WhatsApp/phone above.";
            status.classList.add("form-status-error");
          });
      });

      const section = h("section", { class: "contact", id: "contact" }, [
        h("div", { class: "contact-left" }, [
          h("div", { class: "p-head reveal" }, [
            h("span", { class: "tag mono" }, [C.contactSection.tag]),
            h("h2", {}, [C.contactSection.heading]),
            C.contactSection.lead ? h("p", {}, [C.contactSection.lead]) : null,
          ]),
          details,
          CallTimeComponent.node(),
          reassurance,
        ]),
        form,
      ]);
      mount("contact-mount", section);
    },
  };

  /* ---------------------------------------------------------------------
   * FOOTER + WHATSAPP FLOAT
   * ------------------------------------------------------------------- */
  const FooterComponent = {
    render(basePath) {
      basePath = basePath || "";
      const linkHref = (href) => (href.indexOf("#") === 0 ? basePath + href : href);
      const assetPrefix = basePath ? "../" : "";
      const footer = h("footer", {}, [
        h("div", { class: "foot-grid" }, [
          h("div", { class: "foot-brand" }, [
            h("div", { class: "logo" }, [logoImg(assetPrefix), C.brand.name]),
            h("p", {}, [C.brand.tagline]),
            h("div", { class: "foot-social" }, [
              h("a", { href: C.social.instagram, target: "_blank", rel: "noopener", "aria-label": "ShutterLock.ai on Instagram" }, [
                h("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html:
                  '<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/>' }),
              ]),
              h("a", { href: C.social.facebook, target: "_blank", rel: "noopener", "aria-label": "ShutterLock.ai on Facebook" }, [
                h("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html:
                  '<path d="M15 8.5h2V5.3c-.35-.05-1.55-.15-2.96-.15-2.93 0-4.94 1.79-4.94 5.08v2.77H6v3.6h3.1V21h3.7v-4.4h3l.48-3.6h-3.48v-2.4c0-1.04.29-1.75 1.78-1.75z" fill="currentColor"/>' }),
              ]),
              h("a", { href: C.social.youtube, target: "_blank", rel: "noopener", "aria-label": "ShutterLock.ai on YouTube" }, [
                h("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html:
                  '<rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" stroke-width="1.7"/><path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor"/>' }),
              ]),
            ]),
          ]),
          h("div", {}, [
            h("h3", {}, ["Services"]),
            h("ul", {}, C.services.items.map((s) => h("li", {}, [h("a", { href: basePath ? "index.html?service=" + s.slug : "services/index.html?service=" + s.slug }, [s.title])]))),
          ]),
          h("div", {}, [
            h("h3", {}, ["Quick Links"]),
            h("ul", {}, C.footer.quickLinks.map((l) => h("li", {}, [h("a", { href: linkHref(l.href) }, [l.label])]))),
          ]),
          h("div", {}, [
            h("h3", {}, ["Contact"]),
            h("ul", {}, [
              h("li", {}, [h("a", { href: "tel:" + C.contact.phoneE164 }, [C.contact.phoneDisplay])]),
              h("li", {}, [h("a", { href: "mailto:" + C.contact.email }, [C.contact.email])]),
            ]),
          ]),
        ]),
        h("div", { class: "foot-bottom" }, [
          h("span", {}, ["© " + C.footer.year + " " + C.brand.name + ". All rights reserved."]),
          h("span", { style: "display:flex;gap:16px;align-items:center;flex-wrap:wrap;" }, [
            h("a", { href: basePath ? "../privacy/index.html" : "privacy/index.html", style: "text-decoration:underline;text-underline-offset:3px;" }, ["Privacy Policy"]),
            h("span", {}, [C.footer.bottomNote]),
          ]),
        ]),
      ]);
      footer.appendChild(h("div", { class: "foot-mark", "aria-hidden": "true" }, [h("span", {}, [C.brand.name])]));
      mount("footer-mount", footer);
      const mark = footer.querySelector(".foot-mark");
      if ("IntersectionObserver" in window) new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { mark.classList.add("in"); o.disconnect(); } }), { threshold: 0.35 }).observe(mark);
      else mark.classList.add("in");

      const waFloat = h("a", { class: "wa-float", href: whatsappLink(), target: "_blank", rel: "noopener", "aria-label": "Chat on WhatsApp" }, [
        h("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html: '<path d="M20.5 3.5A11 11 0 003.7 17.4L3 21l3.7-1a11 11 0 0013.8-16.5z" stroke="#fff" stroke-width="1.8"/>' }),
        h("span", { class: "wa-text" }, ["Let's Talk"]),
      ]);
      document.body.appendChild(waFloat);

      // Sticky mobile Call + WhatsApp bar — mobile-only (see CSS), hidden on
      // desktop. The existing wa-float button is hidden on mobile via CSS
      // once this bar is present, so there's no duplicate WhatsApp CTA.
      const mobileBar = h("div", { class: "mobile-cta-bar" }, [
        h("a", { href: "tel:" + C.contact.phoneE164, class: "mcb-btn mcb-call" }, [
          h("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html: '<path d="M3 5c0 9 7 16 16 16l3-4-6-3-2 2c-2-1-4-3-5-5l2-2-3-6-4 1" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' }),
          "Call Now",
        ]),
        h("a", { href: whatsappLink(), target: "_blank", rel: "noopener", class: "mcb-btn mcb-wa" }, [
          h("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", html: '<path d="M20.5 3.5A11 11 0 003.7 17.4L3 21l3.7-1a11 11 0 0013.8-16.5z" stroke="currentColor" stroke-width="1.8"/>' }),
          "WhatsApp",
        ]),
      ]);
      document.body.appendChild(mobileBar);
    },
  };

  /* ---------------------------------------------------------------------
   * SHARED EXPORTS — reused as-is by service pages (js/pages/service.js)
   * so there is exactly ONE Header, Footer, FAQ, CTA and Process
   * implementation across the whole site, never a duplicate.
   * ------------------------------------------------------------------- */
  /* ---------------------------------------------------------------------
   * QUICK ENQUIRY — user-initiated slide-in tab (not an automatic popup).
   * Sits alongside the WhatsApp float, appended once to <body> on every
   * page (home + all service pages). Reuses the same Formspree endpoint
   * as the main contact form — single source of truth for delivery.
   * ------------------------------------------------------------------- */
  const QuickEnquiryComponent = {
    render() {
      const q = C.quickEnquiry;

      const overlay = h("div", { class: "qe-overlay", id: "qeOverlay" });

      const form = h("form", { class: "qe-form" }, [
        h("input", { type: "hidden", name: "_subject", value: "Quick Enquiry — ShutterLockSolutions" }),
        h("input", { type: "text", name: "name", placeholder: "Your name", required: "required", autocomplete: "name" }),
        h("input", { type: "tel", name: "phone", placeholder: "Phone number", required: "required", autocomplete: "tel" }),
        h("input", { type: "email", name: "email", placeholder: "Email address", required: "required", autocomplete: "email" }),
        h("button", { type: "submit" }, [q.submitLabel]),
        h("p", { class: "form-status", "aria-live": "polite" }),
      ]);

      const panel = h("div", { class: "qe-panel", id: "qePanel", role: "dialog", "aria-modal": "true", "aria-labelledby": "qeHeading" }, [
        h("button", { class: "qe-close", id: "qeClose", "aria-label": "Close quick enquiry" }, ["✕"]),
        h("h3", { id: "qeHeading" }, [q.heading]),
        h("p", { class: "qe-lead" }, [q.lead]),
        form,
      ]);

      document.body.appendChild(overlay);
      document.body.appendChild(panel);
    },
    bind() {
      const panel = document.getElementById("qePanel");
      const overlay = document.getElementById("qeOverlay");
      const closeBtn = document.getElementById("qeClose");
      if (!panel || !overlay) return;

      let lastFocused = null;
      let busy = false;
      // On the designs page every design has its own WhatsApp button, so no pop-up.
      const browsing = document.body.dataset.page === "designs";
      document.addEventListener("input", () => { busy = true; }, { once: true });
      function open() {
        lastFocused = document.activeElement;
        panel.classList.add("open");
        overlay.classList.add("open");
        const firstInput = panel.querySelector("input");
        if (firstInput) firstInput.focus();
      }
      function close() {
        panel.classList.remove("open");
        overlay.classList.remove("open");
        if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
      }

      closeBtn.addEventListener("click", close);
      overlay.addEventListener("click", close);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && panel.classList.contains("open")) close();
      });

      // Center-screen popup shown automatically, once per browser session,
      // shortly after the visitor arrives — no side tab to click. If they
      // close it (✕, overlay click, or Escape), it stays closed for the
      // rest of the session and does not reappear.
      const AUTO_OPEN_KEY = "sls_qe_auto_shown";
      try {
        if (!sessionStorage.getItem(AUTO_OPEN_KEY)) {
          setTimeout(() => {
            // Never interrupt someone who is already filling something in or
            // watching a reel.
            if (busy || browsing || document.querySelector("dialog[open]")) return;
            if (!panel.classList.contains("open")) open();
            try { sessionStorage.setItem(AUTO_OPEN_KEY, "1"); } catch (err) {}
          }, 30000);
        }
      } catch (err) {
        // sessionStorage unavailable (e.g. strict privacy mode) — fall back
        // to a one-time auto-open for this page load only.
        setTimeout(() => { if (!busy && !browsing && !panel.classList.contains("open")) open(); }, 30000);
      }

      const form = panel.querySelector(".qe-form");
      const status = form.querySelector(".form-status");
      const q = C.quickEnquiry;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const endpoint = C.contactSection.form.endpoint;
        const button = form.querySelector("button[type=submit]");

        if (!endpoint) {
          status.textContent = "Quick enquiry isn't fully set up yet — please use WhatsApp instead.";
          status.classList.add("form-status-error");
          return;
        }

        button.disabled = true;
        button.textContent = q.submitLabelSending;
        status.textContent = "";
        status.classList.remove("form-status-error", "form-status-success");

        fetch(endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        })
          .then((res) => {
            if (res.ok) {
              status.textContent = q.submitLabelSuccess;
              status.classList.add("form-status-success");
              button.textContent = q.submitLabel;
              button.disabled = false;
              trackEvent("generate_lead", { form_name: "quick_enquiry_popup" });
              form.reset();
            } else {
              throw new Error("Quick enquiry submission failed");
            }
          })
          .catch(() => {
            button.disabled = false;
            button.textContent = q.submitLabel;
            status.textContent = q.submitLabelError;
            status.classList.add("form-status-error");
          });
      });
    },
  };

  window.SLSShared = {
    h, mount, whatsappLink,
    HeaderComponent, FooterComponent, FaqComponent, CtaComponent, ProcessComponent, QuickEnquiryComponent,
  };

  /* ---------------------------------------------------------------------
   * PAGE OBJECT — orchestrates every component (single entry point)
   * ------------------------------------------------------------------- */
  window.SLSPage = {
    components: [
      // Hero, services, designs, the four steps and before/after are in
      // js/components/homeStory.js. index.html sets the order on the page.
      HeaderComponent, QuizComponent, WhyComponent, WorkComponent, ReelViewerComponent, PlanComponent, AiVideoComponent, PricingComponent, FaqComponent, CtaComponent, ContactComponent, FooterComponent,
      QuickEnquiryComponent,
    ],
    renderAll() {
      this.components.forEach((c) => c.render && c.render());
    },
    bindAll() {
      this.components.forEach((c) => c.bind && c.bind());
    },
  };
})(window, document);
