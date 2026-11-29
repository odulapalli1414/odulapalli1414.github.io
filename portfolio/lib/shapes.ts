// Point clouds for each scene. Every generator returns exactly `n` points (x, y, z)
// so the GPU can morph particle i of one shape into particle i of the next.

type Gen = (n: number) => Float32Array;

const TAU = Math.PI * 2;
const rand = (a = -1, b = 1) => a + Math.random() * (b - a);
const gauss = () => {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
};

function fill(n: number, fn: (i: number, out: [number, number, number]) => void) {
  const arr = new Float32Array(n * 3);
  const p: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    fn(i, p);
    arr[i * 3] = p[0];
    arr[i * 3 + 1] = p[1];
    arr[i * 3 + 2] = p[2];
  }
  return arr;
}

function rotX(p: [number, number, number], a: number) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const y = p[1] * c - p[2] * s;
  const z = p[1] * s + p[2] * c;
  p[1] = y;
  p[2] = z;
}

/** Rasterise text on a 2D canvas and scatter points over its filled pixels. */
export function textShape(text: string, n: number, width: number, font: string): Float32Array {
  const cw = 1400;
  const ch = 520;
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let size = 360;
  ctx.font = `800 ${size}px ${font}`;
  while (ctx.measureText(text).width > cw * 0.92 && size > 40) {
    size -= 10;
    ctx.font = `800 ${size}px ${font}`;
  }
  ctx.fillText(text, cw / 2, ch / 2);
  const data = ctx.getImageData(0, 0, cw, ch).data;

  const pts: number[] = [];
  let minX = cw;
  let maxX = 0;
  for (let y = 0; y < ch; y += 2) {
    for (let x = 0; x < cw; x += 2) {
      if (data[(y * cw + x) * 4 + 3] > 128) {
        pts.push(x, y);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  const textW = Math.max(1, maxX - minX);
  const scale = width / textW;
  const cx = (minX + maxX) / 2;
  const count = pts.length / 2;

  return fill(n, (_, p) => {
    const k = Math.floor(Math.random() * count) * 2;
    p[0] = (pts[k] - cx + rand(-1, 1)) * scale;
    p[1] = -(pts[k + 1] - ch / 2 + rand(-1, 1)) * scale;
    p[2] = rand(-0.12, 0.12);
  });
}

type V3 = [number, number, number];

/** Pick a random point on the segment a→b. */
function onSeg(p: V3, a: readonly number[], b: readonly number[], jitter = 0.015) {
  const t = Math.random();
  p[0] = a[0] + (b[0] - a[0]) * t + gauss() * jitter;
  p[1] = a[1] + (b[1] - a[1]) * t + gauss() * jitter;
  p[2] = a[2] + (b[2] - a[2]) * t + gauss() * jitter;
}

/** Pick a random point on the outline of a polygon given as a closed list of corners. */
function onPoly(p: V3, pts: readonly (readonly number[])[], jitter = 0.015) {
  const i = Math.floor(Math.random() * pts.length);
  onSeg(p, pts[i], pts[(i + 1) % pts.length], jitter);
}

/** Point on a horizontal ellipse (circle when rx = rz). */
function onRing(p: V3, cx: number, cy: number, cz: number, rx: number, rz: number, jitter = 0.015) {
  const t = rand(0, TAU);
  p[0] = cx + Math.cos(t) * rx + gauss() * jitter;
  p[1] = cy + gauss() * jitter;
  p[2] = cz + Math.sin(t) * rz + gauss() * jitter;
}

/** About: a laptop with lines of code on its screen. */
export const laptopShape: Gen = (n) => {
  const W = 4.4;
  const H = 2.7;
  const D = 2.8;
  const lean = -0.22; // screen tilts back
  const base = -1.1;
  // Screen corners, hinged along the back edge of the base
  const sc = (x: number, y: number): number[] => [x, base + Math.cos(lean) * y, -D / 2 + Math.sin(lean) * y];
  const screen = [sc(-W / 2, 0), sc(W / 2, 0), sc(W / 2, H), sc(-W / 2, H)];
  const inner = [sc(-W / 2 + 0.18, 0.2), sc(W / 2 - 0.18, 0.2), sc(W / 2 - 0.18, H - 0.18), sc(-W / 2 + 0.18, H - 0.18)];
  const deck = [
    [-W / 2, base, -D / 2],
    [W / 2, base, -D / 2],
    [W / 2 + 0.1, base, D / 2],
    [-W / 2 - 0.1, base, D / 2],
  ];
  // Indented "code" lines: [indent, length]
  const code = [
    [0, 0.55], [0.3, 0.7], [0.3, 0.45], [0.6, 0.62], [0.6, 0.35], [0.3, 0.5], [0, 0.3], [0, 0.66], [0.3, 0.4],
  ];
  return fill(n, (_, p) => {
    const r = Math.random();
    if (r < 0.2) onPoly(p, screen, 0.012);
    else if (r < 0.28) onPoly(p, inner, 0.008);
    else if (r < 0.52) {
      // Code lines on the screen
      const row = Math.floor(Math.random() * code.length);
      const [ind, len] = code[row];
      const innerW = W - 0.7;
      const x0 = -innerW / 2 + ind * 1.2;
      const x = x0 + Math.random() * len * innerW * 0.75;
      const y = H - 0.45 - row * ((H - 0.75) / code.length);
      const c = sc(x, y + gauss() * 0.02);
      p[0] = c[0];
      p[1] = c[1];
      p[2] = c[2] + 0.01;
    } else if (r < 0.7) onPoly(p, deck, 0.012);
    else if (r < 0.9) {
      // Key grid
      const kx = Math.floor(Math.random() * 13);
      const kz = Math.floor(Math.random() * 5);
      p[0] = -W / 2 + 0.4 + kx * ((W - 0.8) / 12) + rand(-0.1, 0.1);
      p[1] = base + 0.01;
      p[2] = -D / 2 + 0.3 + kz * 0.26 + rand(-0.07, 0.07);
    } else {
      // Trackpad
      onPoly(p, [
        [-0.75, base, 0.55],
        [0.75, base, 0.55],
        [0.75, base, 1.2],
        [-0.75, base, 1.2],
      ], 0.01);
    }
    p[1] -= 0.1;
  });
};

/** Experience: documents from many sources streaming into a vector database. */
export const ragShape: Gen = (n) => {
  const R = 1.25;
  const disks = [-1.2, -0.45, 0.3];
  const h = 0.6;
  const docs = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * TAU + 0.3;
    return [Math.cos(a) * 3.3, 1.1 + Math.sin(i * 2.1) * 0.9, Math.sin(a) * 3.3] as const;
  });
  const top = [0, disks[2] + h, 0];
  return fill(n, (_, p) => {
    const r = Math.random();
    if (r < 0.34) {
      // Rims of the three stacked disks
      const d = disks[Math.floor(Math.random() * 3)];
      onRing(p, 0, Math.random() < 0.5 ? d : d + h, 0, R, R * 1, 0.012);
    } else if (r < 0.48) {
      // Cylinder walls
      const d = disks[Math.floor(Math.random() * 3)];
      const t = rand(0, TAU);
      p[0] = Math.cos(t) * R;
      p[1] = d + Math.random() * h;
      p[2] = Math.sin(t) * R;
    } else if (r < 0.54) {
      // Top cap
      const t = rand(0, TAU);
      const rr = Math.sqrt(Math.random()) * R;
      p[0] = Math.cos(t) * rr;
      p[1] = top[1];
      p[2] = Math.sin(t) * rr;
    } else if (r < 0.76) {
      // Document cards: outline plus text lines
      const d = docs[Math.floor(Math.random() * docs.length)];
      const w = 0.5;
      const hh = 0.66;
      if (Math.random() < 0.55) {
        onPoly(p, [
          [d[0] - w / 2, d[1] - hh / 2, d[2]],
          [d[0] + w / 2, d[1] - hh / 2, d[2]],
          [d[0] + w / 2, d[1] + hh / 2, d[2]],
          [d[0] - w / 2, d[1] + hh / 2, d[2]],
        ], 0.008);
      } else {
        const row = Math.floor(Math.random() * 4);
        p[0] = d[0] - w / 2 + 0.1 + Math.random() * (w - 0.2) * (row === 3 ? 0.6 : 1);
        p[1] = d[1] + hh / 2 - 0.16 - row * 0.12;
        p[2] = d[2];
      }
    } else {
      // Streams from each document down into the database
      const d = docs[Math.floor(Math.random() * docs.length)];
      const t = Math.random();
      const mx = d[0] * 0.45;
      const my = d[1] + 0.9;
      const mz = d[2] * 0.45;
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      p[0] = a * d[0] + b * mx + gauss() * 0.02;
      p[1] = a * d[1] + b * my + t * t * top[1] + gauss() * 0.02;
      p[2] = a * d[2] + b * mz + gauss() * 0.02;
    }
  });
};

/** Skills: two meshing gears. */
export const gearShape: Gen = (n) => {
  const gears = [
    { cx: -0.95, cy: 0.45, R: 1.55, teeth: 12, phase: 0 },
    { cx: 1.62, cy: -1.05, R: 0.98, teeth: 8, phase: Math.PI / 8 },
  ];
  const outline = (g: (typeof gears)[number], t: number) => {
    // Square-ish tooth profile
    const s = Math.sin(t * g.teeth + g.phase);
    const tooth = Math.max(-1, Math.min(1, s * 3));
    return g.R + tooth * 0.17;
  };
  return fill(n, (_, p) => {
    const g = Math.random() < 0.64 ? gears[0] : gears[1];
    const r = Math.random();
    const t = rand(0, TAU);
    const z = Math.random() < 0.5 ? -0.22 : 0.22;
    if (r < 0.5) {
      const rr = outline(g, t);
      p[0] = g.cx + Math.cos(t) * rr;
      p[1] = g.cy + Math.sin(t) * rr;
      p[2] = z + gauss() * 0.01;
    } else if (r < 0.62) {
      // Tooth side walls between the two faces
      const rr = outline(g, t);
      p[0] = g.cx + Math.cos(t) * rr;
      p[1] = g.cy + Math.sin(t) * rr;
      p[2] = rand(-0.22, 0.22);
    } else if (r < 0.74) {
      // Inner rim and hub
      const rr = Math.random() < 0.6 ? g.R * 0.72 : g.R * 0.22;
      p[0] = g.cx + Math.cos(t) * rr;
      p[1] = g.cy + Math.sin(t) * rr;
      p[2] = z;
    } else if (r < 0.92) {
      // Spokes
      const k = Math.floor(Math.random() * 5);
      const a = (k / 5) * TAU + g.phase;
      const rr = rand(g.R * 0.22, g.R * 0.72);
      p[0] = g.cx + Math.cos(a) * rr + gauss() * 0.03;
      p[1] = g.cy + Math.sin(a) * rr + gauss() * 0.03;
      p[2] = z;
    } else {
      // Soft fill of the rim band
      const rr = rand(g.R * 0.72, g.R - 0.15);
      p[0] = g.cx + Math.cos(t) * rr;
      p[1] = g.cy + Math.sin(t) * rr;
      p[2] = z;
    }
  });
};

/** Education: a graduation cap with a tassel. */
export const capShape: Gen = (n) => {
  const s = 1.75;
  const y = 0.55;
  const board = [
    [0, y, -s],
    [s, y, 0],
    [0, y, s],
    [-s, y, 0],
  ];
  return fill(n, (_, p) => {
    const r = Math.random();
    if (r < 0.28) onPoly(p, board, 0.012);
    else if (r < 0.46) {
      // Board surface
      const u = rand(-1, 1);
      const v = rand(-1, 1);
      p[0] = (u - v) * s * 0.5;
      p[1] = y + 0.02;
      p[2] = (u + v) * s * 0.5;
    } else if (r < 0.72) {
      // Skull cap: a short flared cylinder under the board
      const t = rand(0, TAU);
      const k = Math.random();
      const rad = 1.05 - k * 0.12;
      p[0] = Math.cos(t) * rad;
      p[1] = y - 0.05 - k * 0.95;
      p[2] = Math.sin(t) * rad;
    } else if (r < 0.8) onRing(p, 0, y - 1, 0, 0.93, 0.93, 0.012);
    else if (r < 0.84) {
      p[0] = gauss() * 0.07;
      p[1] = y + 0.08 + Math.abs(gauss()) * 0.05;
      p[2] = gauss() * 0.07;
    } else if (r < 0.92) {
      // Cord from the button to the front corner, then down
      if (Math.random() < 0.5) onSeg(p, [0, y + 0.06, 0], [s * 0.92, y + 0.04, 0], 0.012);
      else onSeg(p, [s * 0.92, y, 0], [s * 0.92, y - 1.15, 0], 0.012);
    } else {
      // Tassel fringe
      p[0] = s * 0.92 + gauss() * 0.06;
      p[1] = y - 1.15 - Math.random() * 0.45;
      p[2] = gauss() * 0.06;
    }
  });
};

/** Publication: a brain, for the MRI brain-tumour research. Side view, front facing +x. */
export const brainShape: Gen = (n) => {
  const a = 2.15;
  const b = 1.45;
  const c = 1.6;
  const surface = (p: V3) => {
    const u = rand(-1, 1);
    const t = rand(0, TAU);
    const s = Math.sqrt(1 - u * u);
    let x = s * Math.cos(t) * a;
    let y = u * b;
    let z = s * Math.sin(t) * c;
    // Flatter underside, fuller frontal lobe
    if (y < -0.55) y = -0.55 + (y + 0.55) * 0.45;
    if (x > 0) y += 0.12 * (x / a);
    // Longitudinal fissure between hemispheres
    z += Math.sign(z || 1) * 0.08;
    x *= 1;
    p[0] = x;
    p[1] = y;
    p[2] = z;
  };
  return fill(n, (_, p) => {
    const r = Math.random();
    if (r < 0.8) {
      // Favour points along winding "sulci" so the folds read clearly
      for (let k = 0; k < 6; k++) {
        surface(p);
        const f =
          Math.sin(p[0] * 3.4 + Math.sin(p[1] * 2.6) * 1.6) * Math.cos(p[1] * 3.1 + Math.sin(p[2] * 2.2 + p[0]) * 1.4);
        if (Math.abs(f) < 0.22 || k === 5) break;
      }
      const bump = 1 + Math.sin(p[0] * 7 + p[1] * 5) * 0.025;
      p[0] *= bump;
      p[1] *= bump;
      p[2] *= bump;
    } else if (r < 0.92) {
      // Cerebellum
      const u = rand(-1, 1);
      const t = rand(0, TAU);
      const s = Math.sqrt(1 - u * u);
      p[0] = -1.45 + s * Math.cos(t) * 0.75;
      p[1] = -0.95 + u * 0.42;
      p[2] = s * Math.sin(t) * 1.05;
      if (Math.random() < 0.5) p[1] += Math.sin(p[2] * 18) * 0.03;
    } else {
      // Brain stem
      const t = rand(0, TAU);
      const k = Math.random();
      p[0] = -0.65 + k * 0.15 + Math.cos(t) * 0.24;
      p[1] = -0.85 - k * 1.15;
      p[2] = Math.sin(t) * 0.24;
    }
  });
};

/** Community: a wireframe globe with an orbit of connection points. */
export const globeShape: Gen = (n) => {
  const R = 2.05;
  return fill(n, (_, p) => {
    const r = Math.random();
    if (r < 0.36) {
      // Latitude lines
      const k = Math.floor(Math.random() * 9);
      const lat = -Math.PI / 2 + ((k + 1) / 10) * Math.PI;
      const t = rand(0, TAU);
      p[0] = Math.cos(lat) * Math.cos(t) * R;
      p[1] = Math.sin(lat) * R;
      p[2] = Math.cos(lat) * Math.sin(t) * R;
    } else if (r < 0.72) {
      // Longitude lines
      const k = Math.floor(Math.random() * 12);
      const lon = (k / 12) * Math.PI;
      const t = rand(0, TAU);
      p[0] = Math.cos(t) * Math.cos(lon) * R;
      p[1] = Math.sin(t) * R;
      p[2] = Math.cos(t) * Math.sin(lon) * R;
    } else if (r < 0.84) {
      // Faint surface
      const u = rand(-1, 1);
      const t = rand(0, TAU);
      const s = Math.sqrt(1 - u * u);
      p[0] = s * Math.cos(t) * R;
      p[1] = u * R;
      p[2] = s * Math.sin(t) * R;
    } else if (r < 0.95) {
      onRing(p, 0, 0, 0, 2.85, 2.85, 0.015);
      rotX(p, 0.4);
    } else {
      // People: bright nodes on the orbit
      const k = Math.floor(Math.random() * 6);
      const t = (k / 6) * TAU;
      p[0] = Math.cos(t) * 2.85 + gauss() * 0.07;
      p[1] = gauss() * 0.07;
      p[2] = Math.sin(t) * 2.85 + gauss() * 0.07;
      rotX(p, 0.4);
    }
  });
};

/** Starting positions: a wide, loose cloud the name assembles from. */
export const scatterShape: Gen = (n) =>
  fill(n, (_, p) => {
    const t = rand(0, TAU);
    const u = rand(-1, 1);
    const s = Math.sqrt(1 - u * u);
    const rad = 6 + Math.random() * 10;
    p[0] = s * Math.cos(t) * rad;
    p[1] = s * Math.sin(t) * rad;
    p[2] = u * rad - 4;
  });
