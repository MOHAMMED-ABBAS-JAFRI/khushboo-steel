import { useMemo, type ReactNode } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

import type { ProductId } from "@/lib/products";

import { getSteelTextures } from "./textures";

const LENGTH = 3.4;

/** Rescale 0..1 UVs to real-world units so surface maps keep one scale on every piece. */
function scaleUV(geometry: THREE.BufferGeometry, u: number, v: number) {
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * u, uv.getY(i) * v);
  return geometry;
}

function extrudeAlongX(shape: THREE.Shape, length = LENGTH, bevel = 0.006) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 48,
  });
  geometry.center();
  geometry.rotateY(Math.PI / 2);
  return geometry;
}

function cylinderAlongX(r: number, length: number, segments = 40) {
  const geometry = new THREE.CylinderGeometry(r, r, length, segments);
  scaleUV(geometry, Math.PI * 2 * r, length);
  geometry.rotateZ(Math.PI / 2);
  return geometry;
}

/** Ribbed TMT bar: two long ribs and inclined crescent ribs on each face. */
export function tmtGeometry(length = LENGTH, r = 0.075) {
  const core = new THREE.CylinderGeometry(r, r, length, 22);
  scaleUV(core, Math.PI * 2 * r, length);
  const parts: THREE.BufferGeometry[] = [core];
  const pitch = 0.078;
  const count = Math.floor((length - 0.06) / pitch);
  for (let i = 0; i < count; i++) {
    for (const side of [0, 1]) {
      const rib = new THREE.TorusGeometry(r + 0.001, 0.0105, 4, 8, Math.PI * 0.84);
      rib.rotateX(Math.PI / 2);
      rib.rotateY(Math.PI * 0.42 + side * Math.PI);
      rib.rotateX(side === 0 ? 0.5 : -0.5);
      rib.translate(0, -length / 2 + 0.05 + (i + side * 0.5) * pitch, 0);
      parts.push(rib);
    }
  }
  for (const side of [-1, 1]) {
    const seam = new THREE.BoxGeometry(0.02, length, 0.02);
    seam.translate(0, 0, side * (r + 0.003));
    parts.push(seam);
  }
  const merged = mergeGeometries(parts);
  merged.rotateZ(Math.PI / 2);
  return merged;
}

/** Hot-rolled equal angle with a root fillet and rounded toes. */
function angleGeometry() {
  const w = 0.5;
  const t = 0.055;
  const root = 0.05;
  const toe = 0.025;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(w, 0);
  s.lineTo(w, t - toe);
  s.quadraticCurveTo(w, t, w - toe, t);
  s.lineTo(t + root, t);
  s.quadraticCurveTo(t, t, t, t + root);
  s.lineTo(t, w - toe);
  s.quadraticCurveTo(t, w, t - toe, w);
  s.lineTo(0, w);
  s.closePath();
  return extrudeAlongX(s);
}

/** Rolled channel with tapered flanges, as an ISMC section. */
function channelGeometry() {
  const h = 0.7;
  const w = 0.3;
  const web = 0.045;
  const tip = 0.04;
  const base = 0.075;
  const root = 0.045;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(w, 0);
  s.lineTo(w, tip - 0.015);
  s.quadraticCurveTo(w, tip, w - 0.015, tip + 0.002);
  s.lineTo(web + root, base);
  s.quadraticCurveTo(web, base, web, base + root);
  s.lineTo(web, h - base - root);
  s.quadraticCurveTo(web, h - base, web + root, h - base);
  s.lineTo(w - 0.015, h - tip - 0.002);
  s.quadraticCurveTo(w, h - tip, w, h - tip + 0.015);
  s.lineTo(w, h);
  s.lineTo(0, h);
  s.closePath();
  return extrudeAlongX(s);
}

function pipeGeometry(outer = 0.2, wall = 0.018) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, outer - wall, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return extrudeAlongX(shape, LENGTH, 0);
}

function squareBarGeometry(side = 0.2) {
  const h = side / 2;
  const c = 0.012;
  const s = new THREE.Shape();
  s.moveTo(-h + c, -h);
  s.lineTo(h - c, -h);
  s.quadraticCurveTo(h, -h, h, -h + c);
  s.lineTo(h, h - c);
  s.quadraticCurveTo(h, h, h - c, h);
  s.lineTo(-h + c, h);
  s.quadraticCurveTo(-h, h, -h, h - c);
  s.lineTo(-h, -h + c);
  s.quadraticCurveTo(-h, -h, -h + c, -h);
  return extrudeAlongX(s, LENGTH, 0.004);
}

