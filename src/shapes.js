// Point-cloud generators. Every generator returns a Float32Array of N*3 positions,
// roughly centred on the origin and about 3 world units tall.

const TAU = Math.PI * 2;
const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

// pick from weighted samplers until N points are filled
function fromSamplers(N, samplers) {
  const out = new Float32Array(N * 3);
  const total = samplers.reduce((s, x) => s + x.w, 0);
  for (let i = 0; i < N; i++) {
    let r = Math.random() * total, k = 0;
    while (r > samplers[k].w && k < samplers.length - 1) { r -= samplers[k].w; k++; }
    const p = samplers[k].f();
    out[i * 3] = p[0]; out[i * 3 + 1] = p[1]; out[i * 3 + 2] = p[2];
  }
  return out;
}

const segment = (a, b, thick = 0.04) => () => {
  const t = Math.random();
  return [a[0] + (b[0] - a[0]) * t + gauss() * thick, a[1] + (b[1] - a[1]) * t + gauss() * thick, a[2] + (b[2] - a[2]) * t + gauss() * thick];
};
const torus = (cx, cy, cz, R, r, a0 = 0, a1 = TAU, axis = "z") => () => {
  const u = rnd(a0, a1), v = rnd(0, TAU);
  const x = (R + r * Math.cos(v)) * Math.cos(u), y = (R + r * Math.cos(v)) * Math.sin(u), z = r * Math.sin(v);
  return axis === "z" ? [cx + x, cy + y, cz + z] : [cx + x, cy + z, cz + y];
};
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);

// ---------- text (one or more centred lines, extruded into a few depth layers) ----------
export function textShape(N, lines, worldWidth, wide = true) {
  if (typeof lines === "string") lines = [lines];
  const fs = 220, lh = fs * 0.92;
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  const font = `800 ${fs}px 'Archivo Variable'`;
  const setFont = () => { ctx.font = font; try { ctx.fontStretch = wide ? "ultra-expanded" : "normal"; } catch (e) {} };
  setFont();
  const w = Math.ceil(Math.max(...lines.map(l => ctx.measureText(l).width))) + 40;
  const h = Math.ceil(lh * lines.length + 80);
  c.width = w; c.height = h;
  setFont();
  ctx.fillStyle = "#fff"; ctx.textBaseline = "middle"; ctx.textAlign = "center";
  lines.forEach((l, i) => ctx.fillText(l, w / 2, 40 + lh * (i + 0.5) + 8));
  const data = ctx.getImageData(0, 0, w, h).data;
  const pts = [], edge = [];
  const A = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? 0 : data[(y * w + x) * 4 + 3];
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (A(x, y) > 140) {
    pts.push(x, y);
    if (A(x + 4, y) < 140 || A(x - 4, y) < 140 || A(x, y + 4) < 140 || A(x, y - 4) < 140) edge.push(x, y);
  }
  const scale = worldWidth / w;
  const out = new Float32Array(N * 3);
  const count = pts.length / 2, ecount = edge.length / 2;
  for (let i = 0; i < N; i++) {
    // a third of the particles outline the letters so the shapes read crisply
    const useEdge = Math.random() < 0.46 && ecount;
    const k = (Math.random() * (useEdge ? ecount : count)) | 0;
    const src = useEdge ? edge : pts;
    out[i * 3] = (src[k * 2] - w / 2 + rnd(-0.6, 0.6)) * scale;
    out[i * 3 + 1] = -(src[k * 2 + 1] - h / 2 + rnd(-0.6, 0.6)) * scale;
    out[i * 3 + 2] = useEdge ? rnd(-0.07, 0.07) : (Math.random() < 0.5 ? -0.07 : 0.07) * rnd(0.5, 1);
  }
  return out;
}

// ---------- galaxy: spiral arms for the about-me statement ----------
export function galaxy(N) {
  return fromSamplers(N, [
    { w: 5, f: () => { const arm = (Math.random() * 3) | 0, r = Math.pow(Math.random(), 0.7) * 3.1, a = r * 1.35 + arm * TAU / 3 + gauss() * 0.28 / (r + 0.4); return [Math.cos(a) * r, gauss() * 0.12 * (3.3 - r) / 3, Math.sin(a) * r]; } },
    { w: 1.2, f: () => { const r = Math.abs(gauss()) * 0.55; const a = rnd(0, TAU), u = rnd(-1, 1); return [Math.cos(a) * r, u * r * 0.5, Math.sin(a) * r]; } },
    { w: 0.6, f: () => [gauss() * 4, gauss() * 1.2, gauss() * 4] }
  ]);
}

