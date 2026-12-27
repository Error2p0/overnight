// Common engine: RNG, bots (random, greedy, planner) and match statistics.
// A Game type provides: np, over(), moves(int*), apply(int), score(p), determinize(viewer,rng),
// greedy(rng), cur, turns, card usage hooks.
#pragma once
#include <algorithm>
#include <array>
#include <atomic>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <mutex>
#include <string>
#include <thread>
#include <vector>

struct Rng {
  uint64_t s;
  explicit Rng(uint64_t seed = 1) : s(seed * 0x9E3779B97F4A7C15ull + 0x1234567) { next(); next(); }
  uint64_t next() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; }
  int below(int n) { return int((next() >> 11) % uint64_t(n)); }
  double unit() { return double(next() >> 11) / 9007199254740992.0; }
  template <class T> void shuffle(T* a, int n) { for (int i = n - 1; i > 0; --i) std::swap(a[i], a[below(i + 1)]); }
};

enum Bot { RANDOM, GREEDY, PLANNER };
constexpr int MAXMOVES = 256;

// Win share: ties split the win.
template <class G> void winShare(const G& g, double* w) {
  double best = -1e9; int n = 0;
  for (int p = 0; p < g.np; ++p) best = std::max(best, g.score(p));
  for (int p = 0; p < g.np; ++p) if (g.score(p) > best - 1e-9) ++n;
  for (int p = 0; p < g.np; ++p) w[p] = g.score(p) > best - 1e-9 ? 1.0 / n : 0;
}

struct Decision { int n; double best, second, mean; int close = 0; };

// Looks ahead: plays every option to the end several times with sampled hidden cards.
template <class G> int plan(const G& g, Rng& rng, int samples, Decision* d = nullptr) {
  int mv[MAXMOVES]; int n = g.moves(mv);
  if (n == 1) { if (d) *d = {1, 0, 0, 0, 1}; return mv[0]; }
  int me = g.cur; double val[MAXMOVES] = {0}; int cnt[MAXMOVES] = {0};
  bool alive[MAXMOVES]; std::fill(alive, alive + n, true); int left = n;
  auto run = [&](int i, uint64_t seed) {
    Rng r(seed); G s = g; s.determinize(me, r); s.apply(mv[i]);
    int guard = 0; int m2[MAXMOVES];
    while (!s.over() && ++guard < 600) {
      if (r.below(8) == 0) { int k = s.moves(m2); s.apply(m2[r.below(k)]); } else s.apply(s.greedy(r));
    }
    double w[4]; winShare(s, w); double mine = s.score(me), opp = -1e9;
    for (int p = 0; p < s.np; ++p) if (p != me) opp = std::max(opp, s.score(p));
    val[i] += w[me] + 0.02 * std::max(-12.0, std::min(12.0, mine - opp)); ++cnt[i];
  };
  // successive halving: drop the weaker half after each stage, common random numbers
  int stage = std::max(4, samples / 4);
  while (true) {
    for (int k = 0; k < stage; ++k) { uint64_t seed = rng.next(); for (int i = 0; i < n; ++i) if (alive[i]) run(i, seed); }
    if (left <= 3 || stage >= samples) break;
    std::vector<int> id; for (int i = 0; i < n; ++i) if (alive[i]) id.push_back(i);
    std::sort(id.begin(), id.end(), [&](int a, int b) { return val[a] / cnt[a] > val[b] / cnt[b]; });
    for (size_t j = std::max<size_t>(3, (id.size() + 1) / 2); j < id.size(); ++j) { alive[id[j]] = false; --left; }
    stage *= 2;
  }
  int b = -1; double bv = -1e9, sv = -1e9, sum = 0;
  for (int i = 0; i < n; ++i) { double v = val[i] / cnt[i]; sum += v; if (v > bv && alive[i]) { sv = bv; bv = v; b = i; } else if (v > sv) sv = v; }
  if (d) { *d = {n, bv, sv, sum / n, 0}; for (int i = 0; i < n; ++i) d->close += val[i] / cnt[i] > bv - 0.08; }
  return mv[b];
}

template <class G> int choose(const G& g, Bot b, Rng& r, int samples, Decision* d = nullptr) {
  if (b == PLANNER) return plan(g, r, samples, d);
  if (b == GREEDY) return g.greedy(r);
  int mv[MAXMOVES]; int n = g.moves(mv); return mv[r.below(n)];
}

