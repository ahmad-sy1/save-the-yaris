import { useEffect, useState } from "react";
import { MAX_DENTS, useGameStore } from "../store";

// Seconden als minuten:seconden, bv. 75 → "1:15"
function formatTime(seconds: number) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

// Speeltijd uit de store. Tijdens het spelen tekent de HUD zich elke seconde opnieuw.
function useElapsedSeconds() {
  const status = useGameStore((s) => s.status);
  const getElapsedSeconds = useGameStore((s) => s.getElapsedSeconds);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [status]);

  return getElapsedSeconds();
}

// HUD + simpel start/game over-scherm. Later opsplitsen in StartScreen.tsx en GameOver.tsx.
export default function HUD() {
  const { status, score, dents, startGame, reset } = useGameStore();
  const seconds = useElapsedSeconds();

  if (status === "start") {
    return (
      <div className="overlay">
        <h1>Save The Yaris 🚗</h1>
        <p>Bescherm de Yaris! Vuist = 1, schokgolf = 2, richten met de muis.</p>
        <button onClick={startGame}>Start</button>
      </div>
    );
  }

  if (status === "gameover") {
    return (
      <div className="overlay">
        <h1>NEEE! De Yaris is gedeukt</h1>
        <p>Score: {score}</p>
        <p>Tijd: {formatTime(seconds)}</p>
        <button onClick={reset}>Opnieuw</button>
      </div>
    );
  }

  return (
    <div className="hud">
      <span>Score: {score}</span>
      <span>⏱ {formatTime(seconds)}</span>
      <span>{"🚗".repeat(MAX_DENTS - dents)}</span>
    </div>
  );
}