// ---------- AI agents: a small neural network ----------
export function network(N) {
  const layers = [3, 5, 5, 2];
  const nodes = [];
  layers.forEach((n, li) => { for (let k = 0; k < n; k++) nodes.push({ li, p: [(li - 1.5) * 1.25, (k - (n - 1) / 2) * 0.62, Math.sin(li * 2 + k) * 0.35] }); });
  const samplers = [];
  nodes.forEach(nd => samplers.push({ w: 1.6, f: () => { const u = rnd(-1, 1), t = rnd(0, TAU), s = Math.sqrt(1 - u * u), r = 0.13 * Math.cbrt(Math.random()); return [nd.p[0] + r * s * Math.cos(t), nd.p[1] + r * u, nd.p[2] + r * s * Math.sin(t)]; } }));
  nodes.forEach(a => nodes.forEach(b => { if (b.li === a.li + 1) samplers.push({ w: len(a.p, b.p) * 0.42, f: segment(a.p, b.p, 0.012) }); }));
  return fromSamplers(N, samplers);
}

// ---------- nebula: a loose shell for the statement section ----------
export function nebula(N) {
  return fromSamplers(N, [
    { w: 3, f: () => { const u = rnd(-1, 1), t = rnd(0, TAU), s = Math.sqrt(1 - u * u), r = 1.9 + gauss() * 0.22; return [r * s * Math.cos(t) * 1.25, r * u * 0.85, r * s * Math.sin(t)]; } },
    { w: 0.6, f: () => [gauss() * 3.5, gauss() * 1.8, gauss() * 1.5] }
  ]);
}

// ---------- LEBMS: electric kick-scooter ----------
export function scooter(N) {
  const rw = [-1.45, -0.95, 0], fw = [1.3, -0.95, 0];
  const deckA = [-1.2, -0.62, 0], deckB = [0.95, -0.62, 0];
  const stemA = [1.12, -0.7, 0], stemB = [0.82, 1.35, 0];
  const barA = [0.82, 1.35, -0.6], barB = [0.82, 1.35, 0.6];
  const bolt = [[-0.35, 0.75, 0], [-0.62, 0.15, 0], [-0.3, 0.2, 0], [-0.55, -0.35, 0]];
  return fromSamplers(N, [
    { w: 3.2, f: torus(rw[0], rw[1], 0, 0.5, 0.07) },
    { w: 3.2, f: torus(fw[0], fw[1], 0, 0.5, 0.07) },
    { w: 0.8, f: torus(rw[0], rw[1], 0, 0.12, 0.05) },
    { w: 0.8, f: torus(fw[0], fw[1], 0, 0.12, 0.05) },
    { w: 2.6, f: () => [rnd(deckA[0], deckB[0]), rnd(-0.7, -0.56), rnd(-0.2, 0.2)] },
    { w: 2.2, f: segment(stemA, stemB, 0.045) },
    { w: 1.2, f: segment(barA, barB, 0.04) },
    { w: 0.6, f: segment([1.12, -0.7, 0], fw, 0.04) },
    { w: 0.6, f: segment(deckA, rw, 0.04) },
    { w: 0.5, f: segment(bolt[0], bolt[1], 0.03) },
    { w: 0.35, f: segment(bolt[1], bolt[2], 0.03) },
    { w: 0.5, f: segment(bolt[2], bolt[3], 0.03) }
  ]);
}

// ---------- Chai Adda: cup, saucer and steam ----------
export function chaiCup(N) {
  const yo = -0.35;
  const side = () => { const y = rnd(-1, 0.5), t = (y + 1) / 1.5, r = 0.62 + t * 0.25, a = rnd(0, TAU); return [r * Math.cos(a), y + yo, r * Math.sin(a)]; };
  const rim = torus(0, 0.5 + yo, 0, 0.87, 0.035, 0, TAU, "y");
  const tea = () => { const r = 0.8 * Math.sqrt(Math.random()), a = rnd(0, TAU); return [r * Math.cos(a), 0.36 + yo, r * Math.sin(a)]; };
  const handle = () => { const u = rnd(-1.6, 1.6), v = rnd(0, TAU), R = 0.32, r = 0.065; return [0.9 + (R + r * Math.cos(v)) * Math.cos(u), -0.25 + yo + (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)]; };
  const saucer = () => { const r = 1.45 * Math.sqrt(Math.random()), a = rnd(0, TAU); return [r * Math.cos(a), -1.05 + yo + (r / 1.45) ** 2 * 0.14, r * Math.sin(a)]; };
  const steam = k => () => { const y = rnd(0.7, 2.15), ph = k * 2.1; return [(k - 1) * 0.32 + Math.sin(y * 4.2 + ph) * 0.13 * (y - 0.4), y + yo, Math.cos(y * 3 + ph) * 0.08 + gauss() * 0.03]; };
  return fromSamplers(N, [
    { w: 5, f: side }, { w: 1, f: rim }, { w: 1.4, f: tea }, { w: 1.3, f: handle }, { w: 2.6, f: saucer },
    { w: 0.55, f: steam(0) }, { w: 0.55, f: steam(1) }, { w: 0.55, f: steam(2) }
  ]);
}

