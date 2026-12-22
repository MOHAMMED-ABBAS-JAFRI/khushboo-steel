import { Environment, Lightformer } from "@react-three/drei";

/** Neutral product-photography lighting, built locally so nothing is fetched at runtime. */
export function StudioLights() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 7, 5]} intensity={1.6} color="#fff6ea" />
      <directionalLight position={[-5, 3, -4]} intensity={0.5} color="#dfe8ff" />
      <Environment resolution={128}>
        <color attach="background" args={["#141516"]} />
        {/* Large overhead softbox */}
        <Lightformer intensity={4} position={[0, 7, 1]} rotation-x={Math.PI / 2} scale={[14, 8, 1]} />
        {/* Side strips give metal its long highlights */}
        <Lightformer intensity={3} color="#fff3e2" position={[-7, 2, 2]} rotation-y={Math.PI / 2} scale={[9, 3, 1]} />
        <Lightformer intensity={2.2} color="#eef3ff" position={[7, 2.5, -1]} rotation-y={-Math.PI / 2} scale={[9, 2, 1]} />
        <Lightformer intensity={1.6} position={[0, 2, 8]} scale={[12, 2.5, 1]} />
        <Lightformer intensity={1} position={[0, 3, -8]} rotation-y={Math.PI} scale={[12, 4, 1]} />
        {/* Dark floor bounce */}
        <Lightformer intensity={0.35} color="#8a8478" position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[14, 14, 1]} />
      </Environment>
    </>
  );
}
