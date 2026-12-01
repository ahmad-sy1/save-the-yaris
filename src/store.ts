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
  // Laatste spreuk: Spells.tsx kijkt hiernaar om effecten te tonen
  lastSpell: { type: SpellType; x: number; z: number; at: number } | null;

  startGame: () => void;
  addScore: (points: number) => void;
  addDent: () => void;
  // Alle invoer (toetsenbord, muis, gebaren, gamepad) roept ALLEEN deze functie aan
  castSpell: (type: SpellType, x: number, z: number) => void;
  reset: () => void;
};

export const useGameStore = create<GameState>((set, get) => ({
  status: "start",
  score: 0,
  dents: 0,
  combo: 1,
  startedAt: null,
  lastSpell: null,

  startGame: () =>
    set({ status: "playing", score: 0, dents: 0, combo: 1, startedAt: performance.now(), lastSpell: null }),

  addScore: (points) => set((s) => ({ score: s.score + points * s.combo })),

  addDent: () => {
    const dents = get().dents + 1;
    set({ dents, combo: 1 });
    if (dents >= MAX_DENTS) set({ status: "gameover" });
  },

  castSpell: (type, x, z) => {
    if (get().status !== "playing") return;
    set({ lastSpell: { type, x, z, at: performance.now() } });
  },

  reset: () => set({ status: "start", score: 0, dents: 0, combo: 1, startedAt: null, lastSpell: null }),
}));
