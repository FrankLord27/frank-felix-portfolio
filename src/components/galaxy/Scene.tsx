"use client";

import { Html } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { identity } from "@/lib/portfolio";

/** Lee un color del bloque de tokens (:root) para que la escena use los mismos colores que el CSS. */
function token(name: string, fallbackVar = "--text") {
  const css = getComputedStyle(document.documentElement);
  return new THREE.Color((css.getPropertyValue(name) || css.getPropertyValue(fallbackVar)).trim());
}

/** Aleatorio con semilla: la galaxia sale igual en cada visita. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const GALAXY_RADIUS = 60;
const ARMS = 3;
const SPIN = 1.4;
const NODES = 70;
const LINKS_PER_NODE = 2;
/** Puntos de control del camino: una curva suave que sube de 2021 (abajo, cerca) a hoy (arriba, al fondo). */
const PATH: [number, number, number][] = [
  [-8, -3, 6],
  [-4, -1.6, 1],
  [0, -0.4, -4],
  [4, 0.9, -9],
  [8, 2.4, -14],
];
/** Hitos de la línea de tiempo: solo lo que se sabe de su historia, sin fechas inventadas. */
const MILESTONES: { t: number; when: string; what: string; tone: "--blue" | "--violet" | "--green" }[] = [
  { t: 0, when: "2021", what: "Empiezo como desarrollador independiente, todo a mano", tone: "--blue" },
  { t: 0.3, when: "Agosto 2025", what: "Técnico de IT en un colegio", tone: "--blue" },
  { t: 0.55, when: "Herramientas propias", what: "ai-lordkit, código abierto", tone: "--violet" },
  { t: 0.8, when: "Productos completos", what: "Plexi POS y QuialGo", tone: "--violet" },
  { t: 1, when: "Hoy", what: "Lo que construyo ahora", tone: "--green" },
];
const TUBE_SEGMENTS = 400;
const TUBE_RADIAL = 8;
const TUBE_RADIUS = 0.045;
/** Distancia de la cámara detrás del impulso cuando ya va dentro de la red. */
const CHASE = 4.2;
const FOLLOW_RATE = 4;
const IDLE_SPIN = 0.012;

export type Progress = MutableRefObject<number>;

