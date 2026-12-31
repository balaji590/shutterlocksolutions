/**
 * DESIGNS PAGE: a filterable gallery of website concepts. A tile scrolls its
 * design on hover and opens the full page in a viewer. Content comes from
 * content.config.js -> designs.
 */
(function (window, document) {
  "use strict";

  window.DesignsPageBoot = {
    boot() {
      const S = window.SLSShared, h = S.h, C = window.SITE_CONTENT, D = C.designs, P = D.projects;
      const src = (name) => "../assets/designs/" + name + ".webp";
      const wa = (text) => S.whatsappLink("Hi ShutterLockSolutions, " + text);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const icon = (d) => h("svg", { viewBox: "0 0 24 24", width: "22", height: "22", fill: "none", "aria-hidden": "true", html: '<path d="' + d + '" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' });
      const paint = (el, p) => { el.style.setProperty("--bg", p.bg); el.style.setProperty("--fg", p.fg); };

      S.HeaderComponent.render("../index.html");
      S.QuickEnquiryComponent.render();

      /* Viewer */
      let shown = P, at = 0, now = null;
      const button = (label, d, fn) => {
        const b = h("button", { type: "button", "aria-label": label }, [icon(d)]);
        b.addEventListener("click", fn);
        return b;
      };
      const title = h("strong", {}), kind = h("small", {}), views = h("div", { class: "ds-views", role: "group", "aria-label": "Pages in this design" });
      const body = h("div", { class: "ds-sheet-body", tabindex: "0", "data-lenis-prevent": "" });
      const ask = h("a", { class: "btn-primary ds-sheet-ask", target: "_blank", rel: "noopener" }, ["I want a website like this"]);
      const step = (d) => { at = (at + d + shown.length) % shown.length; show(shown[at], 0); };
      const sheet = h("dialog", { class: "ds-sheet", "aria-label": "Full design" }, [
        h("div", { class: "ds-sheet-top" }, [h("div", {}, [title, kind]), views, h("div", { class: "ds-nav" }, [
          button("Previous design", "M15 5l-7 7 7 7", () => step(-1)), button("Next design", "M9 5l7 7-7 7", () => step(1)), button("Close", "M6 6l12 12M18 6L6 18", () => sheet.close()),
        ])]),
        body, ask,
      ]);
      document.body.appendChild(sheet);
      sheet.addEventListener("click", (e) => { if (e.target === body) sheet.close(); });
      sheet.addEventListener("close", () => { if (window.siteScroll) window.siteScroll.start(); });
      sheet.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

      const show = (p, i) => {
        const v = p.views[i];
        if (now !== p) {
          now = p;
          paint(sheet, p);
          title.textContent = p.title;
          kind.textContent = p.kind;
          views.textContent = "";
          if (p.views.length > 1) p.views.forEach((x, n) => {
            const b = h("button", { type: "button" }, [x.label]);
            b.addEventListener("click", () => show(p, n));
            views.appendChild(b);
          });
        }
        [...views.children].forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
        body.textContent = "";
        body.appendChild(h("img", { src: src(v.img), alt: p.title + " design, " + v.label, width: String(v.w || 1200), height: String(v.h) }));
        body.classList.toggle("narrow", !!v.w && v.w < 1200);
        body.scrollTop = 0;
        ask.textContent = p.app ? "I want an app like this" : "I want a website like this";
        ask.href = wa("I saw the " + p.title + " design" + (p.views.length > 1 ? " (" + v.label + ")" : "") + " and I want " + (p.app ? "an app" : "a website") + " like this.");
      };
      const open = (p, i) => {
        if (!sheet.showModal) { window.open(src(p.views[i].img)); return; }
        at = Math.max(0, shown.indexOf(p));
        show(p, i);
        sheet.showModal();
        body.focus({ preventScroll: true });
        if (window.siteScroll) window.siteScroll.stop();
      };

      /* Gallery */
      const shot = (p, v) => {
        const img = h("img", { src: src(v.img), alt: p.title + " design, " + v.label, width: String(v.w || 1200), height: String(v.h), loading: "lazy" });
        // Taller pages take longer, so every tile moves at a similar speed.
        img.style.setProperty("--t", Math.max(3, Math.min(11, (v.h / (v.w || 1200)) * 4.2)).toFixed(1) + "s");
        return img;
      };
      const tiles = P.map((p) => {
        const wide = p.key === "dj";
        const go = h("button", { type: "button", class: "ds-open", "aria-label": "Open the " + p.title + " design" }, [icon("M7 17L17 7M9 7h8v8")]);
        go.addEventListener("click", () => open(p, 0));
        const inside = wide
          ? h("div", { class: "ds-looks" }, p.views.map((v, i) => {
            const b = h("button", { type: "button", class: "ds-peek", "aria-label": "Open the " + v.label + " look" }, [shot(p, v)]);
            b.addEventListener("click", () => open(p, i));
            return b;
          }))
          : h("div", { class: "ds-peek" }, [shot(p, p.views[p.cover || 0])]);
        const el = h("article", { class: "ds-tile" + (wide ? " wide" : "") + (p.app ? " app" : ""), id: p.key }, [h("div", {}, [h("h2", {}, [p.title]), h("p", {}, [p.kind + (p.views.length > 1 && !wide ? ", " + p.views.length + " pages" : "")])]), go, inside]);
        paint(el, p);
        if (!still) {
          el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") el.classList.add("play"); });
          el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") el.classList.remove("play"); });
        }
        return el;
      });
      // Touch screens have no hover: a tile plays while it is in the middle.
      if (!still && "IntersectionObserver" in window && window.matchMedia("(hover: none)").matches) {
        const io = new IntersectionObserver((list) => list.forEach((e) => e.target.classList.toggle("play", e.isIntersecting)), { rootMargin: "-38% 0px -38% 0px" });
        tiles.forEach((t) => io.observe(t));
      }

      // Column spans for n normal tiles, so every row is filled.
      const spans = (n) => {
        const out = [];
        let flip = false;
        while (n > 0) {
          if (n === 1) { out.push(12); n = 0; }
          else if (n === 2 || n === 4 || (n > 4 && out.length < 4)) { out.push(...(flip ? [5, 7] : [7, 5])); flip = !flip; n -= 2; }
          else { out.push(4, 4, 4); n -= 3; }
        }
        return out;
      };
      const grid = h("div", { class: "ds-grid", "aria-live": "off" });
      const layout = (group) => {
        shown = P.filter((p) => group === "all" || p.group === group);
        const list = tiles.filter((t, i) => shown.includes(P[i]));
        const plain = (t) => !t.matches(".wide,.app"), size = spans(list.filter(plain).length);
        let i = 0;
        list.forEach((t) => t.style.setProperty("--s", plain(t) ? size[i++] : t.matches(".app") ? 6 : 12));
        grid.replaceChildren(...list);
      };
      const chips = D.groups.map(([key, label]) => {
        const b = h("button", { type: "button", "aria-pressed": String(key === "all") }, [label]);
        b.addEventListener("click", () => {
          chips.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          if (document.startViewTransition && !still) document.startViewTransition(() => layout(key));
          else layout(key);
        });
        return b;
      });
      layout("all");

      /* Moving wall in the hero; each column holds its set twice to loop. */
      const wall = [["jewels", "app-shop", "gym", "handloom-home", "cakes"], ["hillstay", "gadgets", "app-cafe", "silk-collections", "homes"], ["beauty", "cafe", "app-stay", "store-home-motion", "app-gym"]];
      const b = D.built;
      const browse = h("a", { class: "btn-primary", href: "#gallery" }, ["Browse the designs"]);
      browse.addEventListener("click", (e) => { if (window.siteScroll) { e.preventDefault(); window.siteScroll.scrollTo("#gallery", { offset: -40 }); } });
      document.getElementById("designs-mount").appendChild(h("div", { class: "ds" }, [
        h("section", { class: "ds-hero" }, [
          h("div", {}, [h("h1", {}, [D.heading]), h("p", {}, [D.lead]), h("div", { class: "ds-act" }, [browse])]),
          h("div", { class: "ds-wall", "aria-hidden": "true" }, [h("div", { class: "ds-wall-in" }, wall.map((col) => h("div", { class: "ds-col" }, [...col, ...col].map((n) => h("img", { src: src("t-" + n), alt: "", width: "440", height: "528" })))))]),
        ]),
        h("section", { class: "ds-gal", id: "gallery" }, [
          h("div", { class: "ds-chips", role: "group", "aria-label": "Filter designs" }, chips),
          grid,
          h("p", { class: "ds-note" }, [D.note]),
        ]),
        h("section", { class: "ds-built" }, [
          h("div", { class: "reveal" }, [h("h2", {}, [b.title]), h("p", {}, [b.text]), h("div", { class: "ds-act" }, [
            h("a", { class: "btn-primary", href: b.href, target: "_blank", rel: "noopener" }, [b.cta]),
            h("a", { class: "btn-outline", href: "../index.html#plan" }, ["Plan your website"]),
          ])]),
          h("a", { class: "ds-frame reveal", href: b.href, target: "_blank", rel: "noopener", "aria-label": b.cta }, [
            h("span", { class: "browser-bar" }, [h("span", { class: "browser-dots" }, [h("span", {}), h("span", {}), h("span", {})]), h("span", { class: "browser-url" }, ["ecoconnex.in"])]),
            h("div", { class: "tour" }, [h("img", { src: b.img, alt: "Eco Connex home page", loading: "lazy", width: String(b.w), height: String(b.h) })]),
          ]),
        ]),
      ]));

      // designs/#gym opens that design straight away.
      const asked = P.find((p) => "#" + p.key === window.location.hash);
      if (asked) window.setTimeout(() => open(asked, 0), 350);

      S.FooterComponent.render("../index.html");
      S.HeaderComponent.bind();
      document.querySelectorAll(".desknav a[href='/designs/']").forEach((a) => a.setAttribute("aria-current", "page"));
      S.QuickEnquiryComponent.bind();
    },
  };
})(window, document);
