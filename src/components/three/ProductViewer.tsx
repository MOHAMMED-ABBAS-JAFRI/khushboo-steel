import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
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
    o.position.set(0, FLOOR, 0);
    o.scale.setScalar(1);
    o.rotation.y = 0;
    g.position.y = 0;
    o.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(g);
    if (Number.isFinite(box.min.y)) {
      g.position.y = FLOOR - box.min.y;
    }
    o.scale.setScalar(0.94);
    o.rotation.y = 0;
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
      <circleGeometry args={[5.5, 32]} />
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "150px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0" data-scene-ready={ready ? "" : undefined}>
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [3.6, 1.5, 4.4], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        style={{ touchAction: "pan-y" }}
        onCreated={() => setReady(true)}
      >
        <StudioLights />
        <Floor />
        <Stage id={id} />
        <ContactShadows
          key={id}
          frames={1}
          position={[0, FLOOR, 0]}
          opacity={0.8}
          scale={9}
          blur={2.4}
          far={2.4}
          resolution={256}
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
