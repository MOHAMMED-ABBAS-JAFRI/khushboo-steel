import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { Bundle, StudioLights, tmtGeometry } from "./SteelModels";

const BAR_LENGTH = 9;

/** One strapped bundle of TMT bars running back into the dark, like a product photograph. */
function BundleShot() {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(() => tmtGeometry(BAR_LENGTH), []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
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
        rows={[3, 4, 5, 4, 3]}
        spacing={0.176}
        barRadius={0.086}
        length={BAR_LENGTH * 0.62}
      />
    </group>
  );
}

export default function HeroScene() {
  const [ready, setReady] = useState(false);
  return (
    <div className="absolute inset-0" data-scene-ready={ready ? "" : undefined}>
      <Canvas
        dpr={[1, 2]}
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
