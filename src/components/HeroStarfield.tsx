"use client";

import { useEffect, useRef } from "react";

export function HeroStarfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;

    interface Star {
      x: number;
      y: number;
      r: number;
      base: number;
      speed: number;
      tw: number;
      depth: number;
    }
    let stars: Star[] = [];

    const mouse = { x: 0, y: 0 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(170, Math.max(40, Math.floor((w * h) / 11000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.25 + 0.35,
        base: Math.random() * 0.5 + 0.18,
        speed: Math.random() * 0.12 + 0.02,
        tw: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.7 + 0.3,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduce) {
          s.y += s.speed;
          s.x += s.speed * 0.22;
          if (s.y > h + 4) s.y = -4;
          if (s.x > w + 4) s.x = -4;
        }
        const twinkle = reduce ? 0.45 : s.base + Math.sin(t + s.tw) * 0.22;
        const alpha = Math.max(0.05, Math.min(0.9, twinkle));
        const px = s.x + mouse.x * 18 * s.depth;
        const py = s.y + mouse.y * 12 * s.depth;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 218, 176, ${alpha})`;
        ctx.fill();
      }
      if (!reduce) t += 0.02;
    };

    const loop = () => {
      draw();
      raf = window.requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      draw();
    };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left - w / 2) / Math.max(1, w);
      mouse.y = (e.clientY - rect.top - h / 2) / Math.max(1, h);
    };

    resize();
    if (reduce) {
      draw();
    } else {
      loop();
    }
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
