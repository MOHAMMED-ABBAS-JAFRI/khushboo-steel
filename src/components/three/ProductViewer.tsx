import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import type { ProductId } from "@/lib/products";

import { ProductModel, StudioLights } from "./SteelModels";
import { getSteelTextures } from "./textures";

const FLOOR = -0.85;

/** Sets each product down on the floor and eases it into place when picked. */
function Stage({ id }: { id: ProductId }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const o = outer.current;
    const g = inner.current;
    if (!o || !g) return;
    o.scale.setScalar(1);
    o.rotation.y = 0;
    g.position.y = 0;
    o.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(g);
    g.position.y = FLOOR - box.min.y - o.position.y;
    o.scale.setScalar(0.9);
    o.rotation.y = -0.5;
  }, [id]);

  useFrame((_, delta) => {
    const o = outer.current;
    if (!o) return;
    const k = 1 - Math.exp(-4 * Math.min(delta, 0.05));
    o.scale.setScalar(o.scale.x + (1 - o.scale.x) * k);
    o.rotation.y += (0 - o.rotation.y) * k;
  });

  return (
    <group ref={outer} position={[0, FLOOR, 0]}>
      <group ref={inner}>
        <ProductModel id={id} />
      </group>
    </group>
  );
}

function Floor() {
  const t = useMemo(() => getSteelTextures(), []);
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR - 0.004, 0]}>
      <circleGeometry args={[5.5, 64]} />
      <meshStandardMaterial
        map={t.floorColor}
        alphaMap={t.floorAlpha}
        transparent
        metalness={0}
        roughness={0.92}
        envMapIntensity={0.5}
      />
    </mesh>
  );
}

export default function ProductViewer({ id }: { id: ProductId }) {
  const [ready, setReady] = useState(false);
  return (
    <div className="absolute inset-0" data-scene-ready={ready ? "" : undefined}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [3.6, 1.5, 4.4], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        style={{ touchAction: "pan-y" }}
        onCreated={() => setReady(true)}
      >
        <StudioLights />
        <Floor />
        <Stage id={id} />
        <ContactShadows
          position={[0, FLOOR, 0]}
          opacity={0.8}
          scale={9}
          blur={2.2}
          far={2.4}
          resolution={512}
        />
        <OrbitControls
          target={[0, -0.45, 0]}
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.9}
          minPolarAngle={0.6}
          maxPolarAngle={1.45}
        />
      </Canvas>
    </div>
  );
}
