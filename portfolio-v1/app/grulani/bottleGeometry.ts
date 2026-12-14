import { BufferGeometry, Float32BufferAttribute, Shape, ExtrudeGeometry } from "three";

// Millimeters. The Dimension study uses a 128 × 64 oval and a 33.4 mm
// flared stopper. The later drawings move the pedestal into a 131 × 66 seat.
type Ring = [height: number, xRadius: number, zRadius?: number];
const steps = 192;

function shell(profile: Ring[], wood = false) {
  const pos: number[] = [],
    uv: number[] = [],
    faces: number[] = [];
  for (const [j, [y, a, b = a]] of profile.entries()) {
    for (let i = 0; i < steps; i++) {
      const t = (2 * Math.PI * i) / steps;
      const x = a * Math.sin(t),
        z = b * Math.cos(t);
      pos.push(x, y, z);
      if (y > 175) uv.push(0.5 + (x + 0.32 * z) / 51, 0.5 + (z * 0.64 + y - 190 + x * 0.27) / 51);
      else uv.push(0.5 + (x + 0.34 * z) / 148, 0.5 + (z * 0.66 + y * 0.74 + x * 0.24) / 148);
      if (j === 0) continue;
      const left = (j - 1) * steps + i,
        right = (j - 1) * steps + ((i + 1) % steps);
      faces.push(left, right, left + steps, right, right + steps, left + steps);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  if (wood) geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}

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
    [126, 64, 32],
    [129, 63.95, 31.95],
    [132, 63.65, 31.75],
    [135, 63, 31.44],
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
  return shell(
    [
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
      [196.1, 13.6],
      [196.7, 10.7],
      [197.1, 7],
      [197.3, 0.001],
    ],
    true,
  );
}

export function rimShape() {
  return shell(
    [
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
    ],
    true,
  );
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
  const { position, uv } = geo.attributes;
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i),
      z = position.getZ(i);
    const x = position.getX(i) * (1 + y * 0.022);
    position.setX(i, x);
    uv.setXY(i, 0.5 + (x + z * 0.55) / 120, 0.5 + (y * 0.85 + z * 0.35 - x * 0.45) / 120);
  }
  geo.computeVertexNormals();
  return geo;
}

// Equal distances around an ellipse, so the printed design doesn't shrink
// at the two ends of the bottle. Front and back joined around the right edge.
export function labelShape() {
  const geo = new BufferGeometry();
  const pos: number[] = [],
    uv: number[] = [],
    faces: number[] = [];
  const count = 128;
  let length = 0,
    lastX = 0,
    lastZ = 0;
  for (let i = 0; i <= count; i++) {
    const t = -0.105 + (Math.PI * i) / count;
    const x = 64.23 * Math.sin(t),
      z = 32.23 * Math.cos(t);
    if (i) length += Math.hypot(x - lastX, z - lastZ);
    lastX = x;
    lastZ = z;
    pos.push(x, 34, z, x, 124, z);
    uv.push(length, 0, length, 1);
    const n = i * 2;
    if (i) faces.push(n - 2, n, n - 1, n - 1, n, n + 1);
  }
  for (let i = 0; i < uv.length; i += 2) uv[i] /= length;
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
    [196.55, 13.8],
    [197.1, 10.7],
  ];
  for (const [j, [y, r]] of rings.entries()) {
    for (let i = 0; i <= 12; i++) {
      const t = ((i / 12 - 0.5) * 8.6) / r;
      pos.push(r * Math.sin(t), y, r * Math.cos(t));
      uv.push(i / 12, (y - 160) / 37.1);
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
