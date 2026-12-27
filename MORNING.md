# Good morning

All four projects are built, tested and pushed. Each was cloned fresh at the end; all four installed, passed their tests and built from their READMEs.

**If you want to play the murder mystery yourself:** do not open the folder `SPOILERS/`, and do not expand the tool outputs of this session. The story was tested there and some outputs name the murderer.

| Project | Status | How to open it | Test results | Biggest weakness |
|---|---|---|---|---|
| **1. Murder mystery** „Vražda na Vdovinom štíte“, branch `murder-mystery` | Ready to print, 23 PDFs | `tlac/sprievodca-hostitela.pdf`. It explains everything else and reveals nothing. | 23 of 23 checks pass. 17 test games. On the final story, with 8, 7 and 6 guests, 10 of 18 innocent players (56 %) named the murderer and nobody was more than 45 % sure before round 3. | Only language models have played it. Careful players solved it far more often than casual ones, and single games ranged from 40 to 83 %. |
| **2. Card game** „Posledný zhasne“, branch `card-game` | Ready to print and play | `pdf/pravidla.pdf`, then `pdf/karty.pdf` | All tests pass. 100,000 simulated games with five seeds meet every balance target. 3 games played from the rulebook alone. | A guest with a clear leader can stay on the table for long: with 2 players, 16 % wait six rounds or more. Four rule changes did not help. **One failed check:** with bots that think deeper, the weakest card falls just below the limit. |
| **3. Treasure hunt** „Stopovačka“, branch `treasure-hunt` | Works, everything is free, payments not connected | `dist/index.html` in a browser, or finished PDFs in `samples/` | 20 of 20 tests pass, including 1,000 random hunts. Fresh agents solved 51 hunts, all 255 cards right. | No child has tried it. `NEISTE-STOPY.md` lists the 20 clues I trust least. |
| **4. Invoice reader** „Jasná faktúra“, branch `invoice-reader` | Works, everything is free, payments not connected | `dist/index.html` in a browser, then „Pozrieť ukážku“ | 28 of 28 tests pass. Sums match all 9 official Peppol examples to the cent. All 154 official rule statements tested agree. An independent script compared 2,151 exported cells with the source files and found no difference. | It has never seen a real invoice from a Slovak supplier. It does not make a file for the VAT control statement (kontrolný výkaz) or convert currencies. |

To get a project: `git clone -b <branch> --single-branch <repo url> <folder>`

## What you must check yourself

1. **Murder mystery:** print one booklet first and check the folding. Then play it once with friends before giving it to anyone else.
2. **Card game:** print one page at 100 % and measure a card (63 × 88 mm). Play one game with 2 people and watch whether guests get stuck.
3. **Treasure hunt:** try one hunt with a real child in each age group, starting with the 20 uncertain clues.
4. **Invoice reader:** open 5 to 10 of your own supplier invoices and compare them with the PDFs. Let your accountant read the Slovak explanations and the VAT summary. I am not an accountant or a tax adviser.
5. **Before publishing anything:** the names Stopovačka and Jasná faktúra were not checked for trademarks or free domains. Prices are only my proposal.

## Which one to continue with: the invoice reader

- It solves a problem people have at work, every month, not once a year.
- It is the best tested: there are official rules to compare with, not only opinions.
- As far as I know, Slovakia makes e-invoices between companies mandatory from January 2027. I could not check this tonight, so please confirm it first. If it is true, the timing is unusually good.

Next step: ten real invoices from two or three companies or one accountant.

## Honest notes

- I finished before the 12:00 stop. What is left needs real people, real children and real invoices.
- About two hours of the night were lost to the usage limit of the account.
- The games of the murder mystery before number 15 tested older versions. After game 17 nothing in the story changed.
- The last wording changes in the card game rulebook and two riddles were not tested again.
