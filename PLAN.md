# PLAN – treasure-hunt

- [x] H1 30 safe hiding places, 3 riddles each in Slovak and English, codes for every place. *Accept: test for count, uniqueness, forbidden places.*
- [x] H2 Own pictures for all places, 4 themes. *Accept: looked at every picture.*
- [x] H3 Hunt engine with 14 clue types by age, group game after every third clue. *Accept: independent solver finds the right next place.*
- [x] H4 Layout engine: measured text, overflow and overlap detection. *Accept: 0 issues in random hunts.*
- [x] H5 1,000 random hunts. *Accept: right next place, no repeats, dead ends or cut-off text.*
- [x] H6 Web app and landing page, SK/EN, one-file build, PDF in the browser. *Accept: browser tests, no network requests, pages looked at.*
- [x] H7 Fresh agents solve 10 hunts per age group. *Accept: answers compared with the key, unclear clues rewritten.*
- [x] H8 List of the 20 least certain clues. *Accept: NEISTE-STOPY.md.*

## Pass 2
- [x] H9 20 more solved hunts (50 in total) after the rewrites, some in English.
- [x] H10 Second audit of the riddles.
- [x] H11 A fresh agent tries the product as a parent. *Accept: every real error fixed, new tests for letter counting and one-line ciphers.*
