import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

// Placeholder-Yaris (blokjes). Vervangen door een .glb-model uit public/models/.
export default function Yaris() {
  const ref = useRef<Group>(null);

  // Idle-animatie: beetje op en neer
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 2) * 0.05;
  });

  return (
    <group ref={ref}>
      {/* Carrosserie */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.6, 0.6, 3]} />
        <meshStandardMaterial color="#d62828" />
      </mesh>
      {/* Dak */}
      <mesh position={[0, 1.05, -0.2]} castShadow>
        <boxGeometry args={[1.4, 0.5, 1.6]} />
        <meshStandardMaterial color="#f1faee" />
      </mesh>
      {/* Wielen */}
      {[
        [-0.8, 0.25, 1],
        [0.8, 0.25, 1],
        [-0.8, 0.25, -1],
        [0.8, 0.25, -1],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
    </group>
  );
}
