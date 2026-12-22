import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { Bundle, StudioLights, tmtGeometry } from "./SteelModels";

const BAR_LENGTH = 7.8;
const HERO_ROWS = [3, 4, 5, 4, 3];

/** One strapped bundle of TMT bars running back into the dark, like a product photograph. */
function BundleShot() {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(() => tmtGeometry(BAR_LENGTH, 0.075, 0.115), []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.exp(-2.5 * Math.min(delta, 0.05));
    g.rotation.y += (1.02 + pointer.current.x * 0.06 - g.rotation.y) * k;
    g.rotation.z += (0.06 - pointer.current.y * 0.03 - g.rotation.z) * k;
  });

  return (
    <group ref={group} position={[1.55, -0.1, -1.6]} rotation={[0, 1.02, 0.06]}>
      <Bundle
        geometry={geometry}
        finish="scale"
        rows={HERO_ROWS}
        spacing={0.176}
        barRadius={0.086}
        length={BAR_LENGTH * 0.68}
      />
    </group>
  );
}

export default function HeroScene() {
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
      { rootMargin: "100px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0" data-scene-ready={ready ? "" : undefined}>
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 5], fov: 30 }}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: "none" }}
        onCreated={() => setReady(true)}
      >
        <fog attach="fog" args={["#0b0b0c", 4.5, 10.5]} />
        <StudioLights />
        <pointLight position={[-1.2, 0.9, 3.2]} intensity={5} color="#f2c66b" />
        <BundleShot />
      </Canvas>
    </div>
  );
}
