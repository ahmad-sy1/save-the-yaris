import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "../store";
import type { Group, MeshStandardMaterial } from "three";

// Schattig autootje van simpele three.js-vormen.
// Vervang later door een .glb-model uit public/models/.

// Kleur van de carrosserie. Pas hem alleen hier aan.
const BODY_COLOR = "#d62828";

export default function Yaris() {
  const ref = useRef<Group>(null);
  const bodyMatRef = useRef<MeshStandardMaterial>(null);
  const leftLightRef = useRef<MeshStandardMaterial>(null);
  const rightLightRef = useRef<MeshStandardMaterial>(null);

  // Deuk-tracking
  const dents = useGameStore((s) => s.dents);
  const prevDents = useRef(dents);
  const flashTimer = useRef(0);
  const shakeTimer = useRef(0);

  useEffect(() => {
    if (dents > prevDents.current) {
      flashTimer.current = 0.2;
      shakeTimer.current = 0.4;
    }
    prevDents.current = dents;
  }, [dents]);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;

    // Idle bob
    ref.current.position.y = Math.sin(clock.elapsedTime * 2) * 0.05;

    // Schud-effect bij deuk
    if (shakeTimer.current > 0) {
      shakeTimer.current -= delta;
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 40) * 0.08;
      ref.current.rotation.x = Math.cos(clock.elapsedTime * 35) * 0.04;
    } else {
      ref.current.rotation.z = 0;
      ref.current.rotation.x = 0;
    }

    // Koplampen zachte gloed-puls
    const glow = 0.5 + Math.sin(clock.elapsedTime * 3) * 0.5;
    if (leftLightRef.current) leftLightRef.current.emissiveIntensity = 0.3 + glow * 0.7;
    if (rightLightRef.current) rightLightRef.current.emissiveIntensity = 0.3 + glow * 0.7;

    // Rode flits bij deuk
    if (flashTimer.current > 0) flashTimer.current -= delta;
    if (bodyMatRef.current) {
      if (flashTimer.current > 0) {
        bodyMatRef.current.color.set("#ff0000");
        bodyMatRef.current.emissive.set("#ff0000");
        bodyMatRef.current.emissiveIntensity = 0.8;
      } else {
        bodyMatRef.current.color.set(BODY_COLOR);
        bodyMatRef.current.emissive.set("#000000");
        bodyMatRef.current.emissiveIntensity = 0;
      }
    }
  });

  return (
    <group ref={ref}>
      {/* Carrosserie */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.5, 0.55, 2.8]} />
        <meshStandardMaterial ref={bodyMatRef} color={BODY_COLOR} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Dak (glas) */}
      <mesh position={[0, 0.95, -0.1]} castShadow>
        <boxGeometry args={[1.3, 0.45, 1.5]} />
        <meshStandardMaterial color="#a8dadc" transparent opacity={0.6} roughness={0.1} />
      </mesh>

      {/* Dakrand */}
      <mesh position={[0, 1.18, -0.1]}>
        <boxGeometry args={[1.35, 0.06, 1.55]} />
        <meshStandardMaterial color={BODY_COLOR} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Koplampen */}
      <mesh position={[-0.5, 0.5, 1.42]}>
        <sphereGeometry args={[0.15, 12, 12]} />
        <meshStandardMaterial
          ref={leftLightRef}
          color="#ffffaa"
          emissive="#ffffaa"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[0.5, 0.5, 1.42]}>
        <sphereGeometry args={[0.15, 12, 12]} />
        <meshStandardMaterial
          ref={rightLightRef}
          color="#ffffaa"
          emissive="#ffffaa"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Achterlichten */}
      <mesh position={[-0.55, 0.5, -1.42]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff3333" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0.55, 0.5, -1.42]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff3333" emissiveIntensity={0.3} />
      </mesh>

      {/* Ogen (schattig, op de voorruit) */}
      <mesh position={[-0.3, 0.85, 0.65]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.3, 0.85, 0.65]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Pupillen */}
      <mesh position={[-0.3, 0.85, 0.77]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
      <mesh position={[0.3, 0.85, 0.77]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* Grille (mondje) */}
      <mesh position={[0, 0.3, 1.41]}>
        <boxGeometry args={[0.6, 0.12, 0.05]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* Wielen */}
      {(
        [
          [-0.8, 0.22, 1],
          [0.8, 0.22, 1],
          [-0.8, 0.22, -1],
          [0.8, 0.22, -1],
        ] as [number, number, number][]
      ).map((pos, i) => (
        <group key={i} position={pos}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 0.2, 16]} />
            <meshStandardMaterial color="#333333" roughness={0.8} />
          </mesh>
          {/* Wieldop */}
          <mesh
            position={[i % 2 === 0 ? -0.11 : 0.11, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.14, 0.14, 0.02, 8]} />
            <meshStandardMaterial color="#aaaaaa" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
