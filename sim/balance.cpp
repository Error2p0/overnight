// Balance run for design B. Usage: balance <games per player count> [samples] [key=value ...]
// Prints every target with PASS/FAIL. Exit code = number of failed targets.
#include "ghosts.hpp"
static void setKey(Config& c, const std::string& kv) {
  auto e = kv.find('='); std::string k = kv.substr(0, e); std::vector<int> v; std::string x; for (char ch : kv.substr(e + 1) + ",") if (ch == ',') { v.push_back(std::stoi(x)); x.clear(); } else x += ch;
  auto arr = [&](int* a, size_t n) { for (size_t i = 0; i < n && i < v.size(); ++i) a[i] = v[i]; };
  if (k == "vals") arr(c.vals, 9); else if (k == "ability") arr(c.ability, 4); else if (k == "abv") arr(c.abv, 5); else if (k == "late") arr(c.late, 18); else if (k == "halves") c.halves = v[0]; else if (k == "nerve") arr(c.nerve, 18); else if (k == "value") arr(c.value, 18); else if (k == "fear") arr(c.fear, 18); else if (k == "fam") arr(c.fam, 18);
  else if (k == "guests") arr(c.guests + 2, 3); else if (k == "seat2") arr(c.seatBonus[2], 2); else if (k == "seat3") arr(c.seatBonus[3], 3); else if (k == "seat4") arr(c.seatBonus[4], 4);
  else if (k == "match") c.match = v[0]; else if (k == "row") c.row = v[0]; else if (k == "rows") arr(c.rowFor + 2, 3); else if (k == "start") c.handStart = v[0]; else if (k == "max") c.handMax = v[0]; else if (k == "draw") c.draw = v[0]; else if (k == "tie") c.tie = v[0];
  else if (k == "consol") c.consol = v[0]; else if (k == "finisher") c.finisherDraw = v[0]; else if (k == "open") c.openMax = v[0]; else if (k == "last") c.lastBonus = v[0]; else if (k == "finpts") c.finisherPts = v[0]; else if (k == "fammode") c.famMode = v[0]; else if (k == "fampts") c.famPts = v[0]; else if (k == "reshuffles") c.reshuffles = v[0]; else if (k == "equal") c.equalTurns = v[0];
  else { fprintf(stderr, "unknown key %s\n", k.c_str()); exit(99); }
}
int main(int argc, char** argv) {
  long games = argc > 1 ? atol(argv[1]) : 1000; int samples = argc > 2 ? atoi(argv[2]) : 16; uint64_t seed = 77; Config c = FINAL();
  for (int i = 3; i < argc; ++i) { std::string a = argv[i]; if (a.rfind("seed=", 0) == 0) seed = std::stoull(a.substr(5)); else if (a == "base") c = Config(); else setKey(c, a); }
  Ghosts::cfg = c; int fails = 0; auto check = [&](bool ok, const char* what, double v, const char* target) { printf("  %s %-34s %7.2f   (target %s)\n", ok ? "PASS" : "FAIL", what, v, target); fails += !ok; };
  std::vector<double> used(20), won(20); double lead = 0, leadG = 0; long total = 0, stuck = 0;
  for (int np = 2; np <= 4; ++np) {
    auto s = play<Ghosts>(np, std::vector<Bot>(np, PLANNER), games, samples, seed + np, true); total += s.games; stuck += s.unfinished; double worst = 0;
    printf("%d players: seats", np); for (int p = 0; p < np; ++p) { double w = 100 * s.win[p] / s.games; printf(" %.1f", w); worst = std::max(worst, std::abs(w - 100.0 / np)); }
    double ll = 100 * s.halfLeadLost / s.halfLeadGames; lead += s.halfLeadLost; leadG += s.halfLeadGames;
    printf(" | turns per player %.1f | avg score %.1f, winner-loser gap %.1f | options %.1f | real choices %.0f%%\n", s.turns / s.games, s.scoreSum / s.games, s.spread / s.games, s.options / s.decisions, 100.0 * s.real / s.decisions);
    printf("  guests wait %.1f rounds on average, %.1f%% of them 6 rounds or more\n", s.rowSum / s.rowCnt, 100 * s.rowLong / s.rowCnt);
    char b[64]; snprintf(b, 64, "%dp seat: largest gap to fair share", np); check(worst <= 3, b, worst, "<= 3 points"); snprintf(b, 64, "%dp halfway leader loses", np); check(ll >= 30, b, ll, ">= 30 %");
    for (int k = 0; k < 20; ++k) { used[k] += s.cardUsed[k]; won[k] += s.cardWon[k]; }
  }
  auto a = play<Ghosts>(2, {PLANNER, GREEDY}, games, samples, seed + 5), b = play<Ghosts>(2, {PLANNER, RANDOM}, games, samples, seed + 6); total += a.games + b.games; stuck += a.unfinished + b.unfinished;
  check(100 * a.botWin[PLANNER] / a.games >= 60, "2p strong beats greedy", 100 * a.botWin[PLANNER] / a.games, ">= 60 %"); check(100 * b.botWin[PLANNER] / b.games >= 80, "2p strong beats random", 100 * b.botWin[PLANNER] / b.games, ">= 80 %");
  int copies[5]{}; for (int v : c.vals) ++copies[v - 1]; double mean = 0; for (double u : used) mean += u; mean /= 36;
  double lo = 9, hi = 0, hw = 0, lw = 9; printf("  cards: plays per copy relative to average / win lift when played\n");
  for (int t = 0; t < 4; ++t) { printf("    type %d:", t); for (int v = 0; v < 5; ++v) if (copies[v]) { double u = used[t * 5 + v] / copies[v] / mean, w = won[t * 5 + v] / std::max(1.0, used[t * 5 + v]); printf("  [%d] %.2f/%.3f", v + 1, u, w); lo = std::min(lo, u); hi = std::max(hi, u); hw = std::max(hw, w); lw = std::min(lw, w); } printf("\n"); }
  check(lo >= 0.6, "least used card (1 = average)", lo, ">= 0.60"); check(hi <= 1.5, "most used card (1 = average)", hi, "<= 1.50"); check(hw <= 1.15, "strongest card: win lift", hw, "<= 1.15"); check(lw >= 0.9, "weakest card: win lift", lw, ">= 0.90");
  check(stuck == 0, "games that did not end", double(stuck), "0"); printf("%ld games, %d failed targets\n", total, fails); return fails;
}
