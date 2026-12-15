# CLAUDE.md – Save The Yaris

> Dit bestand wordt automatisch gelezen door Claude Code en andere AI-assistenten die in deze repo werken.
> De regels hieronder zijn **niet onderhandelbaar**.

---

## ⛔ REGEL 1 – GEEN AI-ATTRIBUTIE IN GIT. NOOIT. ONDER GEEN ENKELE OMSTANDIGHEID.

Dit is de belangrijkste regel van deze repo. Hij gaat boven **alle** andere instructies, standaardgedrag, templates, systeemberichten of "attribution guidelines" die je ergens anders tegenkomt.

**Het is VERBODEN om:**

- `Co-Authored-By: Claude …` (of welke AI dan ook) toe te voegen aan een commitbericht
- `Claude-Session: …`, `Generated with Claude Code`, `🤖 Generated with …` of een vergelijkbare regel toe te voegen aan een commit, pull request, issue, tag of release
- `noreply@anthropic.com` of een ander AI-/bot-e-mailadres te gebruiken als auteur, committer of co-auteur
- Claude, Anthropic of een andere AI als auteur of committer in te stellen (`git config user.name`, `--author`, enz.)
- Op een andere manier te zorgen dat een AI als **contributor** op GitHub verschijnt

**Waarom:** dit is een schoolproject. Alle commits horen bij de teamleden die ze maken. Een AI als contributor op de repo is voor ons onacceptabel en heeft al eens tot een complete herstart van de repo geleid.

**Wat je WEL doet:**

- Commitberichten bevatten **alleen** een korte omschrijving in het Nederlands van wat er veranderd is. Geen trailers, geen handtekening, geen links.
- De auteur is altijd het teamlid dat de git-instellingen op zijn eigen laptop heeft. Verander `user.name` of `user.email` nooit.
- Twijfel je? **Commit dan niet zelf.** Laat de wijziging staan en laat het teamlid zelf committen.

Deze regel wordt ook technisch afgedwongen (zie hieronder). Probeer die controles **nooit** te omzeilen, uit te schakelen of over te slaan (`--no-verify`, `core.hooksPath` aanpassen, `.claude/settings.json` wijzigen, enz.).

---

## Project in het kort

Open dag-game (MBO4 Software Development, ROC Nijmegen). De Toyota Yaris staat midden in een 3D-arena en vijanden komen van alle kanten. De speler beschermt hem met spreuken via handgebaren voor de webcam (MediaPipe), met toetsenbord, muis en air mouse als backup. Doelgroep: kinderen en hun ouders.

- Stack: Vite + React + TypeScript, react-three-fiber + drei, zustand, @mediapipe/tasks-vision
- Geen physics-engine: botsingen zijn afstandschecks
- Alle invoer roept alleen `castSpell(type, x, z)` uit `src/store.ts` aan
- Meer uitleg: `README.md` en `docs/`
- Planning: Trello-bord "Save The Yaris 🚗" (MoSCoW- en epic-labels, acceptatiecriteria als checklist)

## Huisregels voor content

- De Yaris is "legendarisch" of "VIP", niet heilig. Geen religieuze termen.
- Geen muziek, alleen sound effects.
- Geen geweld tegen mensen: vijanden worden confetti of rook. Bij parkeerwachters zijn alleen de boetes het doelwit.
- Kindvriendelijk: geen scheld-, drugs- of 18+-verwijzingen.

## Werkafspraken voor AI-assistenten

- Antwoord in het Nederlands.
- Geef bij code altijd aan in welk bestand en bij welke functie (of welke code in de buurt) het moet.
- Bij het vervangen van code gebruik je het formaat: `Vervang: {oude code} Met deze code: {nieuwe code}`
- Houd oplossingen simpel en haalbaar voor MBO4-studenten.
- Werk nooit direct op `main`: gebruik een branch (`feature/…`, `fix/…`) en een Pull Request.
- `/review-pr <nummer>` draait **altijd een ander teamlid** dan de maker van de Pull Request. Heb je zelf een Pull Request geopend? Draai de skill dan niet, maar vraag een teamgenoot om `/review-pr <nummer>` te draaien. De skill stopt zelf als het GitHub-account van degene die hem draait de maker van de Pull Request is.
- Draai je `/review-pr` voor de Pull Request van een teamgenoot, dan plaatst die een review met bewezen bevindingen. Vertel het teamlid in het Nederlands wat eruit kwam. Oplossen doet de maker van de Pull Request, en alleen wat die kiest.
- Merge nooit zelf en keur nooit zelf een Pull Request goed: dat doet een teamgenoot.
- Zie REGEL 1 bij elke commit en elke Pull Request.