function Galaxy({ count, reduced }: { count: number; reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const r = rng(7);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const inner = token("--blue-soft");
    const outer = token("--violet");
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const rad = Math.pow(r(), 1.6) * GALAXY_RADIUS;
      const arm = ((i % ARMS) / ARMS) * Math.PI * 2;
      const ang = arm + rad * SPIN * 0.05;
      const spread = (r() - 0.5) * (2 + rad * 0.18);
      pos[i * 3] = Math.cos(ang) * rad + spread;
      pos[i * 3 + 1] = (r() - 0.5) * (1.5 + rad * 0.06);
      pos[i * 3 + 2] = Math.sin(ang) * rad + (r() - 0.5) * (2 + rad * 0.18);
      c.copy(inner).lerp(outer, rad / GALAXY_RADIUS);
      const dim = 0.35 + r() * 0.65;
      col[i * 3] = c.r * dim;
      col[i * 3 + 1] = c.g * dim;
      col[i * 3 + 2] = c.b * dim;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);

  useFrame((_, dt) => {
    if (!reduced && ref.current) ref.current.rotation.y += dt * IDLE_SPIN;
  });

  return (
    <points ref={ref} geometry={geo} position={[0, -14, -40]} rotation={[0.35, 0, 0.1]}>
      <pointsMaterial size={0.22} vertexColors transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

function Network({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const { nodes, lines } = useMemo(() => {
    const r = rng(21);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < NODES; i++) {
      const t = r();
      const base = curve.getPointAt(t);
      const off = new THREE.Vector3((r() - 0.5) * 14, (r() - 0.5) * 9, (r() - 0.5) * 9);
      // Deja un túnel libre alrededor del camino para que la línea de tiempo se lea limpia.
      if (off.length() < 2.2) off.setLength(2.2 + r() * 2);
      pts.push(base.add(off));
    }
    const seg: number[] = [];
    pts.forEach((a, i) => {
      pts
        .map((b, j) => ({ j, d: a.distanceTo(b) }))
        .filter((x) => x.j !== i)
        .sort((x, y) => x.d - y.d)
        .slice(0, LINKS_PER_NODE)
        .forEach(({ j }) => seg.push(a.x, a.y, a.z, pts[j].x, pts[j].y, pts[j].z));
    });
    const n = new THREE.BufferGeometry().setFromPoints(pts);
    const l = new THREE.BufferGeometry();
    l.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { nodes: n, lines: l };
  }, [curve]);
  const blue = useMemo(() => token("--blue"), []);
  const line = useMemo(() => token("--line"), []);
  return (
    <group>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={line.clone().lerp(blue, 0.35)} transparent opacity={0.55} />
      </lineSegments>
      <points geometry={nodes}>
        <pointsMaterial color={blue} size={0.14} transparent opacity={0.85} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}

/** Tubo con color de la línea de tiempo: azul al inicio, violeta en medio, verde al final. */
function timelineTube(curve: THREE.CatmullRomCurve3) {
  const g = new THREE.TubeGeometry(curve, TUBE_SEGMENTS, TUBE_RADIUS, TUBE_RADIAL, false);
  const a = token("--blue");
  const b = token("--violet");
  const c = token("--green");
  const count = g.getAttribute("position").count;
  const col = new Float32Array(count * 3);
  const tmp = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const t = Math.floor(i / (TUBE_RADIAL + 1)) / TUBE_SEGMENTS;
    if (t < 0.5) tmp.copy(a).lerp(b, t * 2);
    else tmp.copy(b).lerp(c, (t - 0.5) * 2);
    col.set([tmp.r, tmp.g, tmp.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

/** La línea de tiempo: completa y tenue, y encendida detrás del impulso a medida que bajas. */
function LitPath({ curve, progress, reduced }: { curve: THREE.CatmullRomCurve3; progress: Progress; reduced: boolean }) {
  const lit = useMemo(() => timelineTube(curve), [curve]);
  const dim = useMemo(() => timelineTube(curve), [curve]);
  const perSegment = TUBE_RADIAL * 6;

  useFrame(() => {
    const p = reduced ? 1 : progress.current;
    lit.setDrawRange(0, Math.max(perSegment, Math.round(p * TUBE_SEGMENTS) * perSegment));
  });

  return (
    <group>
      <mesh geometry={dim}>
        <meshBasicMaterial vertexColors transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh geometry={lit}>
        <meshBasicMaterial vertexColors toneMapped={false} />
      </mesh>
      {MILESTONES.map((m) => (
        <mesh key={m.when} position={curve.getPointAt(m.t)}>
          <sphereGeometry args={[m.t === 0 || m.t === 1 ? 0.2 : 0.14, 20, 20]} />
          <meshBasicMaterial color={token(m.tone)} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** El impulso de luz y la cámara que lo sigue. */
function Rig({ curve, progress, reduced }: { curve: THREE.CatmullRomCurve3; progress: Progress; reduced: boolean }) {
  const pulse = useRef<THREE.Group>(null);
  const smooth = useRef(0);
  const { camera } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  const want = useMemo(() => new THREE.Vector3(), []);
  const overview = START_CAM;
  const overviewLook = START_LOOK;

  useFrame((_, dt) => {
    const target = reduced ? 0 : progress.current;
    smooth.current += (target - smooth.current) * (1 - Math.exp(-dt * FOLLOW_RATE));
    const p = smooth.current;
    const head = curve.getPointAt(Math.min(0.999, p));
    pulse.current?.position.copy(head);
    // De la vista general a ir detrás del impulso: mezcla suave en el primer tramo.
    const enter = THREE.MathUtils.smoothstep(p, 0, 0.35);
    const behind = curve.getPointAt(Math.max(0, Math.min(0.999, p) - 0.06));
    const chase = behind.clone().add(new THREE.Vector3(0, 1.1, CHASE * (1 - p * 0.4)));
    want.copy(overview).lerp(chase, enter);
    look.copy(overviewLook).lerp(head, enter);
    camera.position.copy(want);
    camera.lookAt(look);
  });

  const green = useMemo(() => token("--green"), []);
  return (
    <group ref={pulse}>
      <mesh>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color={green} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshBasicMaterial color={green} transparent opacity={0.18} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Escala de drei Html: con distanceFactor 10, a 2.45 de distancia y fov 75, 1 px de CSS es 1 px en pantalla. */
const HTML_REF_DIST = 2.45;
const HTML_REF_TAN = Math.tan(THREE.MathUtils.degToRad(75 / 2));
const START_CAM = new THREE.Vector3(-1, 1.5, 15);
const START_LOOK = new THREE.Vector3(-1, -0.5, 0);
/** Profundidad a la que vive el bloque del título, medida desde la cámara inicial. */
const TITLE_DEPTH = 9;

/** distanceFactor que deja el texto a su tamaño de CSS cuando está a `dist` de una cámara con `fov`. */
function trueSize(dist: number, fov: number) {
  const tan = Math.tan(THREE.MathUtils.degToRad(fov / 2));
  return 10 * (dist / HTML_REF_DIST) * (tan / HTML_REF_TAN);
}

/** Texto dentro de la escena: se coloca en el espacio y la cámara pasa por su lado. */
function Labels({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const { size, camera } = useThree();
  const fov = (camera as THREE.PerspectiveCamera).fov;
  const aspect = size.width / size.height;
  const narrow = aspect < 1;
  // El título va a la izquierda en pantallas anchas y arriba al centro en el celular.
  const dir = START_LOOK.clone().sub(START_CAM).normalize();
  const center = START_CAM.clone().add(dir.multiplyScalar(TITLE_DEPTH));
  const halfH = TITLE_DEPTH * Math.tan(THREE.MathUtils.degToRad(fov / 2));
  const halfW = halfH * aspect;
  const titlePos: [number, number, number] = narrow
    ? [center.x, center.y + halfH * 0.38, center.z]
    : [center.x - halfW * 0.5, center.y + halfH * 0.05, center.z];
  const df = trueSize(TITLE_DEPTH, fov);
  /** Los hitos se leen a tamaño real cuando la cámara pasa a su lado. */
  const labelDf = trueSize(CHASE + 1, fov);
  return (
    <>
      <Html transform position={titlePos} distanceFactor={df} className="g-copy" zIndexRange={[20, 0]}>
        <div className={narrow ? "g-copy__in g-copy__in--narrow" : "g-copy__in"}>
          <h1 className="g-title">
            Frank
            <br />
            Felix
          </h1>
          <p className="g-role">Desarrollador fullstack</p>
          <p className="g-tag">Sistemas completos conectados con IA</p>
          <div className="g-actions">
            <a className="g-btn" href={`mailto:${identity.email}`}>
              Escríbeme
            </a>
            <a className="g-btn g-btn--ghost" href="#proyectos">
              Ver proyectos
            </a>
          </div>
        </div>
      </Html>
      {MILESTONES.map((m) => {
        const at = curve.getPointAt(m.t);
        const last = m.t === 1;
        return (
          <Html
            key={m.when}
            transform
            position={[at.x + 0.35, at.y + (last ? 0.9 : 0.55), at.z]}
            distanceFactor={labelDf}
            zIndexRange={[20, 0]}
          >
            {last ? (
              <div className="g-today">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/frank.jpg" alt="Frank Felix Rodriguez" width="64" height="64" />
                <p>
                  <b>{m.when}</b>
                  <span>{m.what}</span>
                </p>
              </div>
            ) : (
              <p className={`g-mile g-mile--${m.tone.slice(2)}`}>
                <b>{m.when}</b>
                <span>{m.what}</span>
              </p>
            )}
          </Html>
        );
      })}
    </>
  );
}

export default function Scene({ progress, reduced, light }: { progress: Progress; reduced: boolean; light: boolean }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(PATH.map((p) => new THREE.Vector3(...p)), false, "centripetal"), []);
  const bg = useMemo(() => token("--bg"), []);
  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 14, 70]} />
      <Galaxy count={light ? 3500 : 9000} reduced={reduced} />
      <Network curve={curve} />
      <LitPath curve={curve} progress={progress} reduced={reduced} />
      <Rig curve={curve} progress={progress} reduced={reduced} />
      <Labels curve={curve} />
    </>
  );
}
