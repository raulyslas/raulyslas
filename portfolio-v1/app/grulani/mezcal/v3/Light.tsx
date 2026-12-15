"use client";
import { useEffect, useRef } from "react";
import s from "./solar.module.css";

const files = "/assets/grulani/solar/";
const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Every plate covers the entire courtyard. Keep the shadow, glass transmission
// and reflection together when interpolating between the nine light positions.
// Change the key for the entire set together, including both poster sizes.
// The original green images shared the same filenames but used a different crop.
function exposure(n: number, compact: boolean) {
  const name = n === 1 ? "patio" : "luz-" + n;
  return files + (compact ? "small/" : "") + name + ".webp?v=cantera-1";
}
const smallScreen = "(max-width: 760px)";
export default function Light({ en }: { en: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      control = slider.current!,
      poster = image.current!;
    const compact = matchMedia(smallScreen).matches;
    if (compact) {
      canvas.width = 1656;
      canvas.height = 900;
    }
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const section = canvas.closest("section")!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const frames = new Map<number, HTMLImageElement>();
    const loading = new Set<number>();
    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    let raf = 0,
      previous = 0,
      shown = 1,
      goal = 1,
      base = 1,
      visible = true,
      dirty = false;
    function paint() {
      if (!ctx) return;
      const low = Math.floor(shown),
        high = Math.ceil(shown);
      const a = frames.get(low),
        b = frames.get(high);
      if (!a || !b) return;
      ctx.globalAlpha = 1;
      ctx.drawImage(a, 0, 0, canvas.width, canvas.height);
      if (low !== high) {
        ctx.globalAlpha = shown - low;
        ctx.drawImage(b, 0, 0, canvas.width, canvas.height);
      }
      canvas.style.visibility = "visible";
    }
    function wake() {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    }
    function obtain(n: number) {
      if (loading.has(n) || frames.has(n) || n < 0 || n > 8) return;
      loading.add(n);
      const plate = n === 1 ? poster : new Image();
      if (plate !== poster) {
        plate.decoding = "async";
        plate.src = exposure(n, compact);
      }
      plate
        .decode()
        .then(() => {
          if (events.signal.aborted) return;
          frames.set(n, plate);
          dirty = true;
          wake();
        })
        .catch(() => {
          loading.delete(n);
        });
    }
    // Load only the two neighboring positions at rest. Prioritize a requested
    // position before warming the rest of the sweep on the first interaction.
    let sweeping = false;
    function prepare() {
      obtain(Math.floor(goal));
      obtain(Math.ceil(goal));
      if (sweeping || media.matches || goal === 1) return;
      sweeping = true;
      for (let n = 0; n <= 8; n++) obtain(n);
    }
    function tick(time: number) {
      raf = 0;
      const dt = previous ? Math.min(time - previous, 60) : 16;
      previous = time;
      const next =
        media.matches || Math.abs(goal - shown) < 0.004
          ? goal
          : shown + (goal - shown) * (1 - Math.exp(-dt / 105));
      if (next !== shown || dirty) {
        shown = next;
        obtain(Math.floor(shown));
        obtain(Math.ceil(shown));
        paint();
        dirty = false;
      }
      if (shown !== goal) wake();
      else previous = 0;
    }
    function respond() {
      const box = section.getBoundingClientRect();
      visible = box.bottom > 0 && box.top < innerHeight;
      if (!visible) {
        previous = 0;
        return;
      }
      const progress = clamp(-box.top / box.height);
      const scroll = media.matches || document.activeElement === control ? 0 : progress * 8;
      // Bounce the source at the far edge so scrolling also works after a rightward sweep.
      goal = 8 - Math.abs(8 - base - scroll);
      canvas.parentElement!.style.setProperty("--drift", String(media.matches ? 0 : progress));
      if (document.activeElement !== control) control.value = String(goal);
      if (goal !== shown) prepare();
      wake();
    }
    function input() {
      goal = Number(control.value);
      base = goal;
      prepare();
      wake();
    }
    function pointer(e: PointerEvent) {
      if (
        media.matches ||
        e.pointerType !== "mouse" ||
        document.activeElement === control ||
        control.matches(":hover")
      )
        return;
      base = 8 * clamp((e.clientX / section.clientWidth - 0.12) / 0.76);
      respond();
    }
    function preference() {
      base = 1;
      shown = 1;
      goal = 1;
      control.value = "1";
      canvas.style.visibility = "hidden";
      if (!media.matches && poster.complete) warm();
      respond();
    }
    function warm() {
      if (media.matches || events.signal.aborted || !visible) return;
      for (const n of [1, 2, 0]) obtain(n);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        if (poster.complete) warm();
        respond();
      }
    });
    observer.observe(section);
    poster.addEventListener("load", warm, options);
    media.addEventListener("change", preference, options);
    window.addEventListener("scroll", respond, options);
    window.addEventListener("resize", respond, options);
    document.addEventListener("visibilitychange", respond, options);
    control.addEventListener("input", input, options);
    section.addEventListener("pointermove", pointer, options);
    respond();
    return () => {
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div className={s.camera}>
        <picture>
          <source media={smallScreen} srcSet={exposure(1, true)} />
          <img
            ref={image}
            alt={
              en
                ? "Espadín, Jabalí and Tobalá in front of a gold leaf sun on a stepped stone platform"
                : "Espadín, Jabalí y Tobalá ante un sol de pan de oro sobre un basamento de piedra tallada"
            }
            src={exposure(1, false)}
            width="2576"
            height="1400"
            fetchPriority="high"
          />
        </picture>
        <canvas ref={ref} width={2576} height={1400} aria-hidden="true" />
      </div>
      <label className={s.light}>
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          width="26"
          height="26"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.45"
          strokeLinecap="round"
        >
          <circle cx="14" cy="14" r="5" />
          <path d="M14 1v4m0 18v4M1 14h4m18 0h4M5 5l3 3m12 12 3 3M5 23l3-3M20 8l3-3" />
        </svg>
        <input
          ref={slider}
          type="range"
          min="0"
          max="8"
          step=".05"
          defaultValue="1"
          aria-label={en ? "Light on the gold leaf" : "Luz sobre el pan de oro"}
        />
      </label>
    </>
  );
}
