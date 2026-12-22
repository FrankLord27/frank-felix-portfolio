/*
 * Red del inicio (portafolio Frank Felix).
 * Función pura: frame(p, W, H, opts) -> lo que se dibuja en ese momento.
 * La misma función la usa el navegador y el script de capturas, así que
 * las capturas muestran exactamente lo que el código dibuja.
 */


type Stage = "b" | "v" | "g";
type Label = { name: string; sub: string; side?: "l" | "r"; dy?: number };
type PathDef = [number, number, number, Stage, Label?];
type WNode = { x: number; y: number; z: number; kind: string; stage?: Stage; label?: Label };
type Pt = { x: number; y: number; k: number; z: number };
type Attrs = Record<string, string | number>;
export type Desc = [string, Attrs, (Desc[] | string)?];
export type FrameOpts = { time?: number; mouseX?: number; mouseY?: number };
type Phases = { a: number; t: number; b: number; travel: number };
type Cam = { look: { x: number; y: number; z: number }; scale: number; screen: { x: number; y: number }; yaw: number; pitch: number; roll: number; imp: { x: number; y: number; z: number; seg: number; f: number } };
export type Frame = { defs: Desc[]; els: Desc[]; textOpacity: number; photo: { x: number; y: number; size: number; dock: number }; phases: Phases };

export const C = {
  blue: "#3ea6ff",
  violet: "#9a86ff",
  green: "#3fe07a",
  amber: "#f2b13a",
  greyFill: "#262b33",
  greyStroke: "#3b414b",
  edge: "#2a3039",
  dead: "#3f4550",
  bgNode: "#0a0d12",
};
const STAGE: Record<Stage, string> = { b: C.blue, v: C.violet, g: C.green };

/* ---- La red: coordenadas a mano, inspiradas en el banner ---- */
const PATH: PathDef[] = [
  // x, y, z, etapa, etiqueta
  [40, 640, 0, "b", { name: "2021", sub: "El punto de partida." }],
  [150, 585, 20, "b"],
  [255, 540, -15, "b"],
  [335, 465, 25, "b"],
  [420, 385, -10, "v", { name: "Plexi POS", sub: "Punto de venta · en desarrollo", side: "l", dy: -10 }],
  [505, 435, 30, "v", { name: "QuialGo", sub: "Dos apps móviles · en desarrollo", side: "r", dy: 14 }],
  [610, 355, -20, "g", { name: "ai-lordkit", sub: "Código abierto", side: "l", dy: -16 }],
  [695, 355, 15, "g"],
  [735, 285, -10, "g", { name: "Generador de usuarios", sub: "En uso en un colegio", side: "l", dy: -12 }],
  [795, 285, 20, "g"],
  [845, 215, -5, "g"],
  [905, 135, 0, "g", { name: "Hoy", sub: "Lo que construyo ahora." }],
];

// rama secundaria encendida (como la rama violeta del banner)
const BRANCH: PathDef = [440, 270, -30, "b"];

const GREY: [number, number][] = [
  [205, 470], [305, 650], [390, 560], [300, 360], [365, 300], [520, 235],
  [560, 320], [585, 215], [640, 455], [575, 520], [520, 565], [690, 440],
  [735, 500], [790, 470], [840, 430], [760, 360], [915, 330], [930, 250],
  [330, 700], [455, 545], [680, 565], [110, 690],
];
const DEAD: [number, number][] = [[1000, 255], [990, 385], [930, 520], [780, 575], [700, 630], [395, 230]];
const HINT: [number, number][] = [[690, 170], [970, 470], [560, 630], [150, 470]];

// aristas grises: índices con prefijo P (camino), B (rama), g, d, h
const GREY_EDGES: [string, string][] = [
  ["P2", "g0"], ["g0", "g3"], ["g3", "g4"], ["g4", "B"], ["B", "g5"], ["g5", "g7"],
  ["g5", "g6"], ["g6", "P6"], ["P3", "g2"], ["g2", "g1"], ["g1", "g18"], ["P5", "g19"],
  ["g19", "g10"], ["P5", "g9"], ["g9", "g8"], ["g8", "P6"], ["g8", "g11"], ["g11", "g12"],
  ["g12", "g20"], ["g11", "g13"], ["g13", "g14"], ["g15", "P7"], ["P9", "g15"],
  ["P10", "g16"], ["P10", "g17"], ["P0", "g21"], ["g7", "d5"], ["g2", "P4"],
];
const DASH_EDGES: [string, string][] = [
  ["g7", "h0"], ["g14", "h1"], ["g10", "h2"], ["g0", "h3"],
  ["g17", "d0"], ["g16", "d1"], ["g14", "d2"], ["g12", "d3"], ["g20", "d4"],
];

