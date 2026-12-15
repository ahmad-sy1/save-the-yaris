import { Suspense, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { Mesh } from "three";
import ModelFout from "./ModelFout";

// Arena: parkeerplaats met gras eromheen, vrolijk licht en een paar geparkeerde auto's.
// Decoratie: Car Kit van Kenney (CC0), zie docs/credits.md.

// De modellen die in public/models/ staan. Een tikfout geeft zo meteen een TypeScript-fout.
// Nieuw model toegevoegd? Zet de naam (zonder .glb) hier ook bij.
type DecoNaam = "van" | "taxi" | "suv" | "box";

// Eén decoratie-model. Iedere keer een eigen kopie, zodat je hetzelfde model vaker kunt neerzetten.
function Deco({
  naam,
  position,
  rotatie = 0,
}: {
  naam: DecoNaam;
  position: [number, number, number];
  rotatie?: number;
}) {
  const { scene } = useGLTF(`/models/${naam}.glb`);
  const kopie = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      const mesh = obj as Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return copy;
  }, [scene]);

  return <primitive object={kopie} position={position} rotation={[0, rotatie, 0]} />;
}

// Waar staat wat? Pas hier aan om decoratie te verplaatsen.
// rotatie is in radialen: Math.PI = halve draai, Math.PI / 2 = kwartslag.
const DECORATIE: { naam: DecoNaam; position: [number, number, number]; rotatie?: number }[] = [
  // Geen rode auto's: alleen de Yaris is rood.
  { naam: "van", position: [-4, 0, -8], rotatie: Math.PI },
  { naam: "taxi", position: [4, 0, -8], rotatie: Math.PI },
  { naam: "suv", position: [8, 0, -2], rotatie: -Math.PI / 2 },
  { naam: "box", position: [-7.5, 0, 3] },
  { naam: "box", position: [-6.7, 0, 3.4], rotatie: 0.4 },
  { naam: "box", position: [-7.1, 0.71, 3.2], rotatie: 0.2 },
];

export default function Arena() {
  return (
    <>
      {/* Vrolijk licht: blauwe lucht van boven, warm licht van onder, en een zonnetje */}
      <hemisphereLight args={["#bde0fe", "#ffe5b4", 0.9]} />
      <directionalLight
        position={[8, 18, 10]}
        intensity={1.6}
        color="#fff4e0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />

      {/* Gras rondom */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#7ec850" />
      </mesh>

      {/* Parkeerplaats */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 22]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>

      {/* Witte parkeervak-lijnen */}
      {[-6, -2, 2, 6].map((x) => (
        <mesh key={x} position={[x, 0.01, -8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.2, 4]} />
          <meshStandardMaterial color="white" />
        </mesh>
      ))}

      {/* Decoratie: lukt het laden niet, dan gewoon zonder decoratie verder */}
      <ModelFout fallback={null}>
        <Suspense fallback={null}>
          {DECORATIE.map((d, i) => (
            <Deco key={i} naam={d.naam} position={d.position} rotatie={d.rotatie} />
          ))}
        </Suspense>
      </ModelFout>
    </>
  );
}
