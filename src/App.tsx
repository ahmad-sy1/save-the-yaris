import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Arena from "./game/Arena";
import Yaris from "./game/Yaris";
import HUD from "./ui/HUD";

export default function App() {
  return (
    <>
      {/* Camera schuin van boven op de arena */}
      <Canvas shadows camera={{ position: [0, 14, 12], fov: 50 }}>
        <color attach="background" args={["#87ceeb"]} />
        <Arena />
        {/* Suspense: wacht tot het .glb-model geladen is */}
        <Suspense fallback={null}>
          <Yaris />
        </Suspense>
        {/* Hier komen later: <Spawner />, <Spells /> */}
      </Canvas>
      <HUD />
    </>
  );
}
