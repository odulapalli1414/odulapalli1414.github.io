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

/** Scene 1: an AI core, a sphere with an inner cloud and two orbit rings. */
export const coreShape: Gen = (n) =>
  fill(n, (i, p) => {
    const r = Math.random();
    if (r < 0.68) {
      // Fibonacci sphere for even coverage
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * (k % n)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;
      const rad = 2 + gauss() * 0.04;
      p[0] = Math.cos(theta) * Math.sin(phi) * rad;
      p[1] = Math.sin(theta) * Math.sin(phi) * rad;
      p[2] = Math.cos(phi) * rad;
    } else if (r < 0.84) {
      const rad = Math.cbrt(Math.random()) * 1.1;
      const t = rand(0, TAU);
      const u = rand(-1, 1);
      const s = Math.sqrt(1 - u * u);
      p[0] = s * Math.cos(t) * rad;
      p[1] = s * Math.sin(t) * rad;
      p[2] = u * rad;
    } else {
      const t = rand(0, TAU);
      const ring = Math.random() < 0.5;
      const rad = (ring ? 2.9 : 3.3) + gauss() * 0.03;
      p[0] = Math.cos(t) * rad;
      p[1] = 0;
      p[2] = Math.sin(t) * rad;
      rotX(p, ring ? 0.45 : -0.3);
      if (!ring) {
        const x = p[0];
        p[0] = x * Math.cos(0.6) - p[1] * Math.sin(0.6);
        p[1] = x * Math.sin(0.6) + p[1] * Math.cos(0.6);
      }
    }
  });

/** Scene 2: source nodes on a tilted ring streaming into a central core. */
export const connectorShape: Gen = (n) => {
  const nodes = 8;
  const R = 3.1;
  const nodePos = Array.from({ length: nodes }, (_, i) => {
    const a = (i / nodes) * TAU;
    return [Math.cos(a) * R, Math.sin(a) * R * 0.4, Math.sin(a) * R * 0.7] as const;
  });
  return fill(n, (_, p) => {
    const r = Math.random();
    const node = nodePos[Math.floor(Math.random() * nodes)];
    if (r < 0.3) {
      p[0] = node[0] + gauss() * 0.12;
      p[1] = node[1] + gauss() * 0.12;
      p[2] = node[2] + gauss() * 0.12;
    } else if (r < 0.4) {
      // A small halo ring around each source
      const t = rand(0, TAU);
      p[0] = node[0] + Math.cos(t) * 0.34;
      p[1] = node[1] + Math.sin(t) * 0.34;
      p[2] = node[2];
    } else if (r < 0.82) {
      // Quadratic bezier from node to centre, bowed upward
      const t = Math.random();
      const mx = node[0] * 0.5;
      const my = node[1] * 0.5 + 1;
      const mz = node[2] * 0.5;
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      p[0] = a * node[0] + b * mx + gauss() * 0.025;
      p[1] = a * node[1] + b * my + gauss() * 0.025;
      p[2] = a * node[2] + b * mz + gauss() * 0.025;
    } else {
      const t = rand(0, TAU);
      const u = rand(-1, 1);
      const s = Math.sqrt(1 - u * u);
      const rad = 0.75;
      p[0] = s * Math.cos(t) * rad;
      p[1] = s * Math.sin(t) * rad;
      p[2] = u * rad;
    }
  });
};