// profundidad estable (pseudoaleatoria con semilla) para los grises
function seeded(i: number) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const YS = 1.3; // estira la red en vertical para que suba en diagonal como el banner
const sy = (y: number) => 120 + (y - 120) * YS;
function buildWorld() {
  const nodes: Record<string, WNode> = {};
  PATH.forEach((n, i) => (nodes["P" + i] = { x: n[0], y: sy(n[1]), z: n[2], kind: "path", stage: n[3], label: n[4] }));
  nodes.B = { x: BRANCH[0], y: sy(BRANCH[1]), z: BRANCH[2], kind: "branch", stage: "b" };
  GREY.forEach((n, i) => (nodes["g" + i] = { x: n[0], y: sy(n[1]), z: (seeded(i) - 0.5) * 220, kind: "grey" }));
  DEAD.forEach((n, i) => (nodes["d" + i] = { x: n[0], y: sy(n[1]), z: (seeded(i + 40) - 0.5) * 200, kind: "dead" }));
  HINT.forEach((n, i) => (nodes["h" + i] = { x: n[0], y: sy(n[1]), z: (seeded(i + 80) - 0.5) * 160, kind: "hint" }));
  // largo acumulado del camino (para que el impulso avance a ritmo parejo)
  const tPath: number[] = [0];
  let total = 0;
  for (let i = 1; i < PATH.length; i++) {
    total += Math.hypot(PATH[i][0] - PATH[i - 1][0], (PATH[i][1] - PATH[i - 1][1]) * YS);
    tPath.push(total);
  }
  tPath.forEach((v, i) => (tPath[i] = v / total));
  return { nodes, tPath };
}
const WORLD = buildWorld();
const BBOX = { x0: 40, x1: 1000, y0: 120, y1: 120 + 580 * 1.3 };
const CENTER = { x: (BBOX.x0 + BBOX.x1) / 2, y: (BBOX.y0 + BBOX.y1) / 2 };

/* ---- utilidades ---- */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const r1 = (v: number) => Math.round(v * 10) / 10;

export function isMobile(W: number) {
  return W < 900;
}

/* Zona de la pantalla donde vive la red cuando estás arriba del todo */
function restRegion(W: number, H: number) {
  if (isMobile(W)) return { x: W * 0.07, y: H * 0.38, w: W * 0.86, h: H * 0.32 };
  return { x: W * 0.49, y: H * 0.11, w: W * 0.39, h: H * 0.81 };
}

/* Momentos del recorrido según p (0 arriba, 1 al terminar el inicio) */
export function phases(p: number): Phases {
  const a = smooth(0.04, 0.2, p); // el texto se va y la cámara entra
  const t = smooth(0.16, 0.86, p); // el impulso avanza de 2021 a hoy
  const b = smooth(0.84, 0.98, p); // la cámara se aleja y se ve todo encendido
  return { a, t, b, travel: a * (1 - b) };
}

/* Posición del impulso sobre el camino (coordenadas del mundo) */
function pointOnPath(t: number) {
  const tp = WORLD.tPath;
  let i = 1;
  while (i < tp.length - 1 && tp[i] < t) i++;
  const f = clamp((t - tp[i - 1]) / (tp[i] - tp[i - 1]));
  const A = WORLD.nodes["P" + (i - 1)], B = WORLD.nodes["P" + i];
  return { x: lerp(A.x, B.x, f), y: lerp(A.y, B.y, f), z: lerp(A.z, B.z, f), seg: i - 1, f };
}

