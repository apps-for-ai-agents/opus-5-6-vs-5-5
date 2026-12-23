(() => {
  const qa = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = t => 1 - Math.pow(1 - t, 3);

  function tween(from, to, ms, step, done) {
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / ms);
      step(from + (to - from) * ease(k));
      if (k < 1) requestAnimationFrame(tick);
      else if (done) done();
    };
    requestAnimationFrame(tick);
  }

  function slider(el) {
    const knob = el.querySelector(".cmp-h");
    let v = 50, drag = false, touched = false;
    const set = x => {
      v = Math.max(0, Math.min(100, x));
      el.style.setProperty("--x", v + "%");
      knob.setAttribute("aria-valuenow", String(Math.round(v)));
    };
    const at = e => {
      const r = el.getBoundingClientRect();
      return ((e.clientX - r.left) / r.width) * 100;
    };
    el.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      drag = touched = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-drag");
      set(at(e));
    });
    el.addEventListener("pointermove", e => { if (drag) set(at(e)); });
    const up = () => { drag = false; el.classList.remove("is-drag"); };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    knob.addEventListener("keydown", e => {
      const k = { ArrowLeft: -4, ArrowRight: 4, PageDown: -20, PageUp: 20 }[e.key];
      if (k) { touched = true; set(v + k); e.preventDefault(); }
      if (e.key === "Home") { set(0); e.preventDefault(); }
      if (e.key === "End") { set(100); e.preventDefault(); }
    });
    el._hint = () => {
      if (still || touched) return;
      tween(50, 36, 700, set, () => !touched && tween(36, 64, 1100, set, () => !touched && tween(64, 50, 800, set)));
    };
  }

  function stage(el) {
    const tabs = qa(".tab", el);
    const panes = qa(".pane", el);
    tabs.forEach(t => t.addEventListener("click", () => {
      const id = t.dataset.view;
      tabs.forEach(x => x.setAttribute("aria-selected", String(x === t)));
      panes.forEach(p => {
        const on = p.dataset.view === id;
        if (on && p.dataset.src && !p.querySelector("iframe")) {
          const f = document.createElement("iframe");
          f.src = p.dataset.src;
          f.title = p.dataset.title || "";
          f.allow = "fullscreen; autoplay; gamepad";
          f.loading = "eager";
          f.addEventListener("load", () => p.classList.add("is-loaded"));
          p.appendChild(f);
        }
        p.classList.toggle("is-on", on);
        p.setAttribute("aria-hidden", String(!on));
        if (!on) {
          const f = p.querySelector("iframe");
          if (f && p.dataset.src) { f.remove(); p.classList.remove("is-loaded"); }
        }
      });
      const f = el.querySelector(".pane.is-on iframe");
      if (f) setTimeout(() => f.focus(), 60);
    }));
    qa(".full", el).forEach(b => b.addEventListener("click", () => {
      const p = el.querySelector(".pane.is-on");
      if (p && p.requestFullscreen) p.requestFullscreen();
    }));
  }

  const players = [];
  function player(el) {
    const btn = el.querySelector(".aud-b");
    const cv = el.querySelector("canvas");
    const time = el.querySelector(".aud-t");
    const peaks = JSON.parse(el.dataset.peaks);
    const dur = parseFloat(el.dataset.dur);
    let a = null, raf = 0;
    const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
    const draw = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w) return;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      const g = cv.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      const n = peaks.length, bw = w / n, p = a ? a.currentTime / (a.duration || dur) : 0;
      const css = getComputedStyle(el);
      for (let i = 0; i < n; i++) {
        const bh = Math.max(1.5, peaks[i] * (h - 2));
        g.fillStyle = i / n < p ? css.getPropertyValue("--on") : css.getPropertyValue("--off");
        g.fillRect(i * bw + bw * 0.18, (h - bh) / 2, Math.max(1, bw * 0.64), bh);
      }
      time.textContent = fmt(a ? a.currentTime : 0) + " / " + fmt(dur);
    };
    const loop = () => { draw(); if (a && !a.paused) raf = requestAnimationFrame(loop); };
    const ensure = () => {
      if (a) return a;
      a = new Audio(el.dataset.src);
      a.preload = "auto";
      a.addEventListener("ended", () => { el.classList.remove("is-playing"); draw(); });
      a.addEventListener("pause", () => el.classList.remove("is-playing"));
      a.addEventListener("play", () => { el.classList.add("is-playing"); cancelAnimationFrame(raf); loop(); });
      return a;
    };
    btn.addEventListener("click", () => {
      const au = ensure();
      if (au.paused) { players.forEach(o => o !== el && o._pause && o._pause()); au.play(); }
      else au.pause();
    });
    cv.addEventListener("pointerdown", e => {
      const au = ensure();
      const r = cv.getBoundingClientRect();
      const k = (e.clientX - r.left) / r.width;
      const go = () => { au.currentTime = k * (au.duration || dur); draw(); };
      if (au.readyState >= 1) go(); else au.addEventListener("loadedmetadata", go, { once: true });
      if (au.paused) { players.forEach(o => o !== el && o._pause && o._pause()); au.play(); }
    });
    el._pause = () => a && a.pause();
    players.push(el);
    draw();
    addEventListener("resize", draw);
  }

  function copy(el) {
    el.addEventListener("click", async () => {
      const code = el.closest(".cmd").querySelector("code").textContent;
      try { await navigator.clipboard.writeText(code); el.textContent = "Copied"; }
      catch (e) { el.textContent = "Select and copy"; }
      setTimeout(() => (el.textContent = "Copy"), 1600);
    });
  }

  qa(".cmp").forEach(slider);
  qa(".stage").forEach(stage);
  qa(".aud").forEach(player);
  qa(".copy").forEach(copy);

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    const c = e.target.querySelector(".cmp");
    if (c && c._hint) setTimeout(c._hint, 450);
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -12% 0px" });
  qa(".rv").forEach(x => io.observe(x));
})();
