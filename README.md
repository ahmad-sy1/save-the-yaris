# Save The Yaris 🚗

Open dag-game van MBO4 Software Development (ROC Nijmegen). De legendarische Toyota Yaris staat midden in een 3D-arena en vijanden komen van alle kanten. Jij beschermt hem met spreuken, die je doet met **handgebaren voor de webcam** (of met toetsenbord/muis als backup).

## Snel starten

```bash
git clone <repo-url>
cd save-the-yaris
npm install
npm run dev
```

Open daarna de link die in je terminal verschijnt (meestal http://localhost:5173) in **Chrome**.

| Commando | Wat het doet |
|---|---|
| `npm run dev` | Ontwikkelserver met live reload |
| `npm run build` | Productieversie maken in `dist/` |
| `npm run preview` | Productieversie lokaal draaien (zo draaien we hem op de open dag, zonder wifi) |
| `npm run lint` | Code checken op fouten |

## Besturing

| Gebaar | Toets | Spreuk |
|---|---|---|
| ✊ Vuist | `1` | Gigantische vuist + schermschudding |
| ✋ Open hand | `2` | Schokgolf |
| ✌️ Victory | `3` | Laser *(Should)* |
| 🙌 Twee handen omhoog | `spatie` | Yaris Turbo *(Could)* |
| Handpositie | muis / air mouse | Richten |

**Backup als de gebaren slecht werken:** een air mouse (werkt als gewone muis) en daarna een gamepad.

## Techstack

- **Vite + React + TypeScript**
- **react-three-fiber + drei**: 3D
- **@mediapipe/tasks-vision**: handgebaren via de webcam (model staat lokaal in `public/mediapipe/`)
- **zustand**: gamestate (`src/store.ts`)

## Mapstructuur

```
src/
  game/    Arena, Yaris, Enemy, Spawner, Spells (alles in de 3D-wereld)
  input/   useKeyboard, useGestures, useGamepad (invoer → castSpell)
  ui/      HUD, StartScreen, GameOver, Leaderboard (2D-schermen)
  lib/     hulpcode (bv. supabase.ts)
  store.ts gamestate
public/
  models/     .glb-modellen
  mediapipe/  gesture_recognizer.task + wasm (offline)
docs/         documentatie
```

## Documentatie

- [Werkwijze: Scrum, Trello en Git](docs/werkwijze.md)
- [Technisch ontwerp](docs/technisch-ontwerp.md)
- [Testplan](docs/testplan.md)
- [Credits (modellen en geluiden)](docs/credits.md)

**Planning en backlog:** Trello-bord "Save The Yaris 🚗" in de workspace School.

## Huisregels

- De Yaris is "legendarisch" of "VIP", niet heilig. Geen religieuze termen.
- Geen muziek, alleen sound effects.
- Geen geweld tegen mensen: vijanden worden confetti of rook.
- Kindvriendelijk: geen scheld-, drugs- of 18+-verwijzingen.

## Team

| Naam | Rol |
|---|---|
| … | Product Owner |
| … | Scrum Master |
| … | Developer |
