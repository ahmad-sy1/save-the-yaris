import { MAX_DENTS, useGameStore } from "../store";

// HUD + simpel start/game over-scherm. Later opsplitsen in StartScreen.tsx en GameOver.tsx.
export default function HUD() {
  const { status, score, dents, startGame, reset } = useGameStore();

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
        <button onClick={reset}>Opnieuw</button>
      </div>
    );
  }

  return (
    <div className="hud">
      <span>Score: {score}</span>
      <span>{"🚗".repeat(MAX_DENTS - dents)}</span>
    </div>
  );
}
