"use client";
import { useEffect, useRef } from "react";
import { observeLiquid } from "../scrollLiquid";
import s from "./patio.module.css";

export function courtyard(name: string) {
  return "/assets/grulani/patio/" + name + ".webp?v=tinte-1";
}

// Each atlas is rendered through the same lens as the poster. Crossfade in
// premultiplied alpha so the silhouette stays still between reflection angles.
function sequence(canvas: HTMLCanvasElement, name: string, columns: number, last: number) {
  const ctx = canvas.getContext("2d");
  const image = new Image();
  image.decoding = "async";
  const { width, height } = canvas;
  let frame = 0,
    strength = 0;
  function paint() {
    if (!ctx || !image.naturalWidth) return;
    ctx.clearRect(0, 0, width, height);
    if (!strength) return;
    const low = Math.floor(frame);
    const mix = frame - low;
    ctx.globalCompositeOperation = "lighter";
    for (const i of [low, low + 1]) {
      const weight = i === low ? 1 - mix : mix;
      if (!weight) continue;
      ctx.globalAlpha = strength * weight;
      ctx.drawImage(
        image,
        (i % columns) * width,
        Math.floor(i / columns) * height,
        width,
        height,
        0,
        0,
        width,
        height,
      );
    }
  }
  image.onload = paint;
  image.src = courtyard(name);
  return {
    show(index: number, opacity: number) {
      frame = Math.min(last, Math.max(0, index));
      strength = opacity;
      if (image.complete) paint();
    },
    release() {
      image.onload = null;
    },
  };
}

export default function Surface() {
  const water = useRef<HTMLCanvasElement>(null);
  const gold = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const layer = water.current!.parentElement!;
    const hero = layer.closest("section")!;
    const liquid = sequence(water.current!, "surface-2", 1, 16);
    const foil = sequence(gold.current!, "hoja", 3, 8);
    // Each row is 0.48 mm of oscillation. At rest the original poster is sharper.
    const stop = observeLiquid(layer, 0.608, (mm) =>
      liquid.show(8 + mm / 0.48, Math.min(1, Math.abs(mm) / 0.32)),
    );
    let raf = 0,
      previous = -1;
    function reflect() {
      raf = 0;
      const { top, height } = hero.getBoundingClientRect();
      // On phones the photograph begins below the text.
      const distance = height - layer.clientHeight * 0.55;
      const progress = Math.min(1, Math.max(0, -top / distance));
      if (progress === previous) return;
      previous = progress;
      foil.show(progress * 8, Math.min(1, progress * 16));
      hero.style.setProperty("--glint", String(Math.sin(Math.PI * progress) ** 2));
    }
    function wake() {
      if (!raf) raf = requestAnimationFrame(reflect);
    }
    reflect();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      stop();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      hero.style.removeProperty("--glint");
      liquid.release();
      foil.release();
    };
  }, []);
  return (
    <div className={s.surface} aria-hidden="true">
      <canvas ref={water} width={384} height={164} />
      <canvas ref={gold} className={s.foil} width={688} height={688} />
    </div>
  );
}
