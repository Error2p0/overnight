# DECISIONS – treasure-hunt

- The page is one self-contained file (`dist/index.html`) with a strict content policy that forbids every network request. That is how "nothing leaves the browser" is enforced, not only promised.
- All pages are laid out by one engine in plain JavaScript. The preview, the PDF and the 1,000-hunt test use the same code, so the test sees the real text sizes.
- Ages 4–5 get pictures, jigsaws, shadows, paths and "find the one without a twin". The only words on their cards are for grown-ups in the plan. Team challenges are read aloud by a grown-up.
- Codes are written without accents, because diacritics would double the alphabet. The card says so.
- Logic clues speak only about card numbers, so no Slovak word needs declension.
- Jigsaw cards are printed whole with cutting lines; a grown-up cuts them. Printing shuffled pieces saves nothing and is harder to check.
- Slovak names are used only in the nominative ("Ahoj, Ema!"), because the page cannot decline every name.
- First heading font had no Slovak letters č, ď, ľ, ť; the glyph test caught it. Replaced by Baloo 2.
- First version of the overflow test missed overlapping texts; I saw it in the rendered PDF and added an overlap check.
- Solver test 1 (30 hunts, 150 cards, 3 fresh agents): 150 of 150 right. Audit of 180 riddles against all 30 places: 180 of 180 right, but 49 were rewritten because the wording was unnatural or a second answer was thinkable. The logic rule "not at the end of the row" was ambiguous and is now "not the last one".
- Solver test 2 (21 new hunts, 9 of them English, 3 fresh agents): 105 of 105 cards right, 51 hunts and 255 cards in total. It still found two real faults: a logic rule that can be read two ways ("not right next to number 5" when the answer could be 5 itself), solved only with the hint, and a letter grid printed over the code boxes on long answers. Both fixed, both now covered by tests. In the path cards the star was replaced by a ball, because the star marks hiding places.
- Riddle audit 2 (after the rewrites): Slovak 89 of 90, English 90 of 90 matched the intended place. The one miss was a real fault (a sock drawer riddle that fitted shoes). 22 weak riddles were rewritten. A third audit of the newest versions matched 23 of 23; two were polished once more.
- A fresh agent used the page and two printed hunts as a parent. All rows of the plan matched the cards. Fixed after it: Slovak CH, DZ and DŽ count as one letter in hints, the backwards cipher never wraps, a "what you need" list, page ranges for printing parts, no colour up to the paper edge, clearer Slovak. Added later: an ink-saving option. Not done: separate PDFs, page ranges solve that.
- An English-speaking fresh agent solved two printed hunts (17 of 17 cards) and corrected the English. Its best find: hints on code cards counted the letters of the place name, not of the decoded text. Fixed and tested.
- Known limit: the solvers are language models, not children.
- jsPDF updated from 3 to 4 because of published security problems in features we do not use.
- Payments are not connected. Prices are a proposal and the page says so.
