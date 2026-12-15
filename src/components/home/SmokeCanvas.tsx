"use client";

import { useEffect, useRef } from "react";

interface Puff {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  life: number;
  max: number;
}

/** Slow, warm volumetric smoke drawn with additive radial gradients. */
export function SmokeCanvas({ color = "#f08a3c", className }: { color?: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef(color);

  useEffect(() => {
    colorRef.current = color;
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawn = (initial = false): Puff => ({
      x: w * (0.3 + Math.random() * 0.4),
      y: initial ? h * Math.random() : h + 100,
      r: 90 + Math.random() * 220,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.15 + Math.random() * 0.35),
      a: 0,
      life: initial ? Math.random() * 600 : 0,
      max: 700 + Math.random() * 600,
    });
    const count = w < 768 ? 16 : 28;
    const puffs: Puff[] = Array.from({ length: count }, () => spawn(true));

    const hexToRgb = (hex: string) => {
      const n = parseInt(hex.slice(1), 16);
      return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
    };

    let raf = 0;
    let visible = true;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const rgb = hexToRgb(colorRef.current);
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.life++;
        p.x += p.vx + Math.sin((p.life + i * 40) / 140) * 0.2;
        p.y += p.vy;
        p.r += 0.12;
        const t = p.life / p.max;
        p.a = Math.sin(Math.min(1, t) * Math.PI) * 0.07;
        if (t >= 1 || p.y < -p.r) puffs[i] = spawn();
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(${rgb},${p.a})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    draw();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
