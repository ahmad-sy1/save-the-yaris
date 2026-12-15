import type { EnemyData } from "../store";

// Eén vijand.
// PLACEHOLDER: staat nu alleen stil op zijn startplek, zodat je de Spawner kunt zien werken.
// Bewegen naar de Yaris + botsing (addDent) komt met de kaart
// "Vijand beweegt naar de Yaris, deuk bij aanraking".
export default function Enemy({ enemy }: { enemy: EnemyData }) {
  return (
    <mesh position={[enemy.x, 0.5, enemy.z]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#8e44ad" />
    </mesh>
  );
}
