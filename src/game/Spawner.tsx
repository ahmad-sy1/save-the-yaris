import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "../store";
import { MAX_ENEMIES, SPAWN_INTERVAL, SPAWN_RADIUS } from "./difficulty";
import Enemy from "./Enemy";

// Spawner: maakt steeds nieuwe vijanden aan op een cirkel rond de arena (buiten beeld),
// en tekent alle vijanden die er nu zijn.
export default function Spawner() {
  const enemies = useGameStore((s) => s.enemies);
  // Seconden sinds de laatste nieuwe vijand
  const timer = useRef(0);

  useFrame((_, delta) => {
    // getState(): de store lezen zonder dat deze component elk frame opnieuw rendert
    const { status, enemies, spawnEnemy } = useGameStore.getState();
    if (status !== "playing") {
      timer.current = 0;
      return;
    }

    timer.current += delta;
    if (timer.current < SPAWN_INTERVAL) return;
    timer.current = 0;

    // Arena vol? Dan deze keer geen nieuwe vijand.
    if (enemies.length >= MAX_ENEMIES) return;

    // Willekeurige kant: een hoek op de cirkel (0 tot 360 graden, in radialen)
    const hoek = Math.random() * Math.PI * 2;
    spawnEnemy(Math.cos(hoek) * SPAWN_RADIUS, Math.sin(hoek) * SPAWN_RADIUS);
  });

  return (
    <>
      {enemies.map((enemy) => (
        <Enemy key={enemy.id} enemy={enemy} />
      ))}
    </>
  );
}