/** Scene 3: a gateway routing traffic to three separate service blocks. */
export const servicesShape: Gen = (n) => {
  const centers = [-2.3, 0, 2.3];
  const size = 1.25;
  const gate = [0, 2.1, 0];
  return fill(n, (_, p) => {
    const r = Math.random();
    const cx = centers[Math.floor(Math.random() * 3)];
    const cy = -0.6;
    if (r < 0.5) {
      // Cube edges
      const h = size / 2;
      const axis = Math.floor(Math.random() * 3);
      const s1 = Math.random() < 0.5 ? -h : h;
      const s2 = Math.random() < 0.5 ? -h : h;
      const t = rand(-h, h);
      const v = axis === 0 ? [t, s1, s2] : axis === 1 ? [s1, t, s2] : [s1, s2, t];
      p[0] = cx + v[0];
      p[1] = cy + v[1];
      p[2] = v[2];
    } else if (r < 0.75) {
      // Faint cube faces
      const h = size / 2;
      const face = Math.floor(Math.random() * 6);
      const a = rand(-h, h);
      const b = rand(-h, h);
      const s = face % 2 ? h : -h;
      const v = face < 2 ? [s, a, b] : face < 4 ? [a, s, b] : [a, b, s];
      p[0] = cx + v[0];
      p[1] = cy + v[1];
      p[2] = v[2];
    } else if (r < 0.9) {
      // Routes from the gateway down to each service
      const t = Math.random();
      p[0] = gate[0] + (cx - gate[0]) * t + gauss() * 0.02;
      p[1] = gate[1] + (cy + size / 2 - gate[1]) * t + gauss() * 0.02;
      p[2] = gauss() * 0.02;
    } else {
      p[0] = gate[0] + gauss() * 0.16;
      p[1] = gate[1] + gauss() * 0.16;
      p[2] = gauss() * 0.16;
    }
  });
};

/** Scene 4: an agent pipeline, four stage rings joined by a double-helix stream. */
export const agentShape: Gen = (n) => {
  const stages = [-3, -1, 1, 3];
  return fill(n, (_, p) => {
    const r = Math.random();
    if (r < 0.38) {
      const x = stages[Math.floor(Math.random() * 4)];
      const t = rand(0, TAU);
      const rad = 0.75 + gauss() * 0.03;
      p[0] = x + gauss() * 0.03;
      p[1] = Math.cos(t) * rad;
      p[2] = Math.sin(t) * rad;
    } else if (r < 0.88) {
      const x = rand(-3.8, 3.8);
      const strand = Math.random() < 0.5 ? 0 : Math.PI;
      const a = x * 2.4 + strand;
      p[0] = x;
      p[1] = Math.cos(a) * 0.32 + gauss() * 0.02;
      p[2] = Math.sin(a) * 0.32 + gauss() * 0.02;
    } else {
      p[0] = rand(-3.8, 3.8);
      p[1] = gauss() * 0.5;
      p[2] = gauss() * 0.5;
    }
  });
};

/** Scene 5: a three-arm spiral galaxy for the skills section. */
export const galaxyShape: Gen = (n) =>
  fill(n, (_, p) => {
    if (Math.random() < 0.12) {
      p[0] = gauss() * 0.35;
      p[1] = gauss() * 0.2;
      p[2] = gauss() * 0.35;
    } else {
      const arm = Math.floor(Math.random() * 3);
      const r = Math.pow(Math.random(), 0.7) * 3.4;
      const a = (arm / 3) * TAU + r * 1.35 + gauss() * 0.18;
      p[0] = Math.cos(a) * r + gauss() * 0.08;
      p[1] = gauss() * 0.12 * (1 - r / 3.6);
      p[2] = Math.sin(a) * r + gauss() * 0.08;
    }
    // Tilt is applied in the shader, after the spin, so the disk never turns edge-on
  });

/** Scene 6: a rippling surface for projects in progress. */
export const waveShape: Gen = (n) => {
  const side = Math.ceil(Math.sqrt(n));
  return fill(n, (i, p) => {
    const gx = (i % side) / (side - 1);
    const gz = Math.floor(i / side) / (side - 1);
    const x = (gx - 0.5) * 7;
    const z = (gz - 0.5) * 7;
    p[0] = x;
    p[1] = Math.sin(x * 1.1) * Math.cos(z * 0.9) * 0.55;
    p[2] = z;
  });
};

/** Scene 7: a torus knot, a nod to loops in code, for the terminal. */
export const knotShape: Gen = (n) =>
  fill(n, (_, p) => {
    const t = rand(0, TAU);
    const P = 2;
    const Q = 3;
    const R = 1.75;
    const r = 0.62;
    const cx = (R + r * Math.cos(Q * t)) * Math.cos(P * t);
    const cy = (R + r * Math.cos(Q * t)) * Math.sin(P * t);
    const cz = r * Math.sin(Q * t);
    const tube = 0.18;
    p[0] = cx + gauss() * tube * 0.5;
    p[1] = cy + gauss() * tube * 0.5;
    p[2] = cz + gauss() * tube * 0.5;
  });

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
