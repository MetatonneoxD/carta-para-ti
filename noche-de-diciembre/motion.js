(() => {
  "use strict";
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  // Set up observation before enabling the hidden/reveal state.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach((item) => observer.observe(item));
    root.classList.add("motion-ready");
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const bar = document.querySelector(".reading-line__fill");
  let scrollFrame = 0;
  const updateReadingLine = () => {
    if (!bar || scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, progress)) + ")";
      scrollFrame = 0;
    });
  };
  window.addEventListener("scroll", updateReadingLine, { passive: true });
  window.addEventListener("resize", updateReadingLine);
  updateReadingLine();

  // A quiet handful of ember-like lights; paused when out of view or on hidden tabs.
  if (!reduceMotion && !window.matchMedia("(pointer: coarse)").matches) {
    document.querySelectorAll("canvas.embers").forEach((canvas, canvasIndex) => {
      const context = canvas.getContext("2d", { alpha: true });
      if (!context) return;
      let width = 0;
      let height = 0;
      let raf = 0;
      let active = false;
      let lastTime = 0;
      const particles = Array.from({ length: 22 }, (_, index) => ({
        x: (index * 43 + canvasIndex * 29) % 1000,
        y: (index * 71 + 19) % 900,
        radius: 0.55 + (index % 4) * 0.28,
        speed: 3 + (index % 5) * 1.15,
        drift: 4 + (index % 7) * 1.7,
        phase: index * 1.31,
        opacity: 0.16 + (index % 5) * 0.035
      }));
      const resize = () => {
        const box = canvas.getBoundingClientRect();
        width = Math.max(1, box.width);
        height = Math.max(1, box.height);
        const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        draw(0);
      };
      const draw = (time) => {
        context.clearRect(0, 0, width, height);
        particles.forEach((particle) => {
          const x = (particle.x / 1000) * width + Math.sin(particle.phase + time * 0.00022) * particle.drift;
          const y = (particle.y / 900) * height;
          context.globalAlpha = particle.opacity;
          context.fillStyle = "#e0c797";
          context.beginPath();
          context.arc(x, y, particle.radius, 0, Math.PI * 2);
          context.fill();
        });
        context.globalAlpha = 1;
      };
      const tick = (time) => {
        if (!active || document.hidden) return;
        const elapsed = lastTime ? Math.min(40, time - lastTime) : 16;
        lastTime = time;
        particles.forEach((particle) => {
          particle.y -= particle.speed * elapsed / 1000;
          if (particle.y < -10) particle.y = 910;
        });
        draw(time);
        raf = requestAnimationFrame(tick);
      };
      const start = () => {
        if (active || document.hidden) return;
        active = true;
        lastTime = 0;
        raf = requestAnimationFrame(tick);
      };
      const stop = () => {
        active = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        draw(0);
      };
      resize();
      const visibilityObserver = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop(), { threshold: 0.01 });
      visibilityObserver.observe(canvas);
      const sizeObserver = new ResizeObserver(resize);
      sizeObserver.observe(canvas);
      document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    });
  }
})();