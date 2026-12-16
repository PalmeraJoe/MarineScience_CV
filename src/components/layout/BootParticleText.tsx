"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
  tone: number;
  free: boolean;
  freedAt: number;
  dir: number;
};

/**
 * Phrase-only particles. Hold formation while loading; spray out on burst.
 */
export default function BootParticleText({
  text,
  className,
  burst = false,
}: {
  text: string;
  className?: string;
  burst?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef(burst);
  burstRef.current = burst;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let disposed = false;
    let raf = 0;
    let particles: Particle[] = [];
    let w = 0;
    let h = 0;
    let coreR = 0;
    let dpr = 1;
    let burstT = 0;
    let lettersFreed = false;

    const displayFont = () => {
      const probe = document.createElement("span");
      probe.className = "font-display";
      probe.style.cssText =
        "position:absolute;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const family = getComputedStyle(probe).fontFamily || "Georgia, serif";
      probe.remove();
      return family;
    };

    const sample = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(320, Math.floor(rect.width));
      h = Math.max(320, Math.floor(rect.height));
      const core = Math.min(22 * 16, Math.min(w, h) * 0.72);
      coreR = core / 2;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.style.left = "0";
      canvas.style.top = "0";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      const fontSize = Math.min(48, Math.max(30, core * 0.095));
      const tracking = fontSize * 0.22;
      octx.clearRect(0, 0, w, h);
      octx.font = `600 ${fontSize}px ${displayFont()}`;
      octx.textAlign = "left";
      octx.textBaseline = "middle";
      octx.lineJoin = "round";
      octx.fillStyle = "#fff";
      octx.strokeStyle = "#fff";
      octx.lineWidth = Math.max(2, fontSize * 0.05);

      const chars = [...text];
      const widths = chars.map((ch) => octx.measureText(ch).width);
      const total =
        widths.reduce((s, n) => s + n, 0) + tracking * Math.max(0, chars.length - 1);
      let x = (w - total) / 2;
      const y = h / 2;
      for (let i = 0; i < chars.length; i++) {
        octx.strokeText(chars[i], x, y);
        octx.fillText(chars[i], x, y);
        x += widths[i] + tracking;
      }

      const { data } = octx.getImageData(0, 0, w, h);
      const next: Particle[] = [];
      for (let py = 0; py < h; py += 1) {
        for (let px = 0; px < w; px += 1) {
          const a = data[(py * w + px) * 4 + 3];
          if (a < 80) continue;
          if (((px + py) & 1) === 1) continue;
          next.push({
            x: px,
            y: py,
            homeX: px,
            homeY: py,
            vx: 0,
            vy: 0,
            r: 0.75 + Math.random() * 0.55,
            phase: Math.random() * Math.PI * 2,
            speed: 0.5 + Math.random() * 0.45,
            tone: Math.random(),
            free: false,
            freedAt: 0,
            dir: Math.random() * Math.PI * 2,
          });
        }
      }

      particles = next;
      lettersFreed = false;
      burstT = 0;
    };

    void document.fonts.ready.then(() => {
      if (!disposed) sample();
    });
    sample();

    const fisheye = (x: number, y: number, strength = 0.78) => {
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.max(1, coreR) * 0.98;
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.hypot(dx, dy);
      if (r < 0.0001) return { x, y, scale: 1.2, rn: 0 };
      const rn = Math.min(1.15, r / maxR);
      const k = strength;
      const warped = Math.tan(Math.min(1.05, rn) * k) / Math.tan(k);
      const s = (warped * maxR) / r;
      const scale = 1.25 - rn * 0.55;
      return { x: cx + dx * s, y: cy + dy * s, scale, rn };
    };

    const tick = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(tick);
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      if (burstRef.current) burstT += 0.022;
      const bursting = burstT > 0;
      const cx = w / 2;
      const cy = h / 2;
      const exitDist = Math.hypot(cx, cy);

      if (bursting && !lettersFreed) {
        lettersFreed = true;
        for (const p of particles) {
          p.free = true;
          p.freedAt = 0;
          p.dir = Math.random() * Math.PI * 2;
          const kick = 6 + Math.random() * 5;
          p.vx += Math.cos(p.dir) * kick;
          p.vy += Math.sin(p.dir) * kick;
        }
      }

      for (const p of particles) {
        if (bursting && p.free) {
          const age = burstT - p.freedAt;
          p.vx += Math.cos(p.dir) * (0.4 + age * 0.3);
          p.vy += Math.sin(p.dir) * (0.4 + age * 0.3);
          p.vx *= 0.997;
          p.vy *= 0.997;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          const driftX = Math.sin(t * p.speed + p.phase) * 0.32;
          const driftY = Math.cos(t * p.speed * 0.9 + p.phase) * 0.26;
          const tx = p.homeX + driftX;
          const ty = p.homeY + driftY;
          p.vx += (tx - p.x) * 0.24;
          p.vy += (ty - p.y) * 0.24;
          p.vx *= 0.68;
          p.vy *= 0.68;
          p.x += p.vx;
          p.y += p.vy;
        }

        if (p.x < -12 || p.y < -12 || p.x > w + 12 || p.y > h + 12) {
          continue;
        }

        let fade = 1;
        if (bursting && p.free) {
          const dist = Math.hypot(p.x - cx, p.y - cy);
          const edgeProx = Math.min(p.x, p.y, w - p.x, h - p.y);
          const ageFade = Math.max(0, 1 - (burstT - p.freedAt) * 0.35);
          const rimFade = edgeProx < 48 ? edgeProx / 48 : 1;
          fade = Math.min(ageFade, rimFade);
          if (dist < exitDist * 0.72) fade = Math.max(fade, 0.85 * ageFade);
        }
        if (fade <= 0.02) continue;

        const lens = bursting
          ? { x: p.x, y: p.y, scale: 1, rn: 0 }
          : fisheye(p.x, p.y);
        const glow = 0.82 + 0.18 * Math.sin(t * 2.2 + p.phase);
        const t0 = p.tone;
        const r = Math.round(255 + (4 - 255) * t0);
        const g = Math.round(200 + (16 - 200) * t0);
        const b = Math.round(137 + (40 - 137) * t0);
        const rim = Math.min(1, lens.rn);
        const a = (0.88 - t0 * 0.35 + glow * 0.1) * fade * (1 - rim * 0.12);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(0.1, a).toFixed(3)})`;
        ctx.shadowColor =
          t0 < 0.45
            ? `rgba(255, 176, 96, ${(0.5 * (1 - t0)).toFixed(3)})`
            : `rgba(20, 50, 90, 0.25)`;
        ctx.shadowBlur = t0 < 0.45 ? 2 + glow * 1.5 : 1;
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, p.r * lens.scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    raf = requestAnimationFrame(tick);

    const onResize = () => sample();
    window.addEventListener("resize", onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [text]);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
