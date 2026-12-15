"use client";
import { useEffect, useRef, useState } from "react";
import { Study } from "./Plates";
import s from "./profiles.module.css";

// Traced proportions of the seven Keynote studies. Equivalent landmarks
// (heel, belly, shoulder, neck, lip, closure) share the same index.
// Radii are relative to the height of each drawing, not dimensions for production.
type Point = [number, number];
type Profile = { title: string; height: number; depth: number; body: Point[]; lid: Point[] };
const designs: Profile[] = [
  {
    title: "Tapered foot",
    height: 235,
    depth: 0.58,
    body: [
      [0, 13],
      [1, 15],
      [3, 16],
      [22, 23],
      [31, 25],
      [50, 25],
      [63, 25],
      [68, 24],
      [72, 22],
      [77, 17],
      [82, 12],
      [86, 9],
      [88, 9],
      [91, 9],
      [91.3, 10.6],
      [94, 10.6],
      [95, 10],
    ],
    lid: [
      [95, 8.7],
      [96, 8.7],
      [98, 8.7],
      [99, 8.5],
      [100, 0.1],
    ],
  },
  {
    title: "Low shoulder",
    height: 192,
    depth: 0.91,
    body: [
      [0, 15],
      [0.5, 16],
      [2, 17],
      [25, 26],
      [34, 28],
      [46, 28],
      [61, 28],
      [66, 27.6],
      [70, 26],
      [74, 21],
      [78, 15.2],
      [82, 10.2],
      [84, 9],
      [88, 9],
      [89, 10.4],
      [91, 10.4],
      [92, 10],
    ],
    lid: [
      [92, 11],
      [93, 11],
      [98, 11],
      [99, 10.8],
      [100, 0.1],
    ],
  },
  {
    title: "Rounded flask",
    height: 201,
    depth: 0.43,
    body: [
      [0, 19],
      [0.6, 22],
      [3, 26],
      [9, 30],
      [17, 32],
      [44, 32],
      [58, 32],
      [63, 31.8],
      [68, 30.5],
      [74, 27.5],
      [78, 22],
      [79, 14],
      [81, 10],
      [89, 10],
      [89.5, 11],
      [91, 11],
      [92, 10],
    ],
    lid: [
      [92, 6],
      [95, 11],
      [97, 11.5],
      [98, 6],
      [100, 0.1],
    ],
  },
  {
    title: "Long neck",
    height: 222,
    depth: 0.59,
    body: [
      [0, 15],
      [1, 19],
      [4, 23],
      [10, 27],
      [16, 28],
      [40, 28],
      [51, 28],
      [57, 27.5],
      [63, 25.5],
      [69, 21.5],
      [73, 16],
      [76, 10],
      [80, 8],
      [91, 8],
      [91.5, 9.5],
      [93, 9.5],
      [94, 9],
    ],
    lid: [
      [94, 7.3],
      [96, 10],
      [98, 10],
      [99, 5],
      [100, 0.1],
    ],
  },
  {
    title: "Pedestal",
    height: 157,
    depth: 1,
    body: [
      [0, 15],
      [1, 18],
      [6, 21],
      [8, 24],
      [11, 33],
      [44, 33],
      [69, 33],
      [71, 32.8],
      [74, 32],
      [77, 29],
      [81, 20],
      [85, 10],
      [86, 8],
      [93, 8],
      [94, 9],
      [95, 9],
      [96, 9],
    ],
    lid: [
      [96, 11],
      [97, 11],
      [99, 11],
      [99.7, 10],
      [100, 0.1],
    ],
  },
  {
    title: "Stepped heel",
    height: 202,
    depth: 0.56,
    body: [
      [0, 13],
      [0.8, 14],
      [4, 16],
      [9, 19],
      [14, 25],
      [43, 25],
      [62, 25],
      [67, 24.8],
      [71, 23.5],
      [75, 20],
      [78, 15],
      [81, 10],
      [84, 7.7],
      [90, 7.7],
      [91, 8],
      [92, 8],
      [93, 8],
    ],
    lid: [
      [93, 7.5],
      [94, 7.5],
      [98, 8.5],
      [99, 7],
      [100, 0.1],
    ],
  },
  {
    title: "Double taper",
    height: 189,
    depth: 0.96,
    body: [
      [0, 18],
      [1, 21],
      [4, 22],
      [27, 29],
      [33, 27],
      [36, 22],
      [66, 22],
      [72, 22],
      [74, 22],
      [77, 16],
      [80, 10],
      [81, 8],
      [85, 8],
      [89, 8],
      [90, 9],
      [91.5, 9],
      [92, 8],
    ],
    lid: [
      [92, 5],
      [95, 8.5],
      [97, 8.5],
      [98, 5],
      [100, 0.1],
    ],
  },
];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const points = (a: Point[], b: Point[], t: number): Point[] =>
  a.map(([y, r], i) => [mix(y, b[i][0], t), mix(r, b[i][1], t)]);
function interpolate(a: Profile, b: Profile, t: number): Profile {
  return {
    ...b,
    height: mix(a.height, b.height, t),
    depth: mix(a.depth, b.depth, t),
    body: points(a.body, b.body, t),
    lid: points(a.lid, b.lid, t),
  };
}

