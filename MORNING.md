# Good morning

All four projects have a usable version. Written 27 Dec 2026, 04:40 Bratislava time, updated at the end of the night.

**If you want to play the murder mystery yourself:** do not open the folder `SPOILERS/` and do not expand the tool outputs of this session. The story was tested there and some outputs name the murderer.

| Project | Status | How to open it | Test results | Biggest weakness |
|---|---|---|---|---|
| **1. Murder mystery** „Vražda na Vdovinom štíte“, branch `murder-mystery` | Ready to print, 23 PDFs | `tlac/sprievodca-hostitela.pdf`. It explains the rest and reveals nothing. | 23 of 23 checks pass. 16 test games; on the final story 8 of 13 innocent players (62 %) named the murderer, nobody above 40 % sure before round 3 | Played only by language models, never by people. Careful players solve it, casual ones often do not. |
| **2. Card game** „Posledný zhasne“, branch `card-game` | Ready to print and play | `pdf/pravidla.pdf`, then `pdf/karty.pdf` | All tests pass. 100,000 simulated games, every balance target met. 3 games played from the rulebook alone | A guest with a clear leader can stay on the table for long, mostly with 2 players (16 % wait six rounds or more). With deeper-thinking bots one card value falls just below my limit. |
| **3. Treasure hunt** „Stopovačka“, branch `treasure-hunt` | Works, all features open | `dist/index.html` in a browser, or `samples/` for finished PDFs | 18 of 18 tests pass, including 1,000 random hunts. 51 hunts solved by fresh agents, all 255 cards right | No child has tried it. `NEISTE-STOPY.md` lists the 20 clues I trust least. |
| **4. Invoice reader** „Jasná faktúra“, branch `invoice-reader` | Works, all features open | `dist/index.html` in a browser, then „Pozrieť ukážku“ | 25 of 25 tests pass. Sums match all 9 official Peppol examples to the cent; same verdict as the official rules on 154 official test statements | Never tried on real invoices from Slovak suppliers. Country-specific rules (for example German ones) are not checked; the app says so. |