// ---------- AVA: heart with an ECG trace ----------
export function heart(N) {
  const s = 1.55 / 17;
  const fill = () => {
    const t = rnd(0, TAU), k = Math.sqrt(Math.random());
    const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const puff = Math.sqrt(Math.max(0, 1 - k * k)) * 0.55;
    return [x * s * k, y * s * k + 0.15, (Math.random() < 0.5 ? -1 : 1) * puff * rnd(0.85, 1)];
  };
  const ecg = x => {
    const p = ((x + 3.2) % 1.6) - 0.8;
    if (p > -0.12 && p < -0.04) return (p + 0.12) * 4;
    if (p >= -0.04 && p < 0.02) return 0.32 - (p + 0.04) * 22;
    if (p >= 0.02 && p < 0.08) return -1 + (p - 0.02) * 18;
    if (p > 0.22 && p < 0.42) return Math.sin((p - 0.22) / 0.2 * Math.PI) * 0.18;
    return 0;
  };
  const line = () => { const x = rnd(-2.5, 2.5); return [x, -0.25 + ecg(x) * 0.7 + gauss() * 0.02, 0.6]; };
  return fromSamplers(N, [{ w: 7, f: fill }, { w: 1.6, f: line }]);
}

// ---------- RevFlow: a fanned stack of invoices ----------
export function invoices(N) {
  const W = 1.55, H = 2.1;
  const sheets = [
    { rot: -0.2, dx: -0.75, dz: -0.5 },
    { rot: 0.06, dx: 0, dz: 0 },
    { rot: 0.24, dx: 0.8, dz: 0.5 }
  ];
  const rows = Array.from({ length: 11 }, (_, i) => ({ y: H / 2 - 0.35 - i * 0.15, w: i === 0 ? 0.5 : i === 1 ? 0.8 : rnd(0.45, 1.15) }));
  const place = (sh, x, y) => { const c = Math.cos(sh.rot), s = Math.sin(sh.rot); return [x * c - y * s + sh.dx, x * s + y * c, sh.dz + gauss() * 0.015]; };
  const samplers = [];
  sheets.forEach((sh, i) => {
    const front = i === 2;
    samplers.push({ w: front ? 2 : 1.2, f: () => { const t = rnd(0, 2 * (W + H)); let x, y; if (t < W) { x = t - W / 2; y = H / 2; } else if (t < W + H) { x = W / 2; y = H / 2 - (t - W); } else if (t < 2 * W + H) { x = W / 2 - (t - W - H); y = -H / 2; } else { x = -W / 2; y = -H / 2 + (t - 2 * W - H); } return place(sh, x, y); } });
    samplers.push({ w: front ? 4 : 1.6, f: () => { const r = rows[(Math.random() * rows.length) | 0]; return place(sh, -W / 2 + 0.2 + Math.random() * r.w, r.y + gauss() * 0.012); } });
    if (front) samplers.push({ w: 0.9, f: () => { const a = rnd(0, TAU), R = 0.26 + gauss() * 0.01; return place(sh, 0.35 + Math.cos(a) * R, -0.62 + Math.sin(a) * R); } });
    if (front) samplers.push({ w: 0.4, f: () => { const t = Math.random(); const pts = t < 0.4 ? [0.22 + t * 0.25, -0.62 - t * 0.25] : [0.32 + (t - 0.4) * 0.45, -0.72 + (t - 0.4) * 0.6]; return place(sh, pts[0], pts[1]); } });
  });
  return fromSamplers(N, samplers);
}

