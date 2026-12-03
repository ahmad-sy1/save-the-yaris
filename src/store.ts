import { create } from "zustand";

export type GameStatus = "start" | "playing" | "gameover";
export type SpellType = "fist" | "shockwave" | "laser" | "turbo";

export const MAX_DENTS = 3;

type GameState = {
  status: GameStatus;
  score: number;
  dents: number;
  combo: number;
  startedAt: number | null;
  // Moment van game over, zodat de tijd daarna stilstaat
  endedAt: number | null;
  // Laatste spreuk: Spells.tsx kijkt hiernaar om effecten te tonen
  lastSpell: { type: SpellType; x: number; z: number; at: number } | null;

  startGame: () => void;
  addScore: (points: number) => void;
  addDent: () => void;
  // Alle invoer (toetsenbord, muis, gebaren, gamepad) roept ALLEEN deze functie aan
  castSpell: (type: SpellType, x: number, z: number) => void;
  reset: () => void;
  // Verstreken speeltijd in hele seconden (0 als het spel nog niet begonnen is)
  getElapsedSeconds: () => number;
};

// Beginwaarden van een nieuw potje. startGame() en reset() gebruiken dit allebei.
const freshState = {
  score: 0,
  dents: 0,
  combo: 1,
  startedAt: null,
  endedAt: null,
  lastSpell: null,
};

export const useGameStore = create<GameState>((set, get) => ({
  status: "start",
  ...freshState,

  startGame: () => set({ ...freshState, status: "playing", startedAt: performance.now() }),

  addScore: (points) => {
    if (get().status !== "playing") return;
    set((s) => ({ score: s.score + points * s.combo }));
  },

  addDent: () => {
    if (get().status !== "playing") return;
    const dents = get().dents + 1;
    set({ dents, combo: 1 });
    if (dents >= MAX_DENTS) set({ status: "gameover", endedAt: performance.now() });
  },

  castSpell: (type, x, z) => {
    if (get().status !== "playing") return;
    set({ lastSpell: { type, x, z, at: performance.now() } });
  },

  reset: () => set({ ...freshState, status: "start" }),

  getElapsedSeconds: () => {
    const { startedAt, endedAt } = get();
    if (startedAt === null) return 0;
    const end = endedAt ?? performance.now();
    return Math.floor((end - startedAt) / 1000);
  },
}));