function camera(p: number, W: number, H: number, opts: FrameOpts): Cam {
  const { a, t, b } = phases(p);
  const R = restRegion(W, H);
  const bw = BBOX.x1 - BBOX.x0, bh = BBOX.y1 - BBOX.y0;
  const s0 = Math.min(R.w / bw, R.h / bh);
  const c0 = { x: R.x + R.w / 2, y: R.y + R.h / 2 };
  // vista final: toda la red centrada
  const s2 = Math.min((W * (isMobile(W) ? 0.82 : 0.74)) / bw, (H * 0.66) / bh);
  const c2 = { x: W / 2, y: H * 0.54 };
  // durante el viaje la cámara sigue al impulso, más cerca
  const imp = pointOnPath(t);
  const sT = s0 * (isMobile(W) ? 2.1 : 1.9);
  const travel = a * (1 - b);
  const look = {
    x: lerp(CENTER.x, lerp(CENTER.x, imp.x, 0.85), travel),
    y: lerp(CENTER.y, lerp(CENTER.y, imp.y, 0.85), travel),
    z: lerp(0, imp.z, travel),
  };
  const scale = b > 0 ? lerp(lerp(s0, sT, a), s2, b) : lerp(s0, sT, a);
  const screen = {
    x: lerp(lerp(c0.x, W / 2, a), c2.x, b),
    y: lerp(lerp(c0.y, H / 2, a), c2.y, b),
  };
  const mx = opts.mouseX || 0, my = opts.mouseY || 0;
  const yaw = travel * (-0.42 + 0.84 * t) + mx * 0.1;
  const pitch = travel * 0.22 + my * 0.07;
  const roll = travel * 0.06 * Math.sin(t * Math.PI * 2);
  return { look, scale, screen, yaw, pitch, roll, imp };
}

function project(n: { x: number; y: number; z?: number }, cam: Cam): Pt {
  const f = 900;
  let x = n.x - cam.look.x, y = n.y - cam.look.y, z = (n.z || 0) - cam.look.z;
  const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  let x1 = x * cy - z * sy, z1 = x * sy + z * cy;
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  let y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
  const cr = Math.cos(cam.roll), sr = Math.sin(cam.roll);
  const x2 = x1 * cr - y1 * sr, y2 = x1 * sr + y1 * cr;
  const k = f / (f + z2);
  return { x: cam.screen.x + x2 * k * cam.scale, y: cam.screen.y + y2 * k * cam.scale, k, z: z2 };
}