// ---------- LinguaLink: globe with orbiting rings ----------
export function globe(N) {
  const R = 1.45;
  const onSphere = (lat, lon) => [R * Math.cos(lat) * Math.cos(lon), R * Math.sin(lat), R * Math.cos(lat) * Math.sin(lon)];
  return fromSamplers(N, [
    { w: 3, f: () => { const lat = (Math.round(rnd(-3, 3)) * 25) * Math.PI / 180; return onSphere(lat + gauss() * 0.008, rnd(0, TAU)); } },
    { w: 3, f: () => { const lon = Math.round(rnd(0, 11)) * 30 * Math.PI / 180; return onSphere(rnd(-Math.PI / 2, Math.PI / 2), lon + gauss() * 0.008); } },
    { w: 1.2, f: () => { const u = rnd(-1, 1), t = rnd(0, TAU), s = Math.sqrt(1 - u * u); return [R * s * Math.cos(t), R * u, R * s * Math.sin(t)]; } },
    { w: 1.3, f: () => { const a = rnd(0, TAU), r = 2.05 + gauss() * 0.02; const x = r * Math.cos(a), z = r * Math.sin(a); return [x, z * 0.35 + x * 0.12, z * 0.94]; } },
    { w: 1.0, f: () => { const a = rnd(0, TAU), r = 2.35 + gauss() * 0.02; const x = r * Math.cos(a), z = r * Math.sin(a); return [x * 0.95, -z * 0.45 - x * 0.1, z * 0.9]; } }
  ]);
}

// ---------- ChurnGuard: wireframe bar chart, risk falling off ----------
export function bars(N) {
  const cols = 7, gap = 0.62, bw = 0.4, d = 0.4, base = -1.35;
  const heights = [2.7, 2.35, 1.95, 1.6, 1.15, 0.85, 0.55];
  const samplers = [];
  heights.forEach((h, i) => {
    const cx = (i - (cols - 1) / 2) * gap;
    const x0 = cx - bw / 2, x1 = cx + bw / 2, y0 = base, y1 = base + h, z0 = -d / 2, z1 = d / 2;
    const edges = [
      [[x0, y0, z0], [x1, y0, z0]], [[x0, y1, z0], [x1, y1, z0]], [[x0, y0, z1], [x1, y0, z1]], [[x0, y1, z1], [x1, y1, z1]],
      [[x0, y0, z0], [x0, y1, z0]], [[x1, y0, z0], [x1, y1, z0]], [[x0, y0, z1], [x0, y1, z1]], [[x1, y0, z1], [x1, y1, z1]],
      [[x0, y0, z0], [x0, y0, z1]], [[x1, y0, z0], [x1, y0, z1]], [[x0, y1, z0], [x0, y1, z1]], [[x1, y1, z0], [x1, y1, z1]]
    ];
    edges.forEach(([a, b]) => samplers.push({ w: len(a, b), f: segment(a, b, 0.012) }));
    samplers.push({ w: 0.5, f: () => [rnd(x0, x1), y1, rnd(z0, z1)] });
    samplers.push({ w: h * 0.25, f: () => [rnd(x0, x1), rnd(y0, y1), z1] });
  });
  samplers.push({ w: 2.2, f: () => { const t = Math.random(); const x = -2.2 + t * 4.4; const i = Math.min(cols - 1, Math.max(0, Math.round((x / gap) + (cols - 1) / 2))); return [x, base + heights[i] + 0.35 + Math.sin(t * 20) * 0.02, 0]; } });
  samplers.push({ w: 1.4, f: () => [rnd(-2.3, 2.3), base, rnd(-0.5, 0.5) * 0.02] });
  return fromSamplers(N, samplers);
}

// ---------- wave field for the "more work" list ----------
export function wave(N) {
  const out = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const x = rnd(-4.5, 4.5), z = rnd(-3, 1.5);
    out[i * 3] = x; out[i * 3 + 2] = z;
    out[i * 3 + 1] = -1.1 + Math.sin(x * 1.3) * 0.25 + Math.cos(z * 1.7 + x * 0.4) * 0.2;
  }
  return out;
}

