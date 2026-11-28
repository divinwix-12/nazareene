/* =========================================================
   Church of the Nazarene — Gatenga
   Site interactions & scroll animation (GSAP + ScrollTrigger + Lenis)
   ========================================================= */
(() => {
  "use strict";

  const html = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  const IMG_DIR = "assets/img/";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  let introPlayed = false;
  if (reduced) html.classList.add("reduced");

  const finishLoading = () => html.classList.remove("is-loading");

  if (!hasGSAP) {
    // Library failed to load: show everything statically.
    html.classList.add("no-anim");
    $$("[data-reveal]").forEach((el) => (el.style.opacity = 1));
    finishLoading();
    initMedia();
    initMenu();
    initHeader();
    initRails();
    initAccordions(false);
    initLightbox();
    setYear();
    return;
  }

  const { gsap } = window;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: "power3.out", duration: 1 });

  /* ---------------------------------------------------------
     Smooth scroll
  --------------------------------------------------------- */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  /* ---------------------------------------------------------
     Boot
  --------------------------------------------------------- */
  initMedia();
  initMenu();
  initHeader();
  initRails();
  initAccordions(true);
  initLightbox();
  initMagnetic();
  setYear();

  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => {
    initSplitHeadings();
    initReveals();
    initWordFill();
    initMarquees();
    initCounters();
    initParallax();
    initHero();
    initBible();
    initStack();
    initLogoMeaning();
    initEssentials();
    ScrollTrigger.refresh();
    runIntro();
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());

  /* ---------------------------------------------------------
     Media: real photos when present, generated art otherwise
     <figure class="media" data-img="hero.jpg" data-art="arches" data-parallax>
  --------------------------------------------------------- */
  function initMedia() {
    $$(".media").forEach((fig) => {
      if (fig.dataset.ready) return;
      fig.dataset.ready = "1";
      const host = fig.hasAttribute("data-parallax") ? document.createElement("div") : fig;
      if (host !== fig) {
        host.className = "media__parallax";
        fig.prepend(host);
      }
      if (fig.dataset.art) host.prepend(buildArt(fig.dataset.art, fig.dataset.artVariant, fig.dataset.label));
      if (fig.dataset.img) {
        const img = new Image();
        img.alt = fig.dataset.alt || "";
        img.decoding = "async";
        img.loading = fig.hasAttribute("data-eager") ? "eager" : "lazy";
        img.addEventListener("load", () => {
          fig.classList.add("is-loaded");
          if (hasGSAP) ScrollTrigger.refresh();
        });
        img.addEventListener("error", () => img.remove());
        img.src = IMG_DIR + fig.dataset.img;
        host.appendChild(img);
      }
    });

    // optional blocks (e.g. leadership cut-outs) appear only when their image exists
    $$("[data-optional]").forEach((block) => {
      const imgs = $$("img[data-src]", block);
      let shown = 0;
      imgs.forEach((img) => {
        const card = img.closest("[data-optional-item]") || img;
        card.hidden = true;
        img.addEventListener("load", () => {
          card.hidden = false;
          if (!shown++) block.classList.add("is-ready");
          if (hasGSAP) ScrollTrigger.refresh();
        });
        img.src = img.dataset.src;
      });
    });
  }

  function buildArt(kind, variant, label) {
    const art = document.createElement("div");
    art.className = "art art--" + kind + (variant ? " is-" + variant : "");
    art.setAttribute("aria-hidden", "true");

    if (kind === "arches") {
      const n = 7;
      for (let i = 0; i < n; i++) {
        const s = Math.pow(0.7, i);
        const a = document.createElement("span");
        a.className = "arch" + (i === n - 1 ? " arch--light" : "");
        a.style.setProperty("--w", 64 * s + "%");
        a.style.setProperty("--h", 88 * s + "%");
        a.style.bottom = (1 - s) * 26 + "%";
        art.appendChild(a);
      }
      const floor = document.createElement("span");
      floor.className = "floor";
      art.appendChild(floor);
    }

    if (kind === "light") {
      [10, 42, 74].forEach((l) => {
        const w = document.createElement("span");
        w.className = "window";
        w.style.left = l + "%";
        art.appendChild(w);
      });
      const beam = document.createElement("span");
      beam.className = "beam";
      art.appendChild(beam);
      [14, 5].forEach((b) => {
        const bench = document.createElement("span");
        bench.className = "bench";
        bench.style.bottom = b + "%";
        art.appendChild(bench);
      });
    }

    if (kind === "hills") art.innerHTML = hillsSVG(variant === "dark");

    if (kind === "mark") {
      art.innerHTML = '<svg viewBox="0 0 149 126"><use href="#nz-mark"/></svg>';
    }

    if (label) {
      const l = document.createElement("span");
      l.className = "art__label";
      l.textContent = label;
      art.appendChild(l);
    }
    return art;
  }

  // Layered hills — a nod to Rwanda, "the land of a thousand hills"
  function hillsSVG(dark) {
    const W = 800, H = 600;
    const light = ["#d7e8d0", "#b9d6b1", "#8fbd8a", "#4f9a55", "#217d26", "#155a19"];
    const night = ["#3b4a3b", "#33423a", "#2b3a2d", "#223024", "#1b261c", "#141c15"];
    const cols = dark ? night : light;
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    let out = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">`;
    out += `<circle cx="${W * 0.7}" cy="${H * 0.3}" r="${H * 0.09}" fill="#ffda1f" opacity="${dark ? 0.85 : 0.9}"/>`;
    cols.forEach((c, i) => {
      const base = H * (0.38 + i * 0.105);
      const amp = 28 + i * 10;
      let d = `M0 ${H} L0 ${base}`;
      const steps = 5 + (i % 3);
      let px = 0, py = base;
      for (let k = 1; k <= steps; k++) {
        const x = (W / steps) * k;
        const y = base + (rnd() - 0.6) * amp * 2;
        const cx = (px + x) / 2;
        d += ` C${cx} ${py} ${cx} ${y} ${x} ${y}`;
        px = x; py = y;
      }
      d += ` L${W} ${H} Z`;
      out += `<path d="${d}" fill="${c}"/>`;
    });
    return out + "</svg>";
  }

  /* ---------------------------------------------------------
     Header: solid after scrolling, hides on scroll down
  --------------------------------------------------------- */
  function initHeader() {
    const header = $(".site-header");
    if (!header) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 40);
      if (!html.classList.contains("menu-open")) {
        header.classList.toggle("is-hidden", y > 300 && y > lastY + 2);
        if (y < lastY - 2) header.classList.remove("is-hidden");
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMenu() {
    const btn = $(".menu-toggle");
    if (!btn) return;
    const close = () => {
      html.classList.remove("menu-open");
      btn.setAttribute("aria-expanded", "false");
      lenis && lenis.start();
    };
    btn.addEventListener("click", () => {
      const open = !html.classList.contains("menu-open");
      html.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open) { lenis && lenis.stop(); } else { lenis && lenis.start(); }
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && close());
    $$(".mobile-menu a").forEach((a) => a.addEventListener("click", close));
  }

  /* ---------------------------------------------------------
     Headings: line-by-line mask reveal
  --------------------------------------------------------- */
  function initSplitHeadings() {
    $$("[data-split]").forEach((el) => {
      if (reduced) return;
      const isIntro = el.closest("[data-intro]");
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          const opts = {
            yPercent: 110,
            duration: 1.15,
            stagger: 0.09,
            ease: "power4.out",
          };
          if (isIntro) {
            // re-splits after the intro has played (e.g. on resize) stay visible
            gsap.set(self.lines, { yPercent: introPlayed ? 0 : 110 });
            el._introLines = self.lines;
            return;
          }
          return gsap.from(self.lines, {
            ...opts,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        },
      });
    });
  }

  /* ---------------------------------------------------------
     Generic reveals
     data-reveal="up|fade|scale|clip|left|right"  data-delay="0.1"
     data-reveal-group: children with [data-reveal] stagger together
  --------------------------------------------------------- */
  function initReveals() {
    const groups = $$("[data-reveal-group]");
    const grouped = new Set();
    groups.forEach((g) => {
      const items = $$("[data-reveal]", g);
      items.forEach((i) => grouped.add(i));
      if (reduced) return gsap.set(items, { opacity: 1 });
      items.forEach((i) => gsap.set(i, fromVars(i.dataset.reveal)));
      ScrollTrigger.create({
        trigger: g,
        start: "top 85%",
        once: true,
        onEnter: () =>
          gsap.to(items, { ...toVars(), stagger: 0.09, duration: 1.1 }),
      });
    });

    $$("[data-reveal]").forEach((el) => {
      if (grouped.has(el) || el.closest("[data-intro]")) return;
      if (reduced) return gsap.set(el, { opacity: 1 });
      const type = el.dataset.reveal;
      gsap.set(el, fromVars(type));
      const innerMedia = type === "clip" ? el.querySelector(".media__parallax, .art, img") : null;
      if (innerMedia) gsap.set(innerMedia, { scale: 1.25 });
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(el, { ...toVars(type), delay: +el.dataset.delay || 0, duration: type === "clip" ? 1.5 : 1.1, ease: type === "clip" ? "expo.out" : "power3.out" });
          if (innerMedia) gsap.to(innerMedia, { scale: 1, duration: 1.8, ease: "expo.out", delay: +el.dataset.delay || 0 });
        },
      });
    });

    function fromVars(type) {
      switch (type) {
        case "fade": return { opacity: 0 };
        case "scale": return { opacity: 0, scale: 0.92 };
        case "left": return { opacity: 0, x: -50 };
        case "right": return { opacity: 0, x: 50 };
        case "clip": return { opacity: 1, clipPath: "inset(100% 0% 0% 0% round var(--radius))" };
        default: return { opacity: 0, y: 50 };
      }
    }
    function toVars(type) {
      if (type === "clip") return { clipPath: "inset(0% 0% 0% 0% round var(--radius))" };
      return { opacity: 1, x: 0, y: 0, scale: 1 };
    }
  }

  /* ---------------------------------------------------------
     Word-by-word colour fill tied to scroll
  --------------------------------------------------------- */
  function initWordFill() {
    $$("[data-words]").forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
      const ws = $$(".w", el);
      if (reduced) return gsap.set(ws, { opacity: 1 });
      gsap.to(ws, {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 45%", scrub: true },
      });
    });
  }

  /* ---------------------------------------------------------
     Marquee that reacts to scroll velocity/direction
  --------------------------------------------------------- */
  function initMarquees() {
    $$("[data-marquee]").forEach((m) => {
      const track = $(".marquee__track", m);
      if (!track) return;
      const original = track.innerHTML;
      track.innerHTML = original + original + original;
      if (reduced) return;
      const speed = +m.dataset.speed || 1;
      let dir = m.dataset.direction === "right" ? 1 : -1;
      let x = 0;
      let boost = 0;
      const third = () => track.scrollWidth / 3;
      gsap.ticker.add(() => {
        const w = third();
        x += (0.6 * speed + boost) * dir;
        if (x <= -w) x += w;
        if (x >= 0) x -= w;
        gsap.set(track, { x });
        boost *= 0.92;
      });
      ScrollTrigger.create({
        trigger: m,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          boost = Math.min(Math.abs(self.getVelocity()) / 140, 14);
          dir = (self.direction === 1 ? -1 : 1) * (m.dataset.direction === "right" ? -1 : 1);
        },
      });
    });
  }

  /* ---------------------------------------------------------
     Counters
  --------------------------------------------------------- */
  function initCounters() {
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count;
      const fmt = (v) => Math.round(v).toLocaleString("en-US");
      if (reduced) return (el.textContent = fmt(end));
      const o = { v: 0 };
      el.textContent = "0";
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () =>
          gsap.to(o, { v: end, duration: 2.4, ease: "power2.out", onUpdate: () => (el.textContent = fmt(o.v)) }),
      });
    });
  }

  /* ---------------------------------------------------------
     Image parallax
  --------------------------------------------------------- */
  function initParallax() {
    if (reduced) return;
    $$(".media[data-parallax]").forEach((fig) => {
      const inner = $(".media__parallax", fig);
      if (!inner) return;
      gsap.fromTo(inner, { yPercent: -7 }, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    $$("[data-speed]").forEach((el) => {
      if (el.hasAttribute("data-marquee")) return;
      const s = +el.dataset.speed;
      gsap.to(el, {
        y: () => -s * 100,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
    });
  }

  /* ---------------------------------------------------------
     Home hero: fly through the arches on scroll
  --------------------------------------------------------- */
  function initHero() {
    const hero = $("[data-hero]");
    if (!hero || reduced) return;
    const media = $(".hero__media", hero);
    const art = $(".art", hero);
    const img = $(".hero__media > img", hero);
    const inner = $(".hero__inner", hero);
    const card = $(".hero__card", hero);
    const tl = gsap.timeline({
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
    if (art) tl.to(art, { scale: 1.9, transformOrigin: "50% 78%", ease: "none" }, 0);
    if (img) tl.to(img, { scale: 1.18, ease: "none" }, 0);
    tl.to(media, { inset: 0, borderRadius: 0, ease: "none" }, 0);
    tl.to(inner, { y: -120, opacity: 0, ease: "none" }, 0);
    if (card) tl.to(card, { y: -200, opacity: 0, ease: "none" }, 0);
  }

  /* ---------------------------------------------------------
     The Word — a 3D Bible that opens and turns its pages
     as you scroll, then releases the dove of the Nazarene mark
  --------------------------------------------------------- */
  function initBible() {
    const section = $("[data-bible]");
    if (!section) return;
    const pin = $(".word__pin", section);
    const book = $(".bible", section);
    const cover = $(".bible__cover", section);
    const leaves = $$(".leaf", section).reverse(); // top leaf turns first
    const ribbon = $(".bible__ribbon", section);
    const dove = $(".bible__dove", section);
    const glow = $(".bible__glow", section);
    const steps = $$(".word__step", section);
    const bars = $$(".word__progress b", section);
    const pw = () => book.offsetWidth / 2;
    const ph = () => book.offsetHeight;

    gsap.set(book, { x: () => -pw() / 2, rotationX: 52, rotationZ: -14, scale: 0.86, transformPerspective: 0 });
    gsap.set([cover, ...leaves], { rotationY: 0, transformOrigin: "0% 50%" });
    gsap.set(steps.slice(1), { autoAlpha: 0, y: 24 });

    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, paused: reduced });

    const swap = (a, b, t) => {
      tl.to(steps[a], { autoAlpha: 0, y: -24, duration: 0.3, ease: "power2.in" }, t);
      tl.fromTo(steps[b], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, t + 0.25);
    };
    const flip = (el, t) => {
      tl.to(el, { rotationY: -180, duration: 1, ease: "power2.inOut" }, t);
      tl.to(el, { "--shade": 0.55, duration: 0.5, ease: "power1.in" }, t);
      tl.to(el, { "--shade": 0, duration: 0.5, ease: "power1.out" }, t + 0.5);
    };

    // open the book
    tl.to(book, { x: 0, rotationX: 18, rotationZ: 0, scale: 1, duration: 1.3 }, 0);
    flip(cover, 0.25);
    tl.fromTo(".bible__back--l", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 0.7);
    if (ribbon) tl.to(ribbon, { rotationZ: 6, duration: 1.2 }, 0.2);
    swap(0, 1, 0.55);
    if (bars[0]) tl.fromTo(bars[0], { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "none" }, 0.3);

    // turn the pages
    leaves.forEach((leaf, i) => {
      const t = 1.8 + i * 1.4;
      flip(leaf, t);
      swap(i + 1, i + 2, t + 0.45);
      if (bars[i + 1]) tl.fromTo(bars[i + 1], { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, t);
    });

    // the dove rises from the open Word
    const tEnd = 1.8 + leaves.length * 1.4 + 0.2;
    tl.to(book, { rotationX: 10, y: () => ph() * 0.12, duration: 1 }, tEnd);
    tl.fromTo(glow, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }, tEnd);
    tl.fromTo(dove,
      { opacity: 0, y: () => ph() * 0.05, scale: 0.55 },
      { opacity: 1, y: () => -ph() * 0.82, scale: 1, duration: 1.1, ease: "power3.out" },
      tEnd + 0.1);
    tl.to({}, { duration: 0.6 });

    if (reduced) {
      tl.progress(0.16).pause();
      gsap.set(steps, { autoAlpha: 0 });
      gsap.set(steps[1], { autoAlpha: 1, y: 0 });
      return;
    }

    ScrollTrigger.create({
      trigger: section,
      pin: pin,
      start: "top top",
      end: () => "+=" + window.innerHeight * 5,
      scrub: 1,
      animation: tl,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    });
  }

  /* ---------------------------------------------------------
     Stacking cards (core values)
  --------------------------------------------------------- */
  function initStack() {
    const cards = $$(".stack__card");
    if (!cards.length || reduced) return;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.93,
        filter: "brightness(0.82)",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
      });
    });
  }

  /* ---------------------------------------------------------
     Logo meaning: the mark assembles, then each part lights up
  --------------------------------------------------------- */
  function initLogoMeaning() {
    const wrap = $("[data-logo-meaning]");
    if (!wrap) return;
    const svg = $(".logo-meaning__art svg", wrap);
    const parts = { bible: $(".mk-bible", svg), dove: $(".mk-dove", svg), cross: $(".mk-cross", svg) };
    const items = $$(".meaning-list li", wrap);
    if (!reduced) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 70%", once: true } });
      tl.from(parts.bible, { y: 40, opacity: 0, duration: 1.2, ease: "expo.out" })
        .from(parts.cross, { y: -60, rotation: -25, opacity: 0, duration: 1.2, ease: "bounce.out", transformOrigin: "50% 0%" }, 0.3)
        .from(parts.dove, { y: 40, scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out", transformOrigin: "50% 100%" }, 0.5)
        .from(".logo-meaning__art .ring", { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out" }, 0);
    }
    items.forEach((li) => {
      const key = li.dataset.part;
      const activate = (on) => {
        li.classList.toggle("is-active", on);
        wrap.classList.toggle("has-focus", !!$(".meaning-list li.is-active", wrap));
        Object.entries(parts).forEach(([k, el]) => {
          gsap.to(el, { opacity: on && k !== key ? 0.25 : 1, duration: 0.5, overwrite: "auto" });
        });
      };
      li.addEventListener("mouseenter", () => activate(true));
      li.addEventListener("mouseleave", () => activate(false));
      li.addEventListener("focusin", () => activate(true));
      li.addEventListener("focusout", () => activate(false));
    });
  }

  function initEssentials() {
    if (reduced) return;
    $$(".essentials li").forEach((li) => {
      gsap.from(li, {
        opacity: 0, y: 30, duration: 1,
        scrollTrigger: { trigger: li, start: "top 90%", once: true },
      });
    });
  }

  /* ---------------------------------------------------------
     Horizontal rails: buttons + drag
  --------------------------------------------------------- */
  function initRails() {
    $$("[data-rail]").forEach((rail) => {
      const id = rail.id;
      const prev = $(`[data-rail-prev="${id}"]`);
      const next = $(`[data-rail-next="${id}"]`);
      const step = () => {
        const card = rail.querySelector(".rail__card");
        return card ? card.getBoundingClientRect().width + 20 : 320;
      };
      const update = () => {
        const max = rail.scrollWidth - rail.clientWidth - 4;
        if (prev) prev.disabled = rail.scrollLeft <= 4;
        if (next) next.disabled = rail.scrollLeft >= max;
      };
      prev && prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
      next && next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
      rail.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();

      // mouse drag
      let down = false, startX = 0, startLeft = 0, moved = false;
      rail.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse") return;
        down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft;
      });
      window.addEventListener("pointermove", (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) { moved = true; rail.classList.add("is-dragging"); }
        rail.scrollLeft = startLeft - dx;
      });
      window.addEventListener("pointerup", () => {
        if (!down) return;
        down = false;
        setTimeout(() => rail.classList.remove("is-dragging"), 0);
      });
      rail.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
      rail.addEventListener("dragstart", (e) => e.preventDefault());

      // let vertical wheel pass through to the page
      rail.addEventListener("wheel", (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation();
      }, { passive: true });
    });
  }

  /* ---------------------------------------------------------
     Accordions with smooth height
  --------------------------------------------------------- */
  function initAccordions(animate) {
    $$(".accordion details").forEach((d) => {
      const summary = $("summary", d);
      const body = $(".acc-body", d);
      if (!summary || !body || !animate || reduced) return;
      summary.addEventListener("click", (e) => {
        e.preventDefault();
        if (d.open) {
          gsap.to(body, { height: 0, duration: 0.55, ease: "power3.inOut", onComplete: () => { d.open = false; gsap.set(body, { clearProps: "height" }); ScrollTrigger.refresh(); } });
        } else {
          d.open = true;
          gsap.fromTo(body, { height: 0 }, { height: "auto", duration: 0.65, ease: "power3.out", onComplete: () => ScrollTrigger.refresh() });
        }
      });
    });
  }

  /* ---------------------------------------------------------
     Gallery lightbox
  --------------------------------------------------------- */
  function initLightbox() {
    const items = $$("[data-lightbox]");
    const box = $(".lightbox");
    if (!items.length || !box) return;
    const stage = $(".lightbox__stage", box);
    const count = $(".lightbox__count", box);
    let index = 0;
    let lastFocus = null;
    const show = (i) => {
      index = (i + items.length) % items.length;
      const src = $(".media", items[index]);
      stage.innerHTML = "";
      const clone = src.cloneNode(true);
      clone.removeAttribute("style");
      $$(".media__parallax", clone).forEach((p) => p.removeAttribute("style"));
      $$(".art, img", clone).forEach((p) => p.removeAttribute("style"));
      stage.appendChild(clone);
      count.textContent = String(index + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
      if (hasGSAP && !reduced) gsap.fromTo(clone, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6 });
    };
    const open = (i) => {
      lastFocus = document.activeElement;
      show(i);
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      lenis && lenis.stop();
      $(".lightbox__close", box).focus();
    };
    const close = () => {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      lenis && lenis.start();
      lastFocus && lastFocus.focus();
    };
    items.forEach((it, i) => it.addEventListener("click", (e) => { e.preventDefault(); open(i); }));
    $(".lightbox__close", box).addEventListener("click", close);
    $("[data-lb-prev]", box).addEventListener("click", () => show(index - 1));
    $("[data-lb-next]", box).addEventListener("click", () => show(index + 1));
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  /* ---------------------------------------------------------
     Magnetic buttons (fine pointers only)
  --------------------------------------------------------- */
  function initMagnetic() {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    $$(".btn, .round-btn, [data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
      });
      el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  /* ---------------------------------------------------------
     Preloader (first visit) + page transitions
  --------------------------------------------------------- */
  function runIntro() {
    const curtain = $(".curtain");
    const firstVisit = !sessionStorage.getItem("nz-visited");
    try { sessionStorage.setItem("nz-visited", "1"); } catch (e) { /* storage blocked */ }

    const playPage = () => {
      introPlayed = true;
      lenis && lenis.start();
      const introLines = $$("[data-intro] [data-split]").flatMap((el) => el._introLines || []);
      const introBits = $$("[data-intro] [data-reveal]");
      const heroMedia = $(".hero__media");
      const tl = gsap.timeline();
      if (heroMedia && !reduced) tl.from(heroMedia, { scale: 1.12, duration: 2, ease: "expo.out" }, 0);
      if (introLines.length) tl.to(introLines, { yPercent: 0, duration: 1.3, stagger: 0.1, ease: "power4.out" }, 0.15);
      if (introBits.length) tl.fromTo(introBits, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.45);
    };

    if (!curtain || reduced) {
      finishLoading();
      curtain && curtain.classList.remove("is-active");
      gsap.set($$("[data-intro] [data-reveal]"), { opacity: 1 });
      playPage();
      bindTransitions(curtain);
      return;
    }

    curtain.classList.add("is-active");
    finishLoading();
    const mark = $(".curtain__mark", curtain);
    const parts = mark ? { bible: $(".mk-bible", mark), dove: $(".mk-dove", mark), cross: $(".mk-cross", mark) } : null;
    const counter = $(".curtain__count", curtain);
    const extras = $$(".curtain__word > *", curtain);
    const tl = gsap.timeline({
      onComplete: () => {
        curtain.classList.remove("is-active");
        gsap.set(curtain, { clearProps: "clipPath" });
      },
    });

    if (firstVisit && parts) {
      const o = { v: 0 };
      gsap.set(extras, { opacity: 0, y: 14 });
      tl.to(extras, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0)
        .from(parts.bible, { y: 26, opacity: 0, duration: 0.9, ease: "expo.out" }, 0.1)
        .from(parts.cross, { y: -40, rotation: -20, opacity: 0, duration: 0.9, ease: "back.out(2)", transformOrigin: "50% 0%" }, 0.45)
        .from(parts.dove, { y: 30, scale: 0.5, opacity: 0, duration: 1.1, ease: "expo.out", transformOrigin: "50% 100%" }, 0.7)
        .to(o, { v: 100, duration: 1.7, ease: "power2.inOut", onUpdate: () => counter && (counter.textContent = String(Math.round(o.v)).padStart(3, "0")) }, 0)
        .to(mark, { scale: 0.9, opacity: 0, duration: 0.5, ease: "power2.in" }, 1.9)
        .to(extras, { opacity: 0, duration: 0.4 }, 1.9)
        .to(curtain, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, 2.2)
        .add(playPage, 2.55);
    } else {
      gsap.set(extras, { opacity: 0 });
      gsap.set(mark, { opacity: 1, scale: 1 });
      tl.to(mark, { opacity: 0, y: -10, duration: 0.35, ease: "power2.in" }, 0.1)
        .to(curtain, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, 0.2)
        .add(playPage, 0.45);
    }
    bindTransitions(curtain);
  }

  function bindTransitions(curtain) {
    if (!curtain || reduced) return;
    const mark = $(".curtain__mark", curtain);
    $$("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html?$|\/$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return;
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        html.classList.remove("menu-open");
        curtain.classList.add("is-active");
        gsap.set($$(".curtain__word > *", curtain), { opacity: 0 });
        gsap.timeline({ onComplete: () => (location.href = a.href) })
          .fromTo(curtain, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "expo.inOut" })
          .fromTo(mark, { opacity: 0, y: 12, scale: 1 }, { opacity: 1, y: 0, duration: 0.4 }, 0.45);
      });
    });
    // returning via back/forward cache
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) {
        curtain.classList.remove("is-active");
        gsap.set(curtain, { clearProps: "clipPath" });
        lenis && lenis.start();
      }
    });
  }

  function setYear() {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }
})();