// Project horizontal ellipses and their meridians orthographically.
// The apparent half-width is the support function of the rotated ellipse.
function Views({
  profile,
  yaw,
  pitch,
  mini = false,
}: {
  profile: Profile;
  yaw: number;
  pitch: number;
  mini?: boolean;
}) {
  const { height: h, depth } = profile;
  const scale = mini ? h / 100 : 2.22;
  const baseline = mini ? 266 : 263;
  const center = mini ? 87 : 200;
  const ca = Math.cos(yaw),
    sa = Math.sin(yaw),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch);
  const grid = mini ? 10 : 24;
  const num = (x: number) => x.toFixed(2);
  function layer(points: Point[], cap = false) {
    const rings = points.map(([level, radius]) => {
      const d = cap
        ? 1
        : mix(depth, 1, Math.max(0, Math.min(1, (level - points[8][0]) / (points[12][0] - points[8][0]))));
      const a = radius * scale,
        b = a * d;
      const width = Math.hypot(a * ca, b * sa);
      const shift = ((sa * ca * (b * b - a * a)) / width) * sp;
      const height = ((a * b) / width) * sp;
      const y = baseline - level * scale * cp;
      const at = (t: number) =>
        num(center + a * Math.sin(t) * ca + b * Math.cos(t) * sa) +
        " " +
        num(y + (b * Math.cos(t) * ca - a * Math.sin(t) * sa) * sp);
      return { y, width, height, shift, at };
    });
    const side = (sign: number) =>
      rings.map((r) => num(center + r.width * sign) + " " + num(r.y + sign * r.shift));
    const outline = "M" + [...side(-1), ...side(1).reverse()].join("L") + "Z";
    return (
      <g>
        <path
          d={outline}
          fill={cap ? "#efe6d9" : "#fdfcf9"}
          stroke="currentColor"
          strokeWidth={mini ? 2 : 1.15}
          strokeLinejoin="round"
        />
        {rings.map(({ y, width, height, shift }, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={0}
            rx={width}
            ry={height}
            transform={`matrix(1 ${shift / width} 0 1 ${center} ${y})`}
            stroke="currentColor"
            opacity={i === 0 || i === rings.length - 1 ? 0.85 : 0.38}
            strokeWidth={mini ? 1.1 : 0.6}
            fill="none"
          />
        ))}
        {Array.from({ length: grid }, (_, k) => {
          const angle = (Math.PI * 2 * k) / grid;
          const front = Math.cos(angle + yaw) > 0;
          return (
            <path
              key={k}
              d={"M" + rings.map((r) => r.at(angle)).join("L")}
              stroke="currentColor"
              fill="none"
              strokeWidth={mini ? 1 : 0.6}
              opacity={front ? 0.45 : 0.17}
              strokeDasharray={front ? undefined : "2 2"}
            />
          );
        })}
      </g>
    );
  }
  return (
    <svg viewBox={mini ? "0 0 174 288" : "0 0 400 302"} aria-hidden="true">
      {!mini && (
        <g stroke="#afa99e" strokeWidth=".58" fill="none">
          <path d="M200 12V290 M52 263H348 M52 41H348" strokeDasharray="5 3 1 3" />
          <path d="M70 41V263 M65 46L75 36 M65 268L75 258" />
          <ellipse cx="200" cy="263" rx="100" ry={100 * sp} strokeDasharray="2 3" />
        </g>
      )}
      {layer(profile.body)}
      {layer(profile.lid, true)}
      {!mini && (
        <g stroke="var(--grana)" fill="none" strokeWidth=".7">
          <path d="M200 20V285" strokeDasharray="6 4 1 4" />
          <path d="M319 43h19m-9-9v18 M319 263h19m-9-9v18" />
        </g>
      )}
    </svg>
  );
}

export default function Profiles() {
  const [index, select] = useState(0);
  const [frame, setFrame] = useState({ profile: designs[0], yaw: -0.46, pitch: 0.115 });
  const last = useRef(frame);
  const stage = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const node = stage.current!;
    let timer = 0;
    // Demonstrate one morph as the sheet enters, then leave the choice to the reader.
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting && !media.matches) {
          timer = window.setTimeout(() => {
            if (!interacted.current) select(1);
            observer.disconnect();
          }, 1800);
        }
      },
      { threshold: 0.45 },
    );
    if (index === 0 && !interacted.current) observer.observe(node);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [index]);
  useEffect(() => {
    const from = last.current;
    const target = designs[index];
    if (from.profile === target) return;
    const start = performance.now();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const end = -0.46 + Math.PI * 2 * (1 + Math.floor((from.yaw + 0.47) / (Math.PI * 2)));
    let id = 0;
    function draw(now: number) {
      const t = still ? 1 : Math.min(1, (now - start) / 1150);
      const u = t * t * (3 - 2 * t);
      last.current = {
        profile: t === 1 ? target : interpolate(from.profile, target, u),
        yaw: mix(from.yaw, end, u),
        pitch: mix(from.pitch, 0.115, u) + 0.24 * Math.sin(Math.PI * u),
      };
      setFrame(last.current);
      if (t < 1) id = requestAnimationFrame(draw);
    }
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [index]);
  return (
    <Study name="profiles">
      <div className={s.sheet} ref={stage}>
        <div
          className={s.drawing}
          role="img"
          aria-label={"Rotating construction drawing, " + designs[index].title}
        >
          <Views {...frame} />
          <div className={s.legend} aria-live="polite">
            <span>0{index + 1} / 07</span>
            {designs[index].title}
          </div>
        </div>
        <div className={s.row} role="group" aria-label="Bottle studies">
          {designs.map((profile, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                interacted.current = true;
                select(i);
              }}
              aria-pressed={i === index}
              aria-label={"Study " + (i + 1)}
              title={profile.title}
            >
              <Views profile={profile} yaw={0} pitch={0.075} mini />0{i + 1}
            </button>
          ))}
        </div>
      </div>
    </Study>
  );
}
