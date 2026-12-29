"use client";

import { useEffect, useRef, useState } from "react";

type Dot = { x: number; y: number; tx: number; ty: number; vx: number; vy: number };

const FINE = 4;
const REACH = 46; // how close the pointer has to be to push dots away

/**
 * Loose dots that settle into a word. They start the first time they are
 * seen, and scatter a little under the pointer. With reduced motion they are simply in place. Purely decorative:
 * the canvas is hidden from screen readers, and `fallback` shows until it is ready.
 */
export default function Particles({
  text,
  step,
  size,
  className = "",
  fallback,
}: {
  text: string;
  step: number; // distance between dots, in CSS pixels
  size: number; // dot radius, in CSS pixels
  className?: string;
  fallback?: React.ReactNode;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let seen = false;
    let gone = false;
    let ink = "#fff";
    const mouse = { x: -1e4, y: -1e4 };

    const paint = () => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = ink;
      g.beginPath();
      for (const d of dots) {
        g.moveTo(d.x + size, d.y);
        g.arc(d.x, d.y, size, 0, Math.PI * 2);
      }
      g.fill();
    };

    const tick = () => {
      let moving = false;
      for (const d of dots) {
        let ax = (d.tx - d.x) * 0.009;
        let ay = (d.ty - d.y) * 0.009;
        const mx = d.x - mouse.x;
        const my = d.y - mouse.y;
        const far = Math.hypot(mx, my);
        if (far < REACH) {
          const push = ((REACH - far) / REACH) * 1.5;
          ax += (mx / (far || 1)) * push;
          ay += (my / (far || 1)) * push;
        }
        d.vx = (d.vx + ax) * 0.86;
        d.vy = (d.vy + ay) * 0.86;
        d.x += d.vx;
        d.y += d.vy;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(d.tx - d.x) > 0.3) moving = true;
      }
      paint();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (seen && !frame && !still) frame = requestAnimationFrame(tick);
    };

    const build = () => {
      const style = getComputedStyle(canvas);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h || gone) return;
      ink = style.getPropertyValue("--cover-ink").trim() || ink;
      const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Write the word off screen, enlarged so thin strokes are not missed, then put a dot wherever there is ink.
      const off = document.createElement("canvas");
      off.width = w * FINE;
      off.height = h * FINE;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.scale(FINE, FINE);
      o.fillStyle = o.strokeStyle = "#fff";
      o.font = `${style.fontSize} ${style.fontFamily}`;
      o.lineWidth = step * 0.75;
      o.lineJoin = "round";
      o.fillText(text, step, h * 0.68);
      o.strokeText(text, step, h * 0.68);
      const px = o.getImageData(0, 0, off.width, off.height).data;
      const old = dots;
      dots = [];
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const i = (Math.floor(y * FINE) * off.width + Math.floor(x * FINE)) * 4;
          if (px[i + 3] < 120) continue;
          const was = old[dots.length];
          const near = still || (seen && !was);
          dots.push({
            tx: x,
            ty: y,
            x: near ? x : (was?.x ?? Math.random() * w),
            y: near ? y : (was?.y ?? Math.random() * h),
            vx: 0,
            vy: 0,
          });
        }
      }
      paint();
      run();
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * w;
      mouse.y = ((e.clientY - r.top) / r.height) * h;
      if (mouse.x > -REACH && mouse.y > -REACH && mouse.x < w + REACH && mouse.y < h + REACH) run();
    };
    const leave = () => {
      mouse.x = mouse.y = -1e4;
      run();
    };

    const sizes = new ResizeObserver(build);
    const sight = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen = true;
        run();
        sight.disconnect();
      },
      { threshold: 0.35 },
    );
    // Colours change with the page colour.
    const theme = new MutationObserver(build);
    document.fonts.ready.then(() => {
      if (gone) return;
      setOn(true);
      sizes.observe(canvas);
      sight.observe(canvas);
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    });
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    }
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      theme.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [text, step, size]);

  return (
    <span className={`relative block ${className}`}>
      {fallback && <span className={on ? "opacity-0" : ""}>{fallback}</span>}
      <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />
    </span>
  );
}
