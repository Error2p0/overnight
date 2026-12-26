# DECISIONS – murder-mystery

- Everything that reveals the story (facts, texts, booklets, clues, solution, playtest logs) is in `SPOILERS/`. The host plays too, so the files that are safe to look at are in `tlac/`.
- Booklets use the polite plural form of address, so anyone can play any character.
- Optional characters who are not played become a short statement card that the host reads out in round 1.
- Honesty rule: only the murderer may lie about the murder; everyone else may refuse to answer until round 3.
- PDFs are made from HTML by Chromium (Playwright); fonts are bundled in `assets/fonts` (SIL OFL).
- Tests never print names from the story.
- Playtests: one agent per guest, talking through `nastroje/hra.mjs`, which hands each agent only its own material and the shared table.
