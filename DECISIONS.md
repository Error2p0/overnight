# DECISIONS – card-game

- **Design chosen: B "Last straw"** (shared fear on guests in a row, majority wins the guest, finishing player controls the timing). 500 planner games per player count: B offers 8–10 real decisions per player with about 4 good options each at every player count. A (simultaneous bidding) has about 3. C (collecting, cards are guests and resources) has 17 with two players but only 7 with four, 2.7 good options each, and hardly any interaction.
- "Real choice" = the planner sees at least 3 options, the best two are within 8 points of win chance, and choosing blindly costs more than 6 points.
- The planner plays every option to the end several times with random hidden cards (12–24 samples), dropping weak options early. It is strong for this game, but it is not a perfect player.
- Seats are measured with four equal planners. Bots are rotated over seats when strengths differ.
- "Halfway leader" = the only leader after half of all moves of that game.
- Card strength is measured as win lift: how much more often than average the player who played it won. Drawing strong cards is luck, so a small lift is normal; the limit is 1.15.
- 18 guests, but only 12 (2 players) or 15 (3 players) are used, so the length stays near 20 minutes.
- Final rules = step 11 of the loop (log/balance.md). Step 07 also passed, but it needs a different deal per seat; a smaller row plus one extra card for two players is easier to remember.
- Rulebook playtests: a 3-player and a 2-player game by fresh agents who saw only the rulebook. An independent rules checker (`tools/check_table.py`) found 0 deviations in the 2-player game and one in the 3-player game (a card taken back with a full hand; the tester noticed and undid it). Fixed in the text afterwards: hand limit applies always, effects also count for the second card, reshuffle in the middle of a draw, what happens if the last player ends the night.
- Rulebook playtest 3 (4 players, updated rulebook): 40 turns, 23 : 20 : 10 : 9. The rules checker agreed with all scores and found two slips, both a forgotten draw after a two, which the tester reported too. Unclear points now fixed in the rulebook: how the game ends, when to reshuffle, whether a returned card may be played at once, and a misleading tip about the first card. The final wording was not playtested again.
