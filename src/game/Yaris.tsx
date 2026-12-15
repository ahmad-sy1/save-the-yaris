import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useGameStore } from "../store";
import type { Group, Mesh, MeshStandardMaterial } from "three";

// De Yaris: low-poly .glb-model uit public/models/.
// Model: "hatchback-sports" uit de Car Kit van Kenney (CC0, www.kenney.nl).
const MODEL_URL = "/models/yaris.glb";

// Het model kleurt met vakjes uit Textures/colormap.png (8 vakjes breed, 4 hoog).
// De carrosserie gebruikt het groene vakje; we schuiven hem 3 vakjes naar rechts: rood.
const GROEN_U = [0.375, 0.5]; // 4e vakje van links (groen)
const RIJ_V = [0.25, 0.5]; // tweede rij van boven
const NAAR_ROOD = 0.375; // 3 vakjes van 1/8 naar rechts

function maakRood(mesh: Mesh) {
  mesh.geometry = mesh.geometry.clone();
  const uv = mesh.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    if (u >= GROEN_U[0] && u < GROEN_U[1] && v >= RIJ_V[0] && v < RIJ_V[1]) {
      uv.setX(i, u + NAAR_ROOD);
    }
  }
  uv.needsUpdate = true;
}

export default function Yaris() {
  const ref = useRef<Group>(null);
  const { scene } = useGLTF(MODEL_URL);

  // Eigen kopie van het model en de materialen,
  // zodat de rode flits alleen deze Yaris kleurt.
  const model = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      if (mesh.name === "body") maakRood(mesh);
      mesh.material = (mesh.material as MeshStandardMaterial).clone();
    });
    return copy;
  }, [scene]);

  // Deuk-tracking
  const dents = useGameStore((s) => s.dents);
  const prevDents = useRef(dents);
  const flashTimer = useRef(0);
  const flashAan = useRef(false);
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

    // Rode flits bij deuk: materialen alleen aanpassen als de flits aan- of uitgaat
    if (flashTimer.current > 0) flashTimer.current -= delta;
    const flash = flashTimer.current > 0;
    if (flash === flashAan.current) return;
    flashAan.current = flash;
    ref.current.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as MeshStandardMaterial;
      mat.emissive.set(flash ? "#ff0000" : "#000000");
      mat.emissiveIntensity = flash ? 0.8 : 0;
    });
  });

  return (
    <group ref={ref}>
      <primitive object={model} />
    </group>
  );
}

// Reserve-Yaris: simpel rood blok, voor als het .glb-model niet laadt (zie ModelFout).
export function YarisReserve() {
  return (
    <mesh position={[0, 0.5, 0]} castShadow>
      <boxGeometry args={[1.5, 0.9, 2.8]} />
      <meshStandardMaterial color="#d62828" />
    </mesh>
  );
}

// Model alvast laden, zodat de Yaris er meteen staat.
useGLTF.preload(MODEL_URL);
