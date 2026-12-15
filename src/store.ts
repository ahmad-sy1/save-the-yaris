import { create } from "zustand";

export type GameStatus = "start" | "playing" | "gameover";
export type SpellType = "fist" | "shockwave" | "laser" | "turbo";

export const MAX_DENTS = 3;

// Een vijand zoals de Spawner hem aanmaakt: een uniek nummer en de plek waar hij begint.
// De plek waar hij NU is, houdt Enemy.tsx zelf bij (anders zou de store elk frame veranderen).
export type EnemyData = { id: number; x: number; z: number };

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
  // Vijanden die nu in de arena zijn
  enemies: EnemyData[];

  startGame: () => void;
  // Nieuwe vijand op plek (x, z). Alleen tijdens het spelen.
  spawnEnemy: (x: number, z: number) => void;
  // Vijand weg (geraakt door een spreuk of tegen de Yaris gebotst)
  removeEnemy: (id: number) => void;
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
  enemies: [] as EnemyData[],
};

// Teller voor unieke vijand-nummers (ook over meerdere potjes heen uniek)
let nextEnemyId = 1;

export const useGameStore = create<GameState>((set, get) => ({
  status: "start",
  ...freshState,

  startGame: () => set({ ...freshState, status: "playing", startedAt: performance.now() }),

  spawnEnemy: (x, z) => {
    if (get().status !== "playing") return;
    set((s) => ({ enemies: [...s.enemies, { id: nextEnemyId++, x, z }] }));
  },

  removeEnemy: (id) => set((s) => ({ enemies: s.enemies.filter((e) => e.id !== id) })),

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
