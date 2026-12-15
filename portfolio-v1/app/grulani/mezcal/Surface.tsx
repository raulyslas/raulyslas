"use client";
import { useEffect, useRef } from "react";
import { observeLiquid } from "../scrollLiquid";
import s from "./patio.module.css";

// Right and left columns contain the same 17 refracted surfaces under
// the cover's two lights. Each row moves the rim mode by 0.48 mm.
export default function Surface({ plate }: { plate: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const layer = canvas.parentElement!;
    const light = layer.previousElementSibling!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const atlas = new Image();
    atlas.src = `/assets/grulani/patio/surface-${plate}.webp`;
    const { width, height } = canvas;
    context.globalCompositeOperation = "lighter";
    return observeLiquid(layer, 0.608, (mm) => {
      context.clearRect(0, 0, width, height);
      if (!mm || !atlas.complete || !atlas.naturalWidth) return;
      const exposure = Number(getComputedStyle(light).opacity);
      const frame = 8 + mm / 0.48;
      const low = Math.floor(frame);
      const mix = frame - low;
      // Fade to the original photograph at rest. Only the moving shoulder
      // is redrawn, regardless of viewport size and device pixel ratio.
      const strength = Math.min(1, Math.abs(mm) / 0.32);
      function sample(col: number, row: number, weight: number) {
        if (!weight) return;
        context!.globalAlpha = strength * weight;
        context!.drawImage(atlas, col * width, row * height, width, height, 0, 0, width, height);
      }
      sample(0, low, (1 - exposure) * (1 - mix));
      sample(0, low + 1, (1 - exposure) * mix);
      sample(1, low, exposure * (1 - mix));
      sample(1, low + 1, exposure * mix);
    });
  }, [plate]);
  return (
    <div className={s.surface} aria-hidden="true">
      <canvas ref={ref} width={336} height={138} />
    </div>
  );
}
