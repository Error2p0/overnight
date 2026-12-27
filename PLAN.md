# PLAN – card-game

- [x] C1 Bots (random, greedy, planner) and statistics. *Accept: all bots play all designs.*
- [x] C2 Three designs with different mechanics, compared. *Accept: log/01-three-designs.txt, decision in DECISIONS.md.*
- [x] C3 Balance loop, 10,000 games per step, one change at a time. *Accept: log/balance.md; every target PASS.*
- [x] C4 Cards 63x88 mm with cut lines and vector art. *Accept: every page looked at, no text overflow.*
- [x] C5 Rulebook, 2 pages. *Accept: 2 A4 pages, no overflow, example verified by a test.*
- [x] C6 Engine tests against the printed rules. *Accept: `npm test` green.*
- [x] C7 Fresh agents play from the rulebook alone; log checked by an independent rules script. *Accept: deviations listed, unclear sentences fixed.*

## Pass 2
- [x] C8 Second round of rulebook-only games after the fixes.
- [x] C9 More seeds for the final balance check.
