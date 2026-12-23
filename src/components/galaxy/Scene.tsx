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
/** Puntos del camino encendido, de 2021 a hoy. */
const PATH: [number, number, number][] = [
  [-9, -3.5, 6],
  [-6, -1.5, 3],
  [-3.5, -2.2, 0],
  [-1, 0.2, -3],
  [1.5, -0.6, -6],
  [3.5, 1.4, -9],
  [5.5, 0.8, -12],
  [7.5, 2.8, -15],
];
const PATH_SAMPLES = 240;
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
      pts.push(base.add(new THREE.Vector3((r() - 0.5) * 12, (r() - 0.5) * 8, (r() - 0.5) * 8)));
    }
    PATH.forEach((p) => pts.push(new THREE.Vector3(...p)));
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

/** El camino encendido: se prende detrás del impulso a medida que bajas. */
function LitPath({ curve, progress, reduced }: { curve: THREE.CatmullRomCurve3; progress: Progress; reduced: boolean }) {
  const lit = useRef<THREE.BufferGeometry>(null);
  const geo = useMemo(() => {
    const pts = curve.getSpacedPoints(PATH_SAMPLES);
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const a = token("--blue");
    const b = token("--violet");
    const c = token("--green");
    const col = new Float32Array(pts.length * 3);
    const tmp = new THREE.Color();
    pts.forEach((_, i) => {
      const t = i / PATH_SAMPLES;
      if (t < 0.5) tmp.copy(a).lerp(b, t * 2);
      else tmp.copy(b).lerp(c, (t - 0.5) * 2);
      col.set([tmp.r, tmp.g, tmp.b], i * 3);
    });
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, [curve]);
  const dim = useMemo(() => geo.clone(), [geo]);

  useFrame(() => {
    const p = reduced ? 1 : progress.current;
    lit.current?.setDrawRange(0, Math.max(2, Math.round(p * (PATH_SAMPLES + 1))));
  });

  return (
    <group>
      <line>
        <primitive object={dim} attach="geometry" />
        <lineBasicMaterial vertexColors transparent opacity={0.18} />
      </line>
      <line>
        <primitive object={geo} ref={lit} attach="geometry" />
        <lineBasicMaterial vertexColors transparent opacity={1} blending={THREE.AdditiveBlending} />
      </line>
      {PATH.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i === 0 || i === PATH.length - 1 ? 0.16 : 0.1, 16, 16]} />
          <meshBasicMaterial color={token(i < 3 ? "--blue" : i < 6 ? "--violet" : "--green")} />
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
function Labels() {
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
  const end = PATH[PATH.length - 1];
  const start = PATH[0];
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
      <Html transform position={[start[0], start[1] - 0.6, start[2]]} distanceFactor={df * 0.6} zIndexRange={[20, 0]}>
        <p className="g-node">2021, el punto de partida</p>
      </Html>
      <Html transform position={[end[0] + 0.2, end[1] + 1, end[2]]} distanceFactor={df * 0.35} zIndexRange={[20, 0]}>
        <div className="g-today">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/frank.jpg" alt="Frank Felix Rodriguez" width="64" height="64" />
          <p>
            <b>Hoy</b>
            <span>Lo que construyo ahora</span>
          </p>
        </div>
      </Html>
    </>
  );
}

export default function Scene({ progress, reduced, light }: { progress: Progress; reduced: boolean; light: boolean }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(PATH.map((p) => new THREE.Vector3(...p))), []);
  const bg = useMemo(() => token("--bg"), []);
  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 14, 70]} />
      <Galaxy count={light ? 3500 : 9000} reduced={reduced} />
      <Network curve={curve} />
      <LitPath curve={curve} progress={progress} reduced={reduced} />
      <Rig curve={curve} progress={progress} reduced={reduced} />
      <Labels />
    </>
  );
}
