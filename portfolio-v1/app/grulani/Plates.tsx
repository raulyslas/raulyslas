"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useRef, useEffect, type ReactNode, type CSSProperties } from "react";
import { GRANA, granaStyle } from "./Grana";
import s from "./case.module.css";

export const varieties = ["Espadín", "Coyote", "Jabalí", "Tepeztate", "Lumbre", "Tobalá", "Tobasiche"];

export function Picker({
  options,
  name,
  index,
  change,
}: {
  options: string[];
  name: string;
  index: number;
  change: (index: number) => void;
}) {
  return (
    <div className={s.picker}>
      <button
        aria-label={"Previous " + name}
        onClick={() => change((index + options.length - 1) % options.length)}
      >
        ←
      </button>
      <select value={index} aria-label={name} onChange={(e) => change(Number(e.target.value))}>
        {options.map((label, i) => (
          <option key={label} value={i}>
            {label}
          </option>
        ))}
      </select>
      <button aria-label={"Next " + name} onClick={() => change((index + 1) % options.length)}>
        →
      </button>
    </div>
  );
}

export function Labels() {
  const [index, setIndex] = useState(0);
  return (
    <div className={s.artwork}>
      <img
        style={granaStyle("label")}
        src={`/assets/grulani/label-${index + 1}.webp`}
        alt={varieties[index] + " — unfolded label with distillation notes"}
      />
      <div>
        <Picker name="label" options={varieties} index={index} change={setIndex} />
        <span aria-live="polite">
          {index + 1} / {varieties.length}
        </span>
      </div>
    </div>
  );
}

// Each plate writes a local scroll coordinate, with 0 at the centre of
// the visible area. A print, a pencil sheet and a photograph move separately.
export function Study({ name, children }: { name: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false;
    const draw = () => {
      frame = 0;
      const bounds = el.getBoundingClientRect();
      const position =
        (innerHeight * 0.55 - bounds.top - bounds.height / 2) / ((innerHeight + bounds.height) / 2);
      const progress = media.matches ? 0 : Math.max(-1, Math.min(1, position));
      el.style.setProperty("--progress", String(progress));
      el.style.setProperty("--distance", String(Math.abs(progress)));
    };
    const update = () => {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        el.dataset.entered = "true";
        update();
      }
    });
    const resize = new ResizeObserver(update);
    observer.observe(el);
    resize.observe(el);
    window.addEventListener("scroll", update, { passive: true });
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <div ref={ref} className={s.study} data-study={name}>
      {children}
    </div>
  );
}

export function Film({ file, label }: { file: "emblem" | "clay" | "alphabet"; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);
  const started = useRef(false);
  useEffect(() => {
    const video = ref.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let onscreen = false;
    function sync() {
      if (!onscreen || media.matches || stopped.current) video.pause();
      else {
        if (!started.current) video.currentTime = 0;
        void video.play().catch(() => {});
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        sync();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    media.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      video.pause();
    };
  }, []);
  return (
    <div className={s.film}>
      <video
        style={granaStyle(file)}
        ref={ref}
        src={"/assets/grulani/" + file + ".mp4#t=" + (file === "emblem" ? 3.6 : 0.05)}
        aria-label={label}
        playsInline
        muted
        preload="metadata"
        onPlaying={() => {
          started.current = true;
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          stopped.current = true;
          setPlaying(false);
        }}
      />
      <button
        type="button"
        aria-label={(playing ? "Pause " : "Play ") + label}
        onClick={() => {
          const video = ref.current!;
          if (video.paused) {
            stopped.current = false;
            if (video.ended || !started.current) video.currentTime = 0;
            void video.play().catch(() => {});
          } else {
            stopped.current = true;
            video.pause();
          }
        }}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M6 3l14 9L6 21z"} />
        </svg>
      </button>
    </div>
  );
}

const materials = [
  ["grana", "Fire red", GRANA, "Cochineal"],
  ["charcoal", "Carbon", "#282c2e", "Charcoal"],
  ["cotton", "Raw cotton", "#d4d6d5", "Cotton cloth"],
  ["jade", "Jade", "#52b5ba", "Jade"],
  ["indigo", "Indigo", "#2b5999", "Indigo dye"],
  ["gold", "Gold", "#cba841", "Gold ornament"],
];

export function Palette() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <Study name="pigments">
      <ul role="list" aria-label="Palette materials">
        {materials.map(([file, name, color, alt], i) => (
          <li key={file}>
            <button
              aria-pressed={i === active}
              onClick={() => setActive(i === active ? null : i)}
              style={{ "--pigment": color } as CSSProperties}
            >
              <span>
                <img style={granaStyle(file)} src={"/assets/grulani/" + file + ".webp"} alt={alt} />
              </span>
              <strong>{name}</strong>
              <small>{color.toUpperCase()}</small>
            </button>
          </li>
        ))}
      </ul>
    </Study>
  );
}

// Front motifs traced from the seven unfolded print sheets. The shared
// intersection stays in the same place as the two pieces separate.
export const motifs = [
  ["#2f5196", "M62 44H150V132H128V110H106V88H84V66H62Z", "M150 88H238A88 88 0 0 1 150 176Z"],
  [
    "#cba841",
    "M62 66Q106 22 150 66Q106 110 62 66ZM62 110Q106 66 150 110Q106 154 62 110Z",
    "M150 88H238L150 176Z",
  ],
  [GRANA, "M150 44V164L74 126L118 104L74 82Z", "M150 88L226 126L150 164Z"],
  ["#00a4bc", "M62 44H150V132H84V88H106V110H128V66H62Z", "M150 88H194V110H172V154H150Z"],
  [
    "#df1a70",
    "M150 44V176L137 143L103 158L119 124L84 111L119 99L103 64L137 79Z",
    "M150 88H238Q217 113 186 124Q175 153 150 176Z",
  ],
  [
    "#215f4a",
    "M106 88L119 75V57H137L150 44V88H194L181 101V119H163L150 132V88Z",
    "M62 88H150V176A88 88 0 0 1 62 88Z",
  ],
  [
    "#a0d8e6",
    "M91 44L120 103L91 162L62 103Z",
    "M120 103L150 44V88H172L150 162ZM180 88H230L238 103L209 162L180 103L172 88Z",
  ],
];

export function Composition() {
  const [index, setIndex] = useState(0);
  const [ink, first, second] = motifs[index];
  const light = index === 1 ? "#fff" : "#cba841";
  return (
    <div className={s.formula}>
      <svg key={index} viewBox="0 0 300 210" role="img" aria-label={varieties[index] + " motif"}>
        <path d="M150 18V192M51 88H249" stroke="#bab1a3" strokeDasharray="3 4" strokeWidth=".65" />
        <path className={s.steps} fill={ink} d={first} />
        <path className={s.quarter} fill={light} d={second} />
      </svg>
      <Picker options={varieties} name="motif" index={index} change={setIndex} />
    </div>
  );
}
