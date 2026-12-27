// Compares the three candidate designs. Usage: compare [games]
#include "designs.hpp"
#include "ghosts.hpp"
template <class G> void run(const char* name, long games) {
  printf("\n== %s\n", name);
  for (int np = 2; np <= 4; ++np) {
    auto s = play<G>(np, std::vector<Bot>(np, PLANNER), games, 24, 11 + np, true);
    printf("%dp planners: turns/player %.1f, options %.1f, real choices %.1f%% = %.1f per player per game with %.1f good options each, halfway leader loses %.1f%%, seats", np, s.turns / s.games, s.options / s.decisions, 100.0 * s.real / s.decisions, double(s.real) / s.games / np, s.close / std::max(1L, s.real), 100 * s.halfLeadLost / std::max(1.0, s.halfLeadGames));
    for (int p = 0; p < np; ++p) printf(" %.1f", 100 * s.win[p] / s.games); printf("  unfinished %ld\n", s.unfinished);
  }
  auto a = play<G>(2, {PLANNER, GREEDY}, games, 24, 5), b = play<G>(2, {PLANNER, RANDOM}, games, 24, 6), c = play<G>(2, {GREEDY, RANDOM}, games, 24, 7);
  printf("2p planner beats greedy %.1f%%, random %.1f%%; greedy beats random %.1f%%\n", 100 * a.botWin[PLANNER] / a.games, 100 * b.botWin[PLANNER] / b.games, 100 * c.botWin[GREEDY] / c.games);
}
int main(int argc, char** argv) { long g = argc > 1 ? atol(argv[1]) : 600; run<DesignA>("A Night shift (simultaneous bidding)", g); run<Ghosts>("B Last straw (shared fear, majority)", g); run<DesignC>("C Collectors (cards are guests and resources)", g); }
