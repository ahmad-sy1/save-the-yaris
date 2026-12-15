import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Arena from "./game/Arena";
import Yaris, { YarisReserve } from "./game/Yaris";
import ModelFout from "./game/ModelFout";
import Spawner from "./game/Spawner";
import HUD from "./ui/HUD";

export default function App() {
  return (
    <>
      {/* Camera schuin van boven op de arena */}
      <Canvas shadows camera={{ position: [0, 14, 12], fov: 50 }}>
        <color attach="background" args={["#87ceeb"]} />
        <Arena />
        {/* ModelFout: lukt het laden niet, dan een rood blok i.p.v. een crash */}
        {/* Suspense: wacht tot het .glb-model geladen is */}
        <ModelFout fallback={<YarisReserve />}>
          <Suspense fallback={null}>
            <Yaris />
          </Suspense>
        </ModelFout>
        <Spawner />
        {/* Hier komt later: <Spells /> */}
      </Canvas>
      <HUD />
    </>
  );
}
