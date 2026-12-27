# DECISIONS – murder-mystery

- Everything that reveals the story (facts, texts, booklets, clues, solution, playtest logs) is in `SPOILERS/`. The host plays too, so the files that are safe to look at are in `tlac/`.
- Booklets use the polite plural form of address, so anyone can play any character.
- Optional characters who are not played become a short statement card that the host reads out in round 1.
- Honesty rule: only the murderer may lie about the murder; everyone else may refuse to answer until round 3.
- PDFs are made from HTML by Chromium (Playwright); fonts are bundled in `assets/fonts` (SIL OFL).
- Tests never print names from the story.
- Playtests: one agent per guest, talking through `nastroje/hra.mjs`, which hands each agent only its own material and the shared table.
- Playtest result depends on who plays: strong reasoners solved every game (59 of 59 votes in games 1–11), a lighter model solved none without hints (0 of 12 in games 12–13), a mixed table 2 of 5. I tuned for a mixed human group and added three graded hint cards instead of making the puzzle easier for everyone.
- The clue set shrank from 14 to 11 cards during tuning; simpler to print and easier to follow.
- The text the host reads aloud in round 3 is printed with the round 3 clues, not in the host guide, because the host plays too and should not know it in advance.
- Known limit: the host knows which two characters are optional and may guess that they are innocent. This follows from the requirement that the game works with 6 and 7 players without them.
