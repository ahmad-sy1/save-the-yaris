# Werkwijze: Scrum, Trello en Git

## Scrum in het kort

| Onderdeel | Wanneer | Duur | Wat |
|---|---|---|---|
| Sprint | 1 week | – | Vast blok waarin we een stuk werkende game opleveren |
| Sprint Planning | Begin sprint | 30 min | Kaarten van *Product Backlog* naar *Sprint Backlog*, sprintdoel kiezen |
| Daily Stand-up | Elke les | 5 min | Wat heb ik gedaan? Wat ga ik doen? Waar loop ik vast? |
| Sprint Review | Eind sprint | 20 min | Werkende game laten zien, feedback ophalen |
| Retrospective | Na review | 15 min | Wat ging goed, wat kan beter, 1 actiepunt |

Verslagen van review en retro komen als comment op de Trello-kaart **📝 Sprint-verslagen**.

### Rollen

- **Product Owner**: bepaalt de volgorde van de Product Backlog en keurt af of goed.
- **Scrum Master**: bewaakt de afspraken, leidt de stand-ups, haalt blokkades weg.
- **Developers**: bouwen, testen en reviewen.

## Trello-bord

Lijsten: `📖 Info & afspraken` → `Product Backlog` → `Sprint Backlog` → `In Progress` → `Review / Test` → `Done ✅`

### Prioriteit: MoSCoW

| Label | Prefix | Betekenis |
|---|---|---|
| 🔴 Must have | `[MUST]` | Zonder dit geen werkende game op de open dag |
| 🟠 Should have | `[SHOULD]` | Belangrijk, maar de game werkt ook zonder |
| 🟡 Could have | `[COULD]` | Leuk als er tijd over is |
| 🔵 Won't have (this time) | `[WON'T]` | Bewust niet in deze versie |

Eerst alle Musts af, pas daarna Should en Could.

### Kaarten

- Elke kaart is een **user story**: *Als … wil ik … zodat …*
- Met **acceptatiecriteria**: pas als die allemaal kloppen is de kaart af
- **Story points** tussen haakjes: 1, 2, 3 of 5. Groter dan 5? Splitsen.
- Zet je naam op een kaart (lid toevoegen) als je eraan begint. Max. 2 kaarten tegelijk per persoon.

## Definition of Done

Een kaart mag naar **Done** als:

- [ ] Alle acceptatiecriteria kloppen
- [ ] Code via een Pull Request in `main` staat
- [ ] Minstens 1 teamgenoot de PR heeft bekeken en getest
- [ ] `npm run build` zonder errors werkt
- [ ] De game nog speelbaar is met toetsenbord + muis
- [ ] Het voldoet aan de huisregels
- [ ] Documentatie is bijgewerkt waar nodig

## Git-workflow

`main` is altijd speelbaar. Nooit direct op `main` werken.

```bash
# 1. Laatste versie ophalen
git checkout main
git pull

# 2. Nieuwe branch voor je Trello-kaart
git checkout -b feature/vuist-spreuk

# 3. Werken en vaak committen
git add .
git commit -m "Vuist-spreuk met cooldown toegevoegd"

# 4. Pushen en een Pull Request openen op GitHub
git push -u origin feature/vuist-spreuk
```

### Branch-namen

- `feature/<korte-naam>`: nieuwe functie (bv. `feature/spawner`)
- `fix/<korte-naam>`: bug oplossen (bv. `fix/webcam-gespiegeld`)
- `docs/<korte-naam>`: alleen documentatie

### Pull Requests

- Link naar de Trello-kaart in de beschrijving
- Iemand anders reviewt en test, daarna mergen
- Na het mergen: Trello-kaart naar **Done**, branch verwijderen

### Commit-berichten

Kort en in het Nederlands, wat je gedaan hebt: `Duif-vijand toegevoegd`, `Combo-multiplier gefixt`.
