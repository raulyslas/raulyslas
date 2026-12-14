"use client";
import { useEffect, useRef } from "react";
import s from "./case.module.css";

// Print the original engraving on a grid, continuing the same field behind
// the moving tabs. Sample only on resize. The wave moves the ink, not the grid.
export default function AgaveField() {
  const field = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = field.current!;
    const main = canvas.closest("main")!;
    const bar = main.querySelector<HTMLElement>("#case-tabs")!;
    const strip = bar.querySelector<HTMLCanvasElement>("[data-agave-strip]")!;
    const paper = canvas.getContext("2d"),
      edge = strip.getContext("2d");
    const sample = document.createElement("canvas").getContext("2d");
    if (!paper || !edge || !sample) return;
    const source = new Image();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = -1000,
      height = 0,
      spacing = 0,
      offset = 0;
    let points: { x: number; y: number; ink: number; angle: number }[] = [];
    const pinned = () => {
      main.toggleAttribute("data-cell-tabs-pinned", scrollY >= height - offset - 1);
    };
    const paint = (time: number) => {
      frame = 0;
      if (document.hidden) return;
      const show = scrollY < height + 10;
      if (!motion.matches && show) frame = requestAnimationFrame(paint);
      if (time - last < 55) return;
      last = time;
      const phase = motion.matches ? 0 : time / 2050;
      const drift = motion.matches ? 0 : Math.min(height, scrollY) * 0.18;
      const start = height - offset;
      if (show) paper.clearRect(0, 0, canvas.clientWidth, height);
      edge.clearRect(0, 0, strip.clientWidth, strip.clientHeight);
      for (const { x, y, angle, ink } of points) {
        const row = y + drift;
        if ((!show && row < start - spacing) || row < 0) continue;
        const wave = Math.sin(angle - phase) + 0.35 * Math.cos(phase * 1.6 + y * 0.022);
        const a = ink * (0.72 + 0.21 * wave);
        const size = spacing * (0.34 + 0.42 * a);
        if (row < height + spacing && show) {
          paper.globalAlpha = a * 0.37;
          paper.fillRect(x - size / 2, row - size / 2, size, size);
        }
        if (row >= start - spacing) {
          edge.globalAlpha = a * 0.37;
          edge.fillRect(x - size / 2, row - start - size / 2, size, size);
        }
      }
    };
    const update = () => {
      pinned();
      if (!frame && points.length) frame = requestAnimationFrame(paint);
    };
    const resize = () => {
      if (!source.naturalWidth) return;
      height = canvas.clientHeight;
      offset = parseFloat(getComputedStyle(bar).top);
      const width = canvas.clientWidth,
        dpr = Math.min(devicePixelRatio, 2);
      for (const c of [canvas, strip]) {
        c.width = Math.round(c.clientWidth * dpr);
        c.height = Math.round(c.clientHeight * dpr);
        const g = c.getContext("2d")!;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.fillStyle = "#ffab61";
      }
      spacing = width < 760 ? 4 : 6;
      const cols = (sample.canvas.width = Math.ceil(width / spacing));
      const rows = (sample.canvas.height = Math.ceil((height * 1.2 + bar.offsetHeight) / spacing));
      const w = Math.max(cols * 1.13, rows * 1.65);
      sample.drawImage(
        source,
        cols * 0.77 - w * 0.5,
        rows - w * 0.5,
        w,
        (w * source.naturalHeight) / source.naturalWidth,
      );
      const pixels = sample.getImageData(0, 0, cols, rows).data;
      points = [];
      for (let i = 0; i < cols * rows; i++) {
        const x = i % cols,
          y = Math.floor(i / cols);
        const alpha = pixels[4 * i + 3] / 255;
        if (alpha < 0.08) continue;
        const contrast = Math.abs(alpha - (pixels[4 * (i - 1) + 3] || 0) / 255);
        const ink = Math.min(1, alpha * alpha * 0.77 + contrast * 0.75) * (0.44 + (0.56 * x) / cols);
        points.push({
          x: x * spacing,
          y: y * spacing - height * 0.2,
          ink,
          angle: x * 0.054 + y * 0.057 + Math.cos(x * 0.033 - y * 0.067),
        });
      }
      last = -1000;
      update();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    observer.observe(strip);
    source.onload = resize;
    source.src = "/assets/grulani/agave.webp";
    addEventListener("scroll", update, { passive: true });
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", resize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      source.onload = null;
      removeEventListener("scroll", update);
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", resize);
    };
  }, []);
  return <canvas aria-hidden="true" ref={field} className={s.agaveField} />;
}
