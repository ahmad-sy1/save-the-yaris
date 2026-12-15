# Technisch ontwerp

## Overzicht

```
 Webcam ──► useGestures ─┐
 Toetsenbord ► useKeyboard ┼──► store.castSpell(type, x, z) ──► Spells.tsx ──► vijanden kapot
 Muis/air mouse ─────────┤                                         │
 Gamepad ──► useGamepad ─┘                                         ▼
                                                    store.addScore() / addDent()
                                                               │
                                                     HUD / GameOver / Leaderboard
```

**Belangrijkste ontwerpregel:** elke invoermethode zegt alleen *"doe spreuk X op plek Y"* via `castSpell`. De game weet niet of iets van de webcam, een toets of een gamepad komt. Daardoor kunnen we op de open dag zonder problemen wisselen naar de backup-besturing.

## Gamestate (`src/store.ts`)

| Veld | Type | Uitleg |
|---|---|---|
| `status` | `"start" \| "playing" \| "gameover"` | In welk scherm we zitten |
| `score` | number | Punten |
| `dents` | number | Deuken (0–3), bij 3 is het game over |
| `combo` | number | Multiplier voor snelle hits |
| `startedAt` | number | Starttijd, voor moeilijkheid en timer |
| `endedAt` | number | Moment van game over, daarna staat de tijd stil |
| `lastSpell` | object | Laatste spreuk, `Spells.tsx` reageert hierop |
| `enemies` | `{ id, x, z }[]` | Vijanden in de arena, met hun **start**plek. Waar een vijand nu is, houdt `Enemy.tsx` zelf bij |

| Actie | Wat |
|---|---|
| `startGame()` | Alles resetten en starten |
| `addScore(punten)` | Punten × combo optellen |
| `addDent()` | Deuk erbij, game over bij 3 |
| `castSpell(type, x, z)` | Spreuk uitvoeren op een plek in de arena |
| `reset()` | Terug naar startscherm |
| `getElapsedSeconds()` | Verstreken speeltijd in hele seconden |
| `spawnEnemy(x, z)` | Nieuwe vijand op plek (x, z), aangeroepen door `Spawner.tsx` |
| `removeEnemy(id)` | Vijand weg (geraakt of tegen de Yaris gebotst) |

`addScore`, `addDent`, `castSpell` en `spawnEnemy` doen alleen iets als `status` `"playing"` is. `startGame()` en `reset()` maken de arena leeg.

## Componenten

| Bestand | Verantwoordelijkheid |
|---|---|
| `game/Arena.tsx` | Vloer, licht, decoratie |
| `game/Yaris.tsx` | Yaris-model (`public/models/yaris.glb`), idle-animatie, deuk-effect, reserve-blok (`YarisReserve`) |
| `game/ModelFout.tsx` | Error boundary: laadt een 3D-model niet, dan een fallback in plaats van een wit scherm |
| `game/Enemy.tsx` | Eén vijand: beweegt naar het midden, afstandscheck voor botsing |
| `game/Spawner.tsx` | Maakt vijanden aan op een cirkel rond de arena |
| `game/Spells.tsx` | Effecten en schade van spreuken |
| `game/difficulty.ts` | Alle moeilijkheidsgetallen op één plek |
| `input/useKeyboard.ts` | Toetsen 1/2/3/spatie + muis-raycast naar de vloer |
| `input/useGestures.ts` | Webcam + MediaPipe GestureRecognizer |
| `input/useGamepad.ts` | Gamepad API (Should) |
| `ui/HUD.tsx` | Score, deuken, tijd, cooldowns |
| `ui/GameOver.tsx` | Eindscore, bijnaam kiezen, QR-code |
| `ui/Leaderboard.tsx` | Top 10 (localStorage) |

## Keuzes

| Keuze | Waarom |
|---|---|
| **Geen physics-engine** | Botsingen zijn simpele afstandschecks: minder complex, sneller |
| **MediaPipe lokaal** in `public/mediapipe/` | Werkt zonder wifi op de open dag |
| **Gebaar ±200 ms vasthouden + cooldown** | Voorkomt per-ongeluk spreuken |
| **Bijnaam-generator** i.p.v. naam typen | Geen scheldwoorden mogelijk, sneller voor de rij |
| **Leaderboard in localStorage** | Geen internet nodig. Supabase is een Could |

## Gebaren (MediaPipe)

- Ingebouwde categorieën: `Closed_Fist`, `Open_Palm`, `Victory`, `Pointing_Up`, `Thumb_Up`, `Thumb_Down`, `ILoveYou`, `None`
- "Twee handen omhoog" zit er **niet** in: zelf bouwen met `numHands: 2` en checken of beide polsen (landmark 0) boven een Y-drempel zitten
- Richten: landmark 0 (pols) of 9 (midden handpalm), x spiegelen (`1 - x`), licht smoothen