struct Stats {
  long games = 0, unfinished = 0; double win[4] = {0}, botWin[3] = {0}, botSeats[3] = {0};
  double turns = 0, halfLeadLost = 0, halfLeadGames = 0, spread = 0, scoreSum = 0;
  long decisions = 0, real = 0; double options = 0, close = 0;
  double rowSum = 0, rowCnt = 0, rowLong = 0;          // how many rounds a guest waits in the row; long = 6 rounds or more
  std::vector<double> cardUsed, cardWon, cardHeld;   // per card kind
  void add(const Stats& o) {
    games += o.games; unfinished += o.unfinished; turns += o.turns; halfLeadLost += o.halfLeadLost; halfLeadGames += o.halfLeadGames;
    spread += o.spread; scoreSum += o.scoreSum; decisions += o.decisions; real += o.real; options += o.options; close += o.close;
    rowSum += o.rowSum; rowCnt += o.rowCnt; rowLong += o.rowLong;
    for (int i = 0; i < 4; ++i) win[i] += o.win[i];
    for (int i = 0; i < 3; ++i) { botWin[i] += o.botWin[i]; botSeats[i] += o.botSeats[i]; }
    if (cardUsed.size() < o.cardUsed.size()) { cardUsed.resize(o.cardUsed.size()); cardWon.resize(o.cardUsed.size()); cardHeld.resize(o.cardUsed.size()); }
    for (size_t i = 0; i < o.cardUsed.size(); ++i) { cardUsed[i] += o.cardUsed[i]; cardWon[i] += o.cardWon[i]; cardHeld[i] += o.cardHeld[i]; }
  }
};

// Plays `games` games; bots[] are rotated over the seats so seat and bot strength do not mix.
template <class G> Stats play(int np, std::vector<Bot> bots, long games, int samples, uint64_t seed, bool measure = false, int threads = 0) {
  if (!threads) threads = std::max(1u, std::thread::hardware_concurrency());
  std::atomic<long> nextGame{0}; Stats total; std::mutex mu; std::vector<std::thread> pool;
  for (int t = 0; t < threads; ++t) pool.emplace_back([&] {
    Stats st;
    for (long gi; (gi = nextGame++) < games;) {
      Rng r(seed * 1000003ull + uint64_t(gi) * 7919ull + 17); G g(np, r);
      Bot seat[4]; for (int p = 0; p < np; ++p) seat[p] = bots[(p + gi) % np];
      std::vector<std::array<double, 4>> hist; int guard = 0;
      while (!g.over() && ++guard < 1000) {
        Decision d{0, 0, 0, 0, 0}; bool m = measure && seat[g.cur] == PLANNER;
        int mv = choose(g, seat[g.cur], r, samples, m ? &d : nullptr);
        if (m) { ++st.decisions; st.options += d.n;
          // a real choice: at least two options close at the top, while picking blindly clearly hurts
          if (d.n >= 3 && d.best - d.second < 0.08 && d.best - d.mean > 0.06) { ++st.real; st.close += d.close; } }
        g.apply(mv); std::array<double, 4> s{}; for (int p = 0; p < np; ++p) s[p] = g.score(p); hist.push_back(s);
      }
      if (guard >= 1000) ++st.unfinished;
      double w[4]; winShare(g, w); ++st.games; st.turns += double(hist.size()) / np;
      double hi = -1e9, lo = 1e9;
      for (int p = 0; p < np; ++p) { st.win[p] += w[p]; st.botWin[seat[p]] += w[p]; ++st.botSeats[seat[p]]; hi = std::max(hi, g.score(p)); lo = std::min(lo, g.score(p)); st.scoreSum += g.score(p) / np; }
      st.spread += hi - lo;
      if (!hist.empty()) { auto& h = hist[hist.size() / 2]; int lead = 0, ties = 0; for (int p = 1; p < np; ++p) if (h[p] > h[lead]) lead = p; for (int p = 0; p < np; ++p) if (h[p] == h[lead]) ++ties;
        if (ties == 1) { ++st.halfLeadGames; st.halfLeadLost += 1 - w[lead]; } }
      g.collect(st, w);
    }
    std::lock_guard<std::mutex> l(mu); total.add(st);
  });
  for (auto& t : pool) t.join();
  return total;
}
