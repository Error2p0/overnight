// Fast seat check for one player count: seats <players> <games> [key=value ...]
#define main balance_main
#include "balance.cpp"
#undef main
int main(int argc, char** argv) { int np = atoi(argv[1]); long g = atol(argv[2]); Config c = FINAL(); for (int i = 3; i < argc; ++i) if (std::string(argv[i]) == "base") c = Config(); else setKey(c, argv[i]); Ghosts::cfg = c;
  auto s = play<Ghosts>(np, std::vector<Bot>(np, PLANNER), g, 12, 4242); printf("%dp:", np); for (int p = 0; p < np; ++p) printf(" %.1f", 100 * s.win[p] / s.games); printf("  halfway leader loses %.1f%%  turns %.1f  unfinished %ld\n", 100 * s.halfLeadLost / s.halfLeadGames, s.turns / s.games, s.unfinished); }
