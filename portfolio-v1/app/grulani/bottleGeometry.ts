import {
  Vector2,
  Path,
  Box2,
  ShapeUtils,
  type ShapePath,
  BufferGeometry,
  Float32BufferAttribute,
  Shape,
  ExtrudeGeometry,
} from "three";

// Millimeters. The Dimension study uses a 128 × 64 oval and a 33.4 mm
// flared stopper. The later drawings move the pedestal into a 131 × 66 seat.
type Ring = [height: number, xRadius: number, zRadius?: number];
const steps = 192;

function shell(profile: Ring[]) {
  const pos: number[] = [],
    faces: number[] = [];
  for (const [j, [y, a, b = a]] of profile.entries()) {
    for (let i = 0; i < steps; i++) {
      const t = (2 * Math.PI * i) / steps;
      const x = a * Math.sin(t),
        z = b * Math.cos(t);
      pos.push(x, y, z);
      if (j === 0) continue;
      const left = (j - 1) * steps + i,
        right = (j - 1) * steps + ((i + 1) % steps);
      faces.push(left, right, left + steps, right, right + steps, left + steps);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}

// Shared stations keep the paper clear of the curved shoulder, including
// the high point of the arch where a straight chord would cross the glass.
const shoulder: [number, number, number][] = [
  [126, 64, 32],
  [129, 63.95, 31.95],
  [132, 63.65, 31.75],
  [135, 63, 31.44],
];

export function glassShape() {
  return shell([
    [25, 0.001],
    [24, 34, 14],
    [22, 49, 20],
    [21.5, 53, 22],
    [21.7, 54, 23],
    [22.4, 55, 24],
    [25.4, 56.5, 25],
    [26, 57, 25.5],
    [26.5, 58, 26],
    [26.8, 62.2, 30.2],
    [27.2, 63.4, 31.4],
    [28.3, 63.9, 31.9],
    [30, 64, 32],
    [33, 64, 32],
    [52, 64, 32],
    [84, 64, 32],
    [110, 64, 32],
    ...shoulder,
    [138, 61.8, 30.98],
    [141, 59.9, 30.22],
    [143.5, 57.4, 29.3],
    [145.5, 54.1, 28.2],
    [147, 50.4, 27],
    [150, 42.4, 24],
    [154, 32, 20.6],
    [157, 24.3, 18.1],
    [159, 19.5, 16.3],
    [160.3, 16.9, 15.2],
    [161.5, 15.4, 14.55],
    [163, 14.45, 14.1],
    [165, 14],
    [170.8, 14],
    [171.4, 14.35],
    [172.1, 15.7],
    [172.9, 16.1],
    [174, 16.2],
    [179.2, 16.2],
    [180.6, 15.9],
    [181.1, 15.1],
    [181.2, 13.2],
    [181, 12.4],
    [180, 12.15],
    [170, 12.15],
  ]);
}

export function stopperShape() {
  return shell([
    [180.9, 0.001],
    [180.9, 14.5],
    [181.1, 15],
    [181.6, 15.2],
    [184.7, 15.2],
    [185.5, 15.27],
    [192.9, 16.69],
    [193.8, 16.71],
    [194.6, 16.3],
    [195.25, 15.5],
    [196.1, 13.95],
    [196.58, 12.98],
    [196.84, 12.35],
    [196.9, 12],
    [196.9, 12],
    [196.31, 11.99],
    [196.31, 0.001],
  ]);
}

// The first path is the outline with four islands of wood. The second cuts
// the small dot out of the round island. Leave the floor of the cut intact.
export function carvedFace([emblem, dot]: ShapePath[]) {
  function contour(path: Path) {
    const points = path
      .getPoints(path.curves.length > 35 ? 4 : 12)
      .map(({ x, y }) => new Vector2(x - 64.35, 54.2 - y).multiplyScalar(0.164));
    return points.filter((p, i) => !i || p.distanceTo(points[i - 1]) > 0.002);
  }
  const [outside, ...islands] = emblem.subPaths.map(contour);
  const face = new Shape();
  face.absarc(0, 0, 12, 0, 2 * Math.PI, true);
  face.holes.push(new Path(outside));
  const tops = islands.map((points) => new Shape(points));
  const center = contour(dot.subPaths[0]);
  const eye = islands.findIndex(
    (points) =>
      ShapeUtils.isClockWise(points) !== ShapeUtils.isClockWise(outside) &&
      new Box2().setFromPoints(points).containsPoint(center[0]),
  );
  if (eye >= 0) tops[eye].holes.push(new Path(center));
  const carved = new ExtrudeGeometry([face, ...tops], {
    depth: 0.59,
    bevelThickness: 0.135,
    bevelSize: 0.135,
    bevelSegments: 4,
    curveSegments: 96,
  });
  // The top of the original drawing points away from the neck seal.
  carved.rotateX(-Math.PI / 2);
  carved.translate(0, 196.175, 0);
  return carved;
}

export function rimShape() {
  return shell([
    [17.3, 0.001],
    [17.3, 64.5, 32.2],
    [17.5, 65.2, 32.7],
    [18.1, 65.5, 33],
    [25.8, 65.5, 33],
    [26.5, 65.3, 32.8],
    [26.8, 64.7, 32.3],
    [26.8, 59, 27],
    [26.4, 58.4, 26.6],
    [21.7, 56, 24.8],
    [21.4, 55, 24],
    [21.4, 0.001],
  ]);
}

// The revised foot combines the original oval with a transverse support.
// Loft the cross section inward using the bevel as a small chamfer.
export function footShape() {
  const cross = new Shape();
  cross.moveTo(-9, -30);
  cross.lineTo(9, -30);
  cross.lineTo(16, -12);
  cross.bezierCurveTo(36, -8, 36, 8, 16, 12);
  cross.lineTo(9, 30);
  cross.lineTo(-9, 30);
  cross.lineTo(-16, 12);
  cross.bezierCurveTo(-36, 8, -36, -8, -16, -12);
  cross.closePath();
  const geo = new ExtrudeGeometry(cross, {
    depth: 16.5,
    bevelEnabled: true,
    bevelThickness: 0.65,
    bevelSize: 0.6,
    bevelSegments: 4,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.65, 0);
  const { position } = geo.attributes;
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i);
    const x = position.getX(i) * (1 + y * 0.022);
    position.setX(i, x);
  }
  geo.computeVertexNormals();
  return geo;
}

// The 2019 Illustrator keyline runs through the four foil centres.
// Work in mm on the flat sheet before wrapping it around the glass.
export const cut = {
  width: 151,
  height: 90,
  base: 34,
  start: 0.9,
  radius: 2.5,
  margin: 1.45,
  spine: 85,
  archY: 89.16,
  archRadius: 10,
};

export function labelShape() {
  const geo = new BufferGeometry();
  const pos: number[] = [],
    uv: number[] = [],
    faces: number[] = [];
  const { width: w, height: h, base, margin: m, spine, archY } = cut;
  const r = cut.radius + m,
    arch = cut.archRadius + m;
  const circle = (x: number, radius: number) => Math.sqrt(Math.max(0, radius * radius - x * x));

  // Invert the arc length of the oval. Equal print lengths stay equal at
  // the narrow end, where an angular wrap would squeeze the handwriting.
  const step = Math.PI / 512;
  const arc = [0];
  for (let i = 0; i < 512; i++) {
    const a = step * (i + 0.5);
    arc.push(arc[i] + step * Math.hypot(64.23 * Math.cos(a), 32.23 * Math.sin(a)));
  }
  function vertex(x: number, y: number, inset = 0) {
    const s = x + cut.start;
    const i = arc.findIndex((length) => length >= s);
    const t = i <= 0 ? s / 64.23 : step * (i - 1 + (s - arc[i - 1]) / (arc[i] - arc[i - 1]));
    const level = base + y;
    let rx = 64,
      rz = 32;
    if (level > shoulder[0][0]) {
      const index = shoulder.findIndex(([height]) => height >= level);
      const [y0, a, b] = shoulder[index - 1],
        [y1, c, d] = shoulder[index];
      const f = (level - y0) / (y1 - y0);
      rx = a + (c - a) * f;
      rz = b + (d - b) * f;
    }
    pos.push((rx + 0.23 - inset) * Math.sin(t), level, (rz + 0.23 - inset) * Math.cos(t));
    uv.push(x, y);
    return uv.length / 2 - 1;
  }
  function rim(a: number, b: number) {
    const inner = (n: number) => vertex(uv[2 * n], uv[2 * n + 1], 0.26);
    const i = inner(a),
      j = inner(b);
    faces.push(a, i, b, b, i, j);
  }
  function edge(a: number, b: number) {
    rim(vertex(uv[2 * a], uv[2 * a + 1]), vertex(uv[2 * b], uv[2 * b + 1]));
  }
  // Loft the sheet in strips, with separate cut edges for the parts of
  // each round tab that project beyond the straight sides of the paper.
  function strip(xs: number[], span: (x: number) => number[]) {
    let prev: number[] = [];
    for (const x of xs) {
      const row = span(x).map((y) => vertex(x, y));
      if (prev.length) {
        for (let j = 1; j < row.length; j++) {
          faces.push(prev[j - 1], row[j - 1], prev[j], prev[j], row[j - 1], row[j]);
        }
        edge(prev[0], row[0]);
        edge(row[row.length - 1], prev[prev.length - 1]);
      }
      prev = row;
    }
  }
  const xs = new Set([-m, w + m]);
  for (let x = 0; x <= w; x += 0.6) xs.add(x);
  for (let i = 0; i <= 64; i++) {
    const t = (Math.PI * i) / 64;
    const u = r * Math.cos(t);
    if (u >= -m) {
      xs.add(u);
      xs.add(w - u);
    }
    xs.add(spine + arch * Math.cos(t));
  }
  strip(
    [...xs].sort((a, b) => a - b),
    (x) => {
      const lip = Math.max(m, circle(Math.min(x, w - x), r));
      const crest = archY + circle(x - spine, arch);
      const top = Math.max(h + lip, crest);
      return [-lip, ...shoulder.map(([height]) => Math.min(top, height - base))];
    },
  );
  for (const side of [-1, 1]) {
    const center = side === -1 ? 0 : w;
    const wing = Array.from(
      { length: 33 },
      (_, i) => center + side * r * Math.cos((i / 32) * Math.acos(m / r)),
    );
    if (side === 1) wing.reverse();
    for (const y of [0, h])
      strip(wing, (x) => {
        const dy = circle(x - center, r);
        return [y - dy, y + dy];
      });
    const half = circle(m, r);
    const a = vertex(center + side * m, half),
      b = vertex(center + side * m, h - half);
    if (side < 0) rim(b, a);
    else rim(a, b);
  }
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}

// A narrow strip over the closure, following the small lip in the glass.
export function sealShape() {
  const geo = new BufferGeometry();
  const pos: number[] = [],
    uv: number[] = [],
    faces: number[] = [];
  const rings = [
    [160, 17.45],
    [161.5, 15.92],
    [163, 14.95],
    [165, 14.55],
    [169, 14.6],
    [171.2, 15.4],
    [172.2, 16.3],
    [173.5, 16.56],
    [179.2, 16.56],
    [182, 15.87],
    [185, 15.8],
    [193, 17.15],
    [194.5, 16.9],
    [195.6, 15.9],
    [196.3, 14.45],
  ];
  for (const [j, [y, r]] of rings.entries()) {
    for (let i = 0; i <= 12; i++) {
      const t = ((i / 12 - 0.5) * 8.6) / r;
      pos.push(r * Math.sin(t), y, r * Math.cos(t));
      uv.push(i / 12, (y - 160) / 36.3);
      const n = j * 13 + i;
      if (j && i) faces.push(n - 14, n - 13, n - 1, n - 1, n - 13, n);
    }
  }
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}