/* ---- El cuadro ---- */
export function frame(p: number, W: number, H: number, opts: FrameOpts = {}): Frame {
  const time = opts.time || 0;
  const ph = phases(p);
  const cam = camera(p, W, H, opts);
  const mob = isMobile(W);
  // tamaño base de los nodos en pantalla (no crece del todo con el zoom)
  const unit = clamp(Math.sqrt(cam.scale) * (mob ? 1.5 : 1.55), 0.9, 2.4);
  const P: Record<string, Pt> = {};
  for (const id in WORLD.nodes) P[id] = project(WORLD.nodes[id], cam);
  const fog = (pp: Pt) => clamp(1.15 - pp.z / 260, 0.35, 1);

  const defs: Desc[] = [];
  const els: Desc[] = [];
  const tp = WORLD.tPath;
  // qué tan encendido está cada nodo del camino (1 = como el banner)
  const tImp = ph.t;
  const lit = (i: number) => lerp(1, smooth(tp[i] - 0.004, tp[i] + 0.01, tImp), ph.travel);

  // brillos reutilizables
  for (const [key, col] of Object.entries({ b: C.blue, v: C.violet, g: C.green, a: C.amber, w: "#ffffff" })) {
    defs.push(["radialGradient", { id: "glow-" + key }, [
      ["stop", { offset: "0%", "stop-color": col, "stop-opacity": key === "w" ? 0.9 : 0.55 }],
      ["stop", { offset: "45%", "stop-color": col, "stop-opacity": key === "w" ? 0.25 : 0.16 }],
      ["stop", { offset: "100%", "stop-color": col, "stop-opacity": 0 }],
    ]]);
  }

  /* aristas grises y punteadas */
  for (const [u, v] of GREY_EDGES) {
    const A = P[u], B = P[v];
    const o = 0.9 * Math.min(fog(A), fog(B));
    els.push(["line", { x1: r1(A.x), y1: r1(A.y), x2: r1(B.x), y2: r1(B.y), stroke: C.edge, "stroke-width": r1(1.3 * unit), opacity: r1(o * 10) / 10 }]);
    els.push(["circle", { cx: r1((A.x + B.x) / 2), cy: r1((A.y + B.y) / 2), r: r1(1.3 * unit), fill: "#3a404a", opacity: r1(o * 10) / 10 }]);
  }
  for (const [u, v] of DASH_EDGES) {
    const A = P[u], B = P[v];
    const isHint = v[0] === "h";
    els.push(["line", {
      x1: r1(A.x), y1: r1(A.y), x2: r1(B.x), y2: r1(B.y),
      stroke: isHint ? C.amber : C.edge, "stroke-width": r1(1.1 * unit),
      "stroke-dasharray": `${r1(3 * unit)} ${r1(4 * unit)}`,
      opacity: isHint ? 0.45 : 0.8,
    }]);
  }

  /* camino: base tenue + parte encendida + halo */
  const segs = PATH.length - 1;
  const segGrad = (i: number, A: Pt, B: Pt) => {
    const id = "seg-" + i;
    defs.push(["linearGradient", { id, gradientUnits: "userSpaceOnUse", x1: r1(A.x), y1: r1(A.y), x2: r1(B.x), y2: r1(B.y) }, [
      ["stop", { offset: "0%", "stop-color": STAGE[PATH[i][3]] }],
      ["stop", { offset: "100%", "stop-color": STAGE[PATH[i + 1][3]] }],
    ]]);
    return `url(#${id})`;
  };
  for (let i = 0; i < segs; i++) {
    const A = P["P" + i], B = P["P" + (i + 1)];
    const raw = clamp((tImp - tp[i]) / (tp[i + 1] - tp[i]));
    const frac = lerp(1, raw, ph.travel);
    const E = { x: lerp(A.x, B.x, frac), y: lerp(A.y, B.y, frac) };
    const g = segGrad(i, A, B);
    els.push(["line", { x1: r1(A.x), y1: r1(A.y), x2: r1(B.x), y2: r1(B.y), stroke: g, "stroke-width": r1(1.4 * unit), opacity: 0.28 }]);
    els.push(["line", { x1: r1(A.x), y1: r1(A.y), x2: r1(E.x), y2: r1(E.y), stroke: g, "stroke-width": r1(7 * unit), opacity: frac > 0 ? 0.12 : 0, "stroke-linecap": "round" }]);
    els.push(["line", { x1: r1(A.x), y1: r1(A.y), x2: r1(E.x), y2: r1(E.y), stroke: g, "stroke-width": r1(2.2 * unit), opacity: frac > 0 ? 0.95 : 0, "stroke-linecap": "round" }]);
    // puntito a mitad del tramo, como en el banner
    els.push(["circle", { cx: r1((A.x + B.x) / 2), cy: r1((A.y + B.y) / 2), r: r1(2 * unit), fill: STAGE[PATH[i + 1][3]], opacity: frac > 0.5 ? 0.9 : 0.25 }]);
  }
  // rama secundaria (violeta hacia un nodo azul)
  {
    const A = P.P4, B = P.B;
    const on = lerp(1, smooth(tp[4], tp[4] + 0.05, tImp), ph.travel);
    els.push(["line", { x1: r1(A.x), y1: r1(A.y), x2: r1(B.x), y2: r1(B.y), stroke: C.violet, "stroke-width": r1(1.6 * unit), opacity: r1((0.25 + 0.55 * on) * 100) / 100 }]);
  }

  /* nodos grises, sin salida y pistas */
  for (let i = 0; i < GREY.length; i++) {
    const n = P["g" + i], o = fog(n), r = 5.2 * unit * n.k;
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r + 1.6 * unit), fill: C.bgNode, opacity: o }]);
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r), fill: C.greyFill, stroke: C.greyStroke, "stroke-width": r1(1.2 * unit), opacity: o }]);
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 0.42), fill: "#5b626e", opacity: o }]);
  }
  for (let i = 0; i < DEAD.length; i++) {
    const n = P["d" + i], s = 4.2 * unit * n.k;
    els.push(["path", { d: `M${r1(n.x - s)} ${r1(n.y - s)}L${r1(n.x + s)} ${r1(n.y + s)}M${r1(n.x + s)} ${r1(n.y - s)}L${r1(n.x - s)} ${r1(n.y + s)}`, stroke: C.dead, "stroke-width": r1(1.5 * unit), opacity: fog(n) }]);
  }
  for (let i = 0; i < HINT.length; i++) {
    const n = P["h" + i], r = 8 * unit * n.k;
    const pulse = 0.75 + 0.25 * Math.sin(time * 1.6 + i * 1.7);
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 2.4), fill: "url(#glow-a)", opacity: r1(0.7 * pulse * 100) / 100 }]);
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r), fill: "none", stroke: C.amber, "stroke-width": r1(1.3 * unit), "stroke-dasharray": `${r1(4 * unit)} ${r1(3 * unit)}`, opacity: 0.85 }]);
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 0.38), fill: C.amber }]);
  }

  /* rama encendida: nodo azul */
  {
    const n = P.B, r = 7.5 * unit * n.k;
    const on = lerp(1, smooth(tp[4], tp[4] + 0.05, tImp), ph.travel);
    pathNode(els, n, r, "b", 0.3 + 0.7 * on, unit);
  }

  /* nodos del camino, con destello cuando el impulso los alcanza */
  const last = PATH.length - 1;
  for (let i = 0; i < PATH.length; i++) {
    const n = P["P" + i], st = PATH[i][3];
    const L = lit(i);
    const isEnd = i === 0 || i === last;
    const r = (isEnd ? 11 : 7.5) * unit * n.k;
    if (isEnd) {
      // aros como el origen y la meta del banner
      const pulse = (time * 0.35 + (i ? 0.5 : 0)) % 1;
      for (const m of [2.1, 3.4, 4.9]) {
        els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * m), fill: "none", stroke: STAGE[st], "stroke-width": r1(1 * unit), opacity: r1((0.05 + 0.13 * L) * 100) / 100 }]);
      }
      els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * (2 + pulse * 3.4)), fill: "none", stroke: STAGE[st], "stroke-width": r1(1.2 * unit), opacity: r1((1 - pulse) * 0.35 * L * 100) / 100 }]);
      els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 5.2), fill: `url(#glow-${st})`, opacity: r1((0.25 + 0.75 * L) * 100) / 100 }]);
    }
    // destello de encendido
    const flash = ph.travel * clamp((tImp - tp[i]) / 0.06);
    const fo = flash > 0 && flash < 1 ? (1 - flash) * 0.8 : 0;
    els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * (1.4 + flash * 3)), fill: "none", stroke: STAGE[st], "stroke-width": r1(1.5 * unit), opacity: r1(fo * 100) / 100 }]);
    pathNode(els, n, r, st, L, unit);
  }

  /* el impulso */
  {
    const show = ph.travel > 0.02 && tImp > 0.0005 && tImp < 0.999 ? ph.travel : 0;
    const imp = project(cam.imp, cam);
    const st = PATH[cam.imp.seg + (cam.imp.f > 0.5 ? 1 : 0)][3];
    els.push(["circle", { cx: r1(imp.x), cy: r1(imp.y), r: r1(26 * unit), fill: `url(#glow-${st})`, opacity: r1(show * 100) / 100 }]);
    els.push(["circle", { cx: r1(imp.x), cy: r1(imp.y), r: r1(9 * unit), fill: "url(#glow-w)", opacity: r1(show * 100) / 100 }]);
    els.push(["circle", { cx: r1(imp.x), cy: r1(imp.y), r: r1(2.6 * unit), fill: "#ffffff", opacity: r1(show * 100) / 100 }]);
  }

  /* etiquetas */
  const labels: Desc[] = [];
  for (let i = 0; i < PATH.length; i++) {
    const lab = PATH[i][4];
    if (!lab) continue;
    const n = P["P" + i], st = PATH[i][3];
    const isEnd = i === 0 || i === last;
    const reached = smooth(tp[i] - 0.004, tp[i] + 0.03, tImp);
    // origen y meta siempre visibles; proyectos aparecen cuando llega el impulso
    // en celular no hay espacio para todas: cada una se ve mientras el impulso pasa por ahí
    const passing = mob ? 1 - smooth(tp[i] + 0.1, tp[i] + 0.18, tImp) * 1 : 1;
    const o = isEnd ? 1 - ph.travel * (1 - reached) * 0.6 : reached * ph.a * (mob ? passing * (1 - ph.b) : 1);
    const fs = mob ? 12 : 13;
    const big = isEnd ? (mob ? 14 : 17) : fs + 1;
    const off = (isEnd ? 11 * 2.3 : 7.5 * 1.9) * unit * n.k + 8;
    // la meta tiene la foto a la izquierda: su texto va a la derecha y un poco arriba
    let x = n.x + off, y = n.y + (isEnd ? (i === 0 ? 20 : -6) : 4 + (lab.dy || 0));
    let anchor = "start";
    if (lab.side === "l") { x = n.x - off; anchor = "end"; }
    // ancho aproximado del texto: si no cabe en pantalla, la etiqueta cambia de lado
    const tw = Math.max(lab.name.length * big * 0.62, lab.sub.length * fs * 0.55);
    if (anchor === "start" && x + tw > W - 8) { x = n.x - off; y -= isEnd ? 26 : 0; anchor = "end"; }
    else if (anchor === "end" && x - tw < 8) { x = n.x + off; anchor = "start"; }
    const halo = { stroke: "#07090c", "stroke-width": 5, "stroke-linejoin": "round", "paint-order": "stroke" };
    labels.push(["text", { ...halo, x: r1(x), y: r1(y), fill: STAGE[st], "font-family": "Sora", "font-size": big, "font-weight": isEnd ? 400 : 500, "letter-spacing": isEnd ? 1.5 : 0.2, "text-anchor": anchor, opacity: r1(o * 100) / 100 }, lab.name]);
    labels.push(["text", { ...halo, x: r1(x), y: r1(y + big + 5), fill: "#a7aeb9", "font-family": "Manrope", "font-size": fs, "font-weight": 400, "text-anchor": anchor, opacity: r1(o * 100) / 100 }, lab.sub]);
  }
  els.push(...labels);

  /* foto: en la meta arriba del todo; se encoge hasta la barra al empezar a bajar */
  const goal = P["P" + last];
  const dock = smooth(0.02, 0.13, p);
  const startSize = (mob ? 46 : 60) * Math.max(1, unit * 0.8);
  const navSlot = { x: mob ? 34 : 48, y: 32, size: 34 };
  const photo = {
    x: lerp(goal.x, navSlot.x, dock),
    y: lerp(goal.y, navSlot.y, dock),
    size: lerp(startSize, navSlot.size, dock),
    dock,
  };
  // con la foto en la meta, el nodo verde de la meta se esconde debajo
  return {
    defs,
    els,
    textOpacity: 1 - smooth(0.03, 0.15, p),
    photo,
    phases: ph,
  };
}

