// Checks the engine against the printed rules and prints the card data for the comparison with cards.json.
#include "ghosts.hpp"
static int bad = 0; static void ok(bool c, const char* what) { printf("%s %s\n", c ? "ok  " : "FAIL", what); bad += !c; }
static Ghosts table(int np) { Rng r(5); Ghosts g(np, r); for (int p = 0; p < np; ++p) g.hn[p] = 0; return g; }
static int card(int type, int value) { for (int i = 0; i < 9; ++i) if (Ghosts::cfg.vals[i] == value) return type * 9 + i; return -1; }
int main() {
  Ghosts::cfg = FINAL(); const Config& c = Ghosts::cfg;
  { // the example from the rulebook: diva (nerve 7, fears chains), Adam has shadow 3, Eva plays chains 1 and shadow 3
    Ghosts g = table(2); g.row[0] = 5; g.cur = 0; g.hand[0][0] = int8_t(card(2, 3)); g.hn[0] = 1; g.apply(1);
    ok(g.fearSum[0][0] == 3 && g.cur == 1, "example: Adam scares for 3"); g.hand[1][0] = int8_t(card(0, 1)); g.hand[1][1] = int8_t(card(2, 3) + 1); g.hn[1] = 2; g.apply(1);
    ok(g.fearSum[0][1] == 2 && g.cur == 1 && g.extra == 1, "example: chains count 2, Eva may play on"); g.apply(1);
    ok(g.pts[1] == 4 && g.took[1] == 1 && g.cur == 0, "example: Eva wins the diva"); ok(g.hn[0] == 1 && Ghosts::val(g.hand[0][0]) == 3, "example: Adam takes his 3 back"); ok(g.row[0] != 5 && g.row[0] >= 0, "a new guest is revealed"); }
  { Ghosts g = table(3); g.row[0] = 0; g.cur = 2; g.fearSum[0][0] = 1; g.pileC[0][0][0] = int8_t(card(1, 1)); g.pileN[0][0] = 1; g.fearSum[0][1] = 2; g.pileC[0][1][0] = int8_t(card(1, 2)); g.pileN[0][1] = 1; g.hand[2][0] = int8_t(card(1, 1) + 1); g.hn[2] = 1; g.apply(1);
    ok(g.took[1] == 1, "finishing a guest can give him to a rival"); ok(g.hn[0] == 1 && g.hn[2] == 1, "both others take a card back"); }
  { Ghosts g = table(2); g.row[0] = 0; g.cur = 1; g.fearSum[0][0] = 2; g.pileC[0][0][0] = int8_t(card(1, 2)); g.pileN[0][0] = 1; g.hand[1][0] = int8_t(card(1, 2) + 1); g.hn[1] = 1; int before = g.dn; g.apply(1); ok(g.took[1] == 1, "finisher wins a tie"); ok(g.hn[1] == 1 && g.dn == before - 1, "a two draws one card"); }
  { Ghosts g = table(2); g.hn[0] = 0; for (int i = 0; i < 6; ++i) g.hand[0][g.hn[0]++] = int8_t(i); g.apply(0); ok(g.hn[0] == 7, "drawing stops at 7 cards"); g.cur = 0; int m[MAXMOVES], n = g.moves(m); ok(std::find(m, m + n, 0) == m + n, "with 7 cards drawing is not allowed"); }
  for (int np = 2; np <= 4; ++np) { bool good = true, order = true, ends = true; long turnsOk = 0;
    for (int s = 0; s < 3000; ++s) { Rng r(s + 1); Ghosts g(np, r); int n = g.gd; for (int i = 0; i < g.rowN; ++i) n += g.row[i] >= 0; good &= n == c.guests[np]; bool late = false; for (int i = 0; i < g.rowN; ++i) order &= !c.late[g.row[i]]; for (int i = g.gd - 1; i >= 0; --i) { bool l = c.late[g.gdeck[i]]; order &= !(late && !l); late |= l; }
      int k = 0; while (!g.over() && ++k < 2000) { int m[MAXMOVES]; int nm = g.moves(m); int cards = g.dn + g.xn; for (int p = 0; p < np; ++p) { cards += g.hn[p]; for (int q = 0; q < g.rowN; ++q) cards += g.pileN[q][p]; } good &= cards == 36; g.apply(m[r.below(nm)]); }
      ends &= g.over(); turnsOk += g.turnNo % np == 0 || g.over(); }
    char b[80]; snprintf(b, 80, "%d players: guest count, 36 cards always present", np); ok(good, b); snprintf(b, 80, "%d players: evening guests come before midnight guests", np); ok(order, b); snprintf(b, 80, "%d players: 3000 random games end", np); ok(ends, b); }
  printf("JSON {\"values\":["); for (int i = 0; i < 9; ++i) printf("%s%d", i ? "," : "", c.vals[i]); printf("],\"guests\":["); for (int i = 0; i < 18; ++i) printf("%s[%d,%d,%d,%d,%d]", i ? "," : "", c.nerve[i], c.value[i], c.fear[i], c.fam[i], c.late[i]); printf("]}\n");
  return bad;
}