/** One long strand wound into a coil, with the small wander real coils have. */
class CoilCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private readonly turns: number) {
    super();
  }

  override getPoint(t: number, target = new THREE.Vector3()) {
    const turn = t * this.turns;
    const a = turn * Math.PI * 2;
    const layer = 0.5 + 0.5 * Math.sin(turn * 0.83 + 1.7);
    const radius = 0.62 + layer * 0.2 + 0.012 * Math.sin(turn * 5.1);
    const y = 0.11 * Math.sin(turn * 0.37) + 0.035 * Math.sin(turn * 2.9 + 0.6);
    return target.set(Math.cos(a) * radius, y, Math.sin(a) * radius);
  }
}

function coilGeometry() {
  const turns = 64;
  const strand = new THREE.TubeGeometry(new CoilCurve(turns), turns * 44, 0.0125, 6);
  scaleUV(strand, turns * 4.5, 0.08);
  const parts: THREE.BufferGeometry[] = [strand];
  // Wire ties that hold the coil together.
  for (let i = 0; i < 4; i++) {
    const tie = new THREE.TorusGeometry(0.175, 0.011, 6, 20);
    tie.scale(0.72, 1, 1);
    tie.translate(0.72, 0, 0);
    tie.rotateY((i / 4) * Math.PI * 2 + 0.4);
    parts.push(tie);
  }
  return mergeGeometries(parts);
}

function nailGeometry() {
  const r = 0.02;
  const shank = new THREE.CylinderGeometry(r, r, 0.92, 12);
  scaleUV(shank, Math.PI * 2 * r, 0.92);
  const point = new THREE.ConeGeometry(r, 0.085, 4);
  point.rotateX(Math.PI);
  point.translate(0, -0.5025, 0);
  const head = new THREE.CylinderGeometry(0.056, 0.05, 0.016, 20);
  head.translate(0, 0.468, 0);
  const merged = mergeGeometries([shank, point, head]);
  merged.translate(0, 0.02, 0);
  return merged;
}

/** Tie wire or strap shaped to hug a hexagonal bundle. */
function strapGeometry(radius: number, thickness: number) {
  const g = new THREE.TorusGeometry(radius, thickness, 6, 6);
  g.rotateY(Math.PI / 2);
  return g;
}

type Finish = "scale" | "bright" | "galv";

const builders: Record<ProductId, () => THREE.BufferGeometry> = {
  tmt: () => tmtGeometry(),
  angles: angleGeometry,
  channels: channelGeometry,
  pipes: () => pipeGeometry(),
  round: () => cylinderAlongX(0.11, LENGTH),
  square: () => squareBarGeometry(),
  wire: coilGeometry,
  nails: nailGeometry,
};

const finishOf: Record<ProductId, Finish> = {
  tmt: "scale",
  angles: "scale",
  channels: "scale",
  square: "scale",
  pipes: "galv",
  wire: "galv",
  round: "bright",
  nails: "bright",
};

export function SteelMaterial({ finish, doubleSide }: { finish: Finish; doubleSide?: boolean }) {
  const t = useMemo(() => getSteelTextures(), []);
  const side = doubleSide ? THREE.DoubleSide : THREE.FrontSide;
  if (finish === "scale") {
    return (
      <meshStandardMaterial
        map={t.scaleColor}
        roughnessMap={t.scaleRough}
        bumpMap={t.scaleRough}
        bumpScale={0.6}
        metalness={0.82}
        roughness={0.78}
        envMapIntensity={0.9}
        side={side}
      />
    );
  }
  if (finish === "galv") {
    return (
      <meshStandardMaterial
        map={t.galvColor}
        roughnessMap={t.galvRough}
        metalness={0.92}
        roughness={0.62}
        envMapIntensity={1}
        side={side}
      />
    );
  }
  return (
    <meshStandardMaterial
      color="#c9ced3"
      roughnessMap={t.brushed}
      bumpMap={t.brushed}
      bumpScale={0.25}
      metalness={1}
      roughness={0.5}
      envMapIntensity={1.05}
      side={side}
    />
  );
}

type Placement = {
  position?: [number, number, number];
  rotation?: [number, number, number];
};

export function SteelPiece({ id, position, rotation }: { id: ProductId } & Placement) {
  const geometry = useMemo(() => builders[id](), [id]);
  return (
    <mesh geometry={geometry} position={position ?? [0, 0, 0]} rotation={rotation ?? [0, 0, 0]}>
      <SteelMaterial finish={finishOf[id]} doubleSide={id === "pipes"} />
    </mesh>
  );
}

