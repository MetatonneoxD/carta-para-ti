(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.querySelector(".progress-fill");
  document.documentElement.classList.add("motion-ready");

  // The complete story already exists in HTML. This only enhances it.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
  }

  let frame = 0;
  const updateProgress = () => {
    if (!progress) return;
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const amount = max > 0 ? window.scrollY / max : 0;
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
    });
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  // Few, low-cost warm particles. Disabled on touch devices and for reduced motion.
  if (!reduceMotion && !window.matchMedia("(pointer: coarse)").matches) {
    document.querySelectorAll("canvas.particles").forEach((canvas, canvasIndex) => {
      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;
      let width = 0, height = 0, raf = 0, visible = false, last = 0;
      const particles = Array.from({ length: 20 }, (_, i) => ({
        x: (i * 47 + canvasIndex * 31) % 1000,
        y: (i * 83 + 23) % 800,
        r: .5 + (i % 4) * .3,
        speed: 3 + (i % 5),
        drift: 5 + (i % 7) * 1.5,
        phase: i * 1.7
      }));
      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        width = rect.width; height = rect.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paint(0);
      };
      const paint = (time) => {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((p) => {
          const x = (p.x / 1000) * width + Math.sin(p.phase + time * .00025) * p.drift;
          const y = (p.y / 800) * height;
          ctx.globalAlpha = .12 + ((p.r * 10) % 5) * .035;
          ctx.fillStyle = "#d7a075";
          ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
      };
      const tick = (time) => {
        if (!visible || document.hidden) return;
        const delta = last ? Math.min(40, time - last) : 16;
        last = time;
        particles.forEach((p) => {
          p.y -= p.speed * delta / 1000;
          if (p.y < -10) p.y = 810;
        });
        paint(time);
        raf = requestAnimationFrame(tick);
      };
      const start = () => { if (visible || document.hidden) return; visible = true; last = 0; raf = requestAnimationFrame(tick); };
      const stop = () => { visible = false; cancelAnimationFrame(raf); paint(0); };
      resize();
      const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop(), { threshold: .01 });
      observer.observe(canvas);
      const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas);
      document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    });
  }
})();