// ---------- Lithience: a lithium-ion battery pack of cylindrical cells ----------
export function battery(N) {
  const cols = 4, rows = 3, r = 0.3, h = 1.4, gap = 0.7;
  const samplers = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const cx = (i - (cols - 1) / 2) * gap, cz = (j - (rows - 1) / 2) * gap;
    samplers.push({ w: 2, f: () => { const a = rnd(0, TAU), y = rnd(-h / 2, h / 2); return [cx + Math.cos(a) * r, y - 0.2, cz + Math.sin(a) * r]; } });
    samplers.push({ w: 0.5, f: () => { const a = rnd(0, TAU); return [cx + Math.cos(a) * r, h / 2 - 0.2, cz + Math.sin(a) * r]; } });
    samplers.push({ w: 0.25, f: () => { const a = rnd(0, TAU), rr = 0.1 * Math.sqrt(Math.random()); return [cx + Math.cos(a) * rr, h / 2 - 0.12, cz + Math.sin(a) * rr]; } });
  }
  // nickel strips across the tops
  for (let j = 0; j < rows; j++) { const cz = (j - (rows - 1) / 2) * gap; samplers.push({ w: 1.2, f: segment([-1.4, h / 2 - 0.16, cz], [1.4, h / 2 - 0.16, cz], 0.03) }); }
  // a lightning bolt floating above
  const b = [[0.15, 1.95, 0], [-0.3, 1.2, 0], [0.05, 1.22, 0], [-0.25, 0.6, 0]];
  const cellCount = samplers.length;
  samplers.push({ w: 0.7, f: segment(b[0], b[1], 0.035) }, { w: 0.35, f: segment(b[1], b[2], 0.035) }, { w: 0.7, f: segment(b[2], b[3], 0.035) });
  // tip the pack towards the viewer so the cell tops show
  const tip = 0.55, c = Math.cos(tip), sn = Math.sin(tip);
  return fromSamplers(N, samplers.map((sm, i) => i < cellCount ? { w: sm.w, f: () => { const [x, y, z] = sm.f(); return [x, y * c - z * sn, y * sn + z * c]; } } : sm));
}

// ---------- a long flowing ribbon for the timeline ----------
export function ribbon(N) {
  const out = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const x = rnd(-12, 12), v = rnd(-1, 1), strand = Math.random() < 0.5 ? 0 : Math.PI;
    const a = x * 0.55 + strand;
    out[i * 3] = x;
    out[i * 3 + 1] = Math.sin(a) * 0.55 + v * 0.18 - 1.6 + gauss() * 0.03;
    out[i * 3 + 2] = Math.cos(a) * 0.55 + gauss() * 0.03;
  }
  return out;
}

// ---------- RISC-V: a processor chip with pins on every side ----------
export function chip(N) {
  const s = 1.05, d = 0.45, samplers = [];
  samplers.push({ w: 2.2, f: () => [rnd(-s, s), rnd(-s, s), gauss() * 0.04] });
  const sq = (h, w) => [[-h, -h], [h, -h], [h, h], [-h, h]].forEach((a, i, arr) => { const b = arr[(i + 1) % 4]; samplers.push({ w, f: segment([a[0], a[1], 0.05], [b[0], b[1], 0.05], 0.025) }); });
  sq(s, 0.9); sq(d, 0.7);
  for (let k = 0; k < 6; k++) {
    const t = -s + (k + 0.5) * (2 * s / 6);
    samplers.push(
      { w: 0.22, f: segment([t, s, 0], [t, s + 0.45, 0], 0.03) }, { w: 0.22, f: segment([t, -s, 0], [t, -s - 0.45, 0], 0.03) },
      { w: 0.22, f: segment([s, t, 0], [s + 0.45, t, 0], 0.03) }, { w: 0.22, f: segment([-s, t, 0], [-s - 0.45, t, 0], 0.03) });
  }
  const tilt = 0.6, c = Math.cos(tilt), sn = Math.sin(tilt);
  return fromSamplers(N, samplers.map(sm => ({ w: sm.w, f: () => { const [x, y, z] = sm.f(); return [x, y * c - z * sn, y * sn + z * c]; } })));
}

// ---------- Wi-Fi location: signal arcs over a dot ----------
export function wifi(N) {
  const cy = -0.95, a0 = Math.PI * 0.22, a1 = Math.PI * 0.78;
  return fromSamplers(N, [
    { w: 0.8, f: () => { const a = rnd(0, TAU), r = 0.17 * Math.sqrt(Math.random()); return [Math.cos(a) * r, cy + Math.sin(a) * r, gauss() * 0.06]; } },
    { w: 1, f: torus(0, cy, 0, 0.7, 0.07, a0, a1) },
    { w: 1.5, f: torus(0, cy, 0, 1.3, 0.07, a0, a1) },
    { w: 2, f: torus(0, cy, 0, 1.9, 0.07, a0, a1) },
    { w: 0.6, f: () => [rnd(-2.2, 2.2), rnd(-1.4, 1.4), rnd(-0.6, 0.6)] }
  ]);
}