/** Rows of a tight hexagonal bundle, e.g. [2, 3, 2]. */
function hexPack(rows: number[], spacing: number): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = [];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      out.push([
        0,
        (row - (rows.length - 1) / 2) * spacing * 0.866,
        (i - (count - 1) / 2) * spacing,
      ]);
    }
  });
  return out;
}

/** A strapped hexagonal bundle of one bar geometry. */
export function Bundle({
  geometry,
  finish,
  rows,
  spacing,
  barRadius,
  length,
  doubleSide,
  strap = "wire",
}: {
  geometry: THREE.BufferGeometry;
  finish: Finish;
  rows: number[];
  spacing: number;
  barRadius: number;
  length: number;
  doubleSide?: boolean;
  strap?: "wire" | "band";
}) {
  const positions = useMemo(() => hexPack(rows, spacing), [rows, spacing]);
  const strapGeo = useMemo(() => {
    const ring = ((rows.length - 1) / 2) * spacing + barRadius * 1.16;
    return strapGeometry(ring + 0.008, strap === "band" ? 0.016 : 0.009);
  }, [rows, spacing, barRadius, strap]);
  const ties = [-0.34, 0.34].map((f) => f * length);
  return (
    <group>
      {positions.map((p, i) => (
        <mesh key={i} geometry={geometry} position={p}>
          <SteelMaterial finish={finish} {...(doubleSide ? { doubleSide } : {})} />
        </mesh>
      ))}
      {ties.map((x) => (
        <mesh key={x} geometry={strapGeo} position={[x, 0, 0]} scale={strap === "band" ? [3, 1, 1] : [1, 1, 1]}>
          <meshStandardMaterial color="#1f2124" metalness={0.9} roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

const TMT_ROWS = [3, 4, 5, 4, 3];
const SEVEN = [2, 3, 2];

function scatter(count: number): Placement[] {
  // Fixed pseudo-random pile so the heap looks the same on every visit.
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const out: Placement[] = [];
  for (let i = 0; i < count; i++) {
    const layer = Math.floor(i / 16);
    const spread = 0.85 - layer * 0.19;
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * spread;
    out.push({
      position: [Math.cos(a) * d, 0.058 + layer * 0.062 + rand() * 0.012, Math.sin(a) * d],
      rotation: [0, rand() * Math.PI * 2, Math.PI / 2 + (rand() - 0.5) * (0.06 + layer * 0.1)],
    });
  }
  return out;
}

const NAILS = scatter(58);

/** The showroom arrangement for one product. */
export function ProductModel({ id }: { id: ProductId }): ReactNode {
  const geometry = useMemo(() => builders[id](), [id]);
  switch (id) {
    case "tmt":
      return (
        <Bundle geometry={geometry} finish="scale" rows={TMT_ROWS} spacing={0.176} barRadius={0.086} length={LENGTH} />
      );
    case "pipes":
      return (
        <Bundle geometry={geometry} finish="galv" rows={SEVEN} spacing={0.404} barRadius={0.2} length={LENGTH} strap="band" doubleSide />
      );
    case "round":
      return (
        <Bundle geometry={geometry} finish="bright" rows={[3, 4, 3]} spacing={0.223} barRadius={0.11} length={LENGTH} strap="band" />
      );
    case "square":
      return [0, 1, 2].flatMap((row) =>
        [-1.5, -0.5, 0.5, 1.5].map((col) => (
          <SteelPiece key={`${row}:${col}`} id="square" position={[0, row * 0.206, col * 0.206]} />
        )),
      );
    case "angles":
      return [-0.4, 0.4].flatMap((z) =>
        [0, 1, 2, 3].map((n) => (
          <SteelPiece
            key={`${z}:${n}`}
            id="angles"
            position={[0, n * 0.092, z]}
            rotation={[(-3 * Math.PI) / 4, 0, 0]}
          />
        )),
      );
    case "channels":
      return [-0.48, -0.16, 0.16, 0.48].map((z) => (
        <SteelPiece key={z} id="channels" position={[0, 0, z]} />
      ));
    case "wire":
      return <SteelPiece id="wire" />;
    case "nails":
      return NAILS.map((n, i) => (
        <SteelPiece
          key={i}
          id="nails"
          position={n.position ?? [0, 0, 0]}
          rotation={n.rotation ?? [0, 0, 0]}
        />
      ));
  }
}

export { StudioLights } from "./StudioLights";
