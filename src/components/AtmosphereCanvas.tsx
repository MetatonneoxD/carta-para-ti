import { useEffect, useRef } from "react";

type AtmosphereCanvasProps = {
  className?: string;
  intensity?: "low" | "medium";
  seed?: number;
};
type Particle = { x:number; y:number; radius:number; speed:number; drift:number; phase:number; alpha:number; warm:boolean };

export function AtmosphereCanvas({ className = "", intensity = "low", seed = 1 }: AtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const count = intensity === "medium" ? (coarse ? 18 : 34) : (coarse ? 10 : 18);
    const particles: Particle[] = [];
    let width = 0, height = 0, frame = 0, active = false, lastTime = 0;
    let intersection: IntersectionObserver | null = null;

    let randomState = seed * 9973 + 11;
    const random = () => {
      randomState = (randomState * 16807) % 2147483647;
      return (randomState - 1) / 2147483646;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) {
        for (let index = 0; index < count; index += 1) {
          particles.push({
            x: random() * width, y: random() * height,
            radius: .55 + random() * (intensity === "medium" ? 1.7 : 1.2),
            speed: 3 + random() * 10, drift: 5 + random() * 18,
            phase: random() * Math.PI * 2, alpha: .12 + random() * .32,
            warm: random() > .34
          });
        }
      } else {
        particles.forEach((particle) => {
          particle.x = Math.min(particle.x, width);
          particle.y = Math.min(particle.y, height);
        });
      }
      draw(0);
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        const phase = particle.phase + time * .00035;
        const x = particle.x + Math.sin(phase) * particle.drift;
        const alpha = particle.alpha * (.72 + Math.sin(phase * 1.7) * .28);
        context.globalAlpha = Math.max(.035, alpha);
        context.fillStyle = particle.warm ? "#d89a68" : "#e6dcc9";
        context.beginPath();
        context.arc(x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
        if (particle.radius > 1.3) {
          context.globalAlpha = Math.max(.02, alpha * .34);
          context.fillRect(x - 4, particle.y - .35, 8, .7);
          context.fillRect(x - .35, particle.y - 4, .7, 8);
        }
      });
      context.globalAlpha = 1;
    };

    const tick = (time: number) => {
      if (!active || document.hidden) return;
      const delta = lastTime ? Math.min(40, time - lastTime) : 16;
      lastTime = time;
      particles.forEach((particle) => {
        particle.y -= particle.speed * delta / 1000;
        if (particle.y < -8) particle.y = height + 8;
      });
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (active || reduceMotion || document.hidden) return;
      active = true;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      active = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      draw(0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    if ("IntersectionObserver" in window) {
      intersection = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      }, { threshold: .01 });
      intersection.observe(canvas);
    } else start();

    const handleVisibility = () => { if (document.hidden) stop(); else start(); };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      stop(); resizeObserver.disconnect(); intersection?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [intensity, seed]);
  return <canvas ref={canvasRef} className={`atmosphere-canvas ${className}`} aria-hidden="true" />;
}
