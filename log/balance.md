# Balance loop

Every step: 10,000 games (2,000 each: 2, 3 and 4 equal planners, planner against greedy, planner against random). One change at a time. Raw output is in `log/steps/`, replay with `tools/loop.sh`.

| Step | Change | Seats 2p | Seats 3p | Seats 4p | Halfway leader loses (2p / 3p / 4p) | Card win lift | Failed targets | Verdict | Worst problem after it |
|---|---|---|---|---|---|---|---|---|---|
| 00 | Start: 1,1,1,2,2,2,3,3,4 in every scare type, no effects, row of 4 | 48.7 / 51.3 | 33.6 / 31.6 / 34.8 | 26.3 / 23.9 / 24.8 / 24.9 | 26 / 40 / 47 % | 0.84–1.45 | 3 | – | fours decide games (win lift 1.44) |
| 01 | Fours become threes (1,1,1,2,2,2,3,3,3) | 50.4 / 49.6 | 33.4 / 31.7 / 34.9 | 27.3 / 23.0 / 24.6 / 25.0 | 25 / 43 / 51 % | 0.87–1.23 | 3 | kept | ones are still weak, threes strong |
| 02 | Alternative: ones draw a card | 50.4 / 49.6 | 33.0 / 32.9 / 34.1 | 24.2 / 25.0 / 26.6 / 24.1 | 31 / 47 / 54 % | 0.90–1.22 | 2 | rejected | threes stay too strong (1.22); used only as a comparison |
| 02b | Twos draw a card | 50.9 / 49.1 | 31.4 / 34.7 / 33.9 | 23.9 / 26.4 / 24.4 / 25.3 | 32 / 46 / 53 % | 0.84–1.18 | 2 | kept | halfway leader fixed (all counts above 30 %), ones weakest (0.84) |
| 03 | Side test: only ones get an effect (play one more card) | 45.9 / 54.1 | 30.1 / 33.6 / 36.2 | 21.3 / 26.0 / 25.8 / 26.9 | 23 / 38 / 49 % | 0.91–1.18 | 5 | rejected | worse on its own: 5 failed targets |
| 04 | Ones also let you play one more card (on top of 02b) | 47.8 / 52.2 | 30.5 / 32.9 / 36.6 | 22.0 / 22.8 / 26.8 / 28.4 | 27 / 41 / 50 % | 0.94–1.14 | 3 | kept | card strengths now all within limits; last seat slightly ahead |
| 05 | Valuable guests come only after midnight | 48.5 / 51.5 | 30.2 / 33.8 / 36.0 | 23.1 / 24.5 / 25.4 / 27.0 | 31 / 46 / 56 % | 0.94–1.12 | 1 | kept | halfway leader loses more often, one seat gap left |
| 06 | Losers take back their best card | 47.2 / 52.8 | 29.1 / 34.4 / 36.6 | 24.3 / 25.4 / 25.2 / 25.1 | 32 / 51 / 60 % | 0.92–1.09 | 1 | kept | more real choices (49 % to 54 %); three-player seat gap 4.3 |
| 07 | Everyone but the last seat starts with 1 extra card | 50.2 / 49.8 | 33.0 / 36.0 / 30.9 | 26.6 / 25.3 / 25.2 / 22.9 | 32 / 49 / 57 % | 0.93–1.09 | 0 | rejected | all targets pass, but needs a different deal for every seat and flips the three-player gap; step 09 is simpler |
| 08 | Finisher loses ties | 43.1 / 56.9 | 30.4 / 32.5 / 37.1 | 23.9 / 24.3 / 24.9 / 26.9 | 37 / 52 / 60 % | 0.92–1.08 | 2 | rejected | two-player seat gap 6.9 |
| 09 | Row of 3 guests with 2 and 3 players | 46.6 / 53.4 | 32.9 / 34.5 / 32.6 | 24.3 / 25.4 / 25.2 / 25.1 | 33 / 49 / 60 % | 0.91–1.09 | 1 | kept | three-player seats fixed; two players 46.6 : 53.4 |
| 10 | Different ending: everybody else gets one more turn | 53.0 / 47.0 | 36.7 / 31.7 / 31.6 | 28.5 / 24.1 / 24.6 / 22.7 | 33 / 49 / 58 % | 0.91–1.07 | 2 | rejected | starter gets ahead at 3 and 4 players |
| 11 | With 2 players the starter gets a fifth card | 49.4 / 50.6 | 32.9 / 34.5 / 32.6 | 24.3 / 25.4 / 25.2 / 25.1 | 33 / 49 / 60 % | 0.91–1.09 | 0 | kept | all targets pass |

Notes on honesty: step 02b was run after the others, to split a step that had changed two things at once. Step 04 raised the number of failed targets from 2 to 3, but it was kept because it fixed the worst problem (card strength) and the remaining seat gaps were solved by later steps.

## Final check

- `log/final-check.txt`: 20,000 games with a new seed, **all targets pass**.
- `log/final-check-stronger-bots.txt`: 10,000 games with planners that look twice as deep. Everything passes except one card: the weakest scare card has a win lift just below 0.90 (limit 0.90).

## More seeds (pass 2)

Five seeds with 20,000 games each (`log/final-check.txt`, `log/seed-*.txt`), 100,000 games in total: **all targets pass with every seed**. Average win share per seat: 49.9 / 50.1 with 2 players, 31.7 / 33.9 / 34.4 with 3, 23.7 / 24.7 / 26.1 / 25.5 with 4. The first seat is slightly weaker with 3 and 4 players, about 1.5 points below its fair share.

## Guests that wait too long (pass 2)

All three rulebook playtests noticed guests that stay in the row for a long time, so the wait is now measured in every run. A round is one turn of every player.

| Variant (3,000 games each) | 2 players: wait 6+ rounds | 3 players | 4 players | Side effect | Verdict |
|---|---|---|---|---|---|
| Rules as printed | 15.9 % | 3.5 % | 2.3 % | – | – |
| Finishing card counts 1 more when deciding who wins | 16.6 % | 3.3 % | 2.6 % | bigger gap between winner and loser | rejected |
| First card on a guest may not be a three | 16.0 % | 3.7 % | 2.7 % | seat gap 7.1 with 3 players, fewer choices | rejected |
| Finisher of a rival's guest draws 1 card | 15.1 % | 3.1 % | 2.2 % | weakest card below 0.90 | rejected |
| Finisher of a rival's guest scores 1 point | 15.7 % | 3.2 % | 2.2 % | extra bookkeeping | rejected |

None of them shortens the wait noticeably, so the rules stay. The wait is mostly a two-player effect. The rulebook tip about the first card was misleading and now explains how a strong first card locks a guest and how to break it.

## Tried and not used

- Finisher who hands a guest to a rival draws 1 or 2 cards (idea from a rulebook playtest: a guest with a safe leader can stay in the row for a long time). 3,500 games each: no measurable gain in real choices, seat balance slightly worse. Kept out; the weakness is listed in the README.

Early exploration used smaller runs (`log/try-*.txt`, 2,500 to 7,500 games); those runs only picked candidates, verdicts above come from the 10,000-game runs. Runs before `try-l` used an early guest table with a bug in the 4-player midnight pile; it was fixed before the recorded loop.
