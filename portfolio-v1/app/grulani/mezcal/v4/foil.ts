import { useEffect, useRef } from "react";

// Derive a normal and a local roughness for each fleck in the original Oro.jpg.
// A small, shared sheet serves the die-cut shapes at their actual display sizes.
const size = 384;
function material(image: HTMLImageElement) {
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = size;
  const ctx = sheet.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(image, 0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size),
    data = pixels.data;
  const n = size * size,
    h = new Float32Array(n),
    slope = new Float32Array(n),
    grain = new Float32Array(n);
  for (let i = 0; i < n; i++) h[i] = data[i * 4 + 1] / 255;
  for (let i = 0; i < n; i++) {
    const dx = h[(i + 1) % n] - h[(i + n - 1) % n];
    const dy = h[(i + size) % n] - h[(i + n - size) % n];
    const fine = dx * 0.68 + dy * 0.32;
    const crease = h[(i + size * 4 + 6) % n] - h[(i + n - size * 4 - 6) % n];
    const bend = ((i % size) / size - 0.5) * 0.51 + (i / n - 0.5) * 0.19;
    slope[i] = bend + fine * 0.68 + crease * 0.25;
    grain[i] = 0.052 + 0.35 * Math.abs(fine) + 0.035 * (1 - h[i]);
  }
  return (angle: number) => {
    for (let i = 0; i < n; i++) {
      const d = (slope[i] - angle) / grain[i];
      const spec = 1 / (1 + d * d);
      const value = 0.55 + h[i] * 0.55 + 0.41 * spec;
      data[4 * i] = 248 * value;
      data[4 * i + 1] = (137 + 72 * h[i]) * value + spec * 22;
      data[4 * i + 2] = h[i] * 88 * value + spec * spec * 119;
    }
    ctx.putImageData(pixels, 0, 0);
    return sheet;
  };
}
export function usePrint() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!,
      media = matchMedia("(prefers-reduced-motion: reduce)");
    const groups = Array.from(root.querySelectorAll<HTMLElement>("[data-print]")).map((node) => ({
      node,
      foils: Array.from(node.querySelectorAll("canvas[data-oro]"))
        .map((canvas) => (canvas as HTMLCanvasElement).getContext("2d"))
        .filter((c) => c !== null),
    }));
    let raf = 0,
      light = 0,
      target = 0,
      render: ReturnType<typeof material>;
    const img = new Image();
    function draw() {
      raf = 0;
      light = media.matches ? 0 : light + (target - light) * 0.16;
      for (const { node, foils } of groups) {
        const rect = node.getBoundingClientRect();
        if (rect.top > innerHeight + 120 || rect.bottom < -120) continue;
        const cover = node.id === "grulani";
        const progress = media.matches
          ? 0
          : cover
            ? -rect.top / rect.height
            : (innerHeight - rect.top) / (innerHeight + rect.height) - 0.5;
        node.style.setProperty("--move", progress.toFixed(5));
        if (!render || !foils.length) continue;
        const sheet = render(0.3 * Math.sin(progress * 5 - 0.55 + light * 2));
        for (const ctx of foils) ctx.drawImage(sheet, 0, 0, ctx.canvas.width, ctx.canvas.height);
      }
      if (!media.matches && Math.abs(light - target) > 0.002) wake();
    }
    function wake() {
      if (!raf) raf = requestAnimationFrame(draw);
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "mouse" && !media.matches) {
        target = e.clientX / innerWidth - 0.5;
        wake();
      }
    }
    img.onload = () => {
      render = material(img);
      wake();
    };
    img.src = "/assets/grulani/imprenta/oro.webp";
    const ctl = new AbortController(),
      opts = { passive: true, signal: ctl.signal };
    root.addEventListener("pointermove", move, opts);
    window.addEventListener("scroll", wake, opts);
    window.addEventListener("resize", wake, opts);
    media.addEventListener("change", wake, opts);
    wake();
    return () => {
      ctl.abort();
      img.onload = null;
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}