function pathNode(els: Desc[], n: Pt, r: number, st: Stage, L: number, unit: number) {
  const col = STAGE[st];
  els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 3), fill: `url(#glow-${st})`, opacity: r1(L * 100) / 100 }]);
  els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r), fill: C.bgNode, stroke: col, "stroke-width": r1(1.6 * unit), "stroke-opacity": r1((0.35 + 0.65 * L) * 100) / 100 }]);
  els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 0.48), fill: col, opacity: r1((0.3 + 0.7 * L) * 100) / 100 }]);
  els.push(["circle", { cx: r1(n.x), cy: r1(n.y), r: r1(r * 0.2), fill: "#ffffff", opacity: r1(0.85 * L * 100) / 100 }]);
}

/* Para el script de capturas: el cuadro como texto SVG */
export function toSVG(fr: Frame, W: number, H: number, bg?: string | null) {
  const esc = (s: unknown) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const attrs = (o: Attrs) => Object.entries(o).map(([k, v]) => `${k}="${esc(v)}"`).join(" ");
  const node = ([tag, a, kids]: Desc): string =>
    Array.isArray(kids)
      ? `<${tag} ${attrs(a)}>${kids.map(node).join("")}</${tag}>`
      : kids != null
      ? `<${tag} ${attrs(a)}>${esc(kids)}</${tag}>`
      : `<${tag} ${attrs(a)}/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ""}<defs>${fr.defs.map(node).join("")}</defs>${fr.els.map(node).join("")}</svg>`;
}
