// Three candidate designs with different mechanics. All use 54 cards.
#pragma once
#include "engine.hpp"

// ---------------------------------------------------------------------------
// A "Night shift": simultaneous bidding. 18 guests, 4 identical hands of 1-9.
// Two guests per round, the highest bid picks first, second highest takes the other; equal bids cancel.
struct DesignA {
  int np, cur = 0, round = 0; int8_t guest[18]; bool used[4][10]{}; int bid[4]; int pts[4]{};
  DesignA(int n, Rng& r) : np(n) { for (int i = 0; i < 18; ++i) guest[i] = int8_t(i % 9 - 1); r.shuffle(guest, 18); }
  bool over() const { return round >= 9; }
  int moves(int* m) const { int n = 0; for (int v = 1; v <= 9; ++v) if (!used[cur][v]) m[n++] = v; return n; }
  void apply(int v) {
    bid[cur] = v; used[cur][v] = true; if (++cur < np) return; cur = 0;
    int cnt[10]{}; for (int p = 0; p < np; ++p) ++cnt[bid[p]];
    int a = guest[2 * round], b = guest[2 * round + 1]; if (a < b) std::swap(a, b);
    int got = 0; for (int v = 9; v >= 1 && got < 2; --v) if (cnt[v] == 1) for (int p = 0; p < np; ++p) if (bid[p] == v) pts[p] += got++ ? b : a;
    ++round;
  }
  double score(int p) const { return pts[p]; }
  void determinize(int me, Rng& r) {   // bids already chosen this round are hidden
    for (int p = 0; p < me; ++p) { used[p][bid[p]] = false; int m[10], n = 0; for (int v = 1; v <= 9; ++v) if (!used[p][v]) m[n++] = v; bid[p] = m[r.below(n)]; used[p][bid[p]] = true; }
    r.shuffle(guest + 2 * round + 2, 18 - 2 * round - 2);
  }
  int greedy(Rng& r) const { int m[10]; int n = moves(m); int a = std::max(guest[2 * round], guest[2 * round + 1]); int t = int((a + 1) / 8.0 * (n - 1) + r.unit() * 1.6 - 0.3); return m[std::max(0, std::min(n - 1, t))]; }
  void collect(Stats&, const double*) const {}
};

// ---------------------------------------------------------------------------
// C "Collectors": every card is a guest and a resource. Take cards from a row of five, or scare a guest from
// your hand by discarding cards of the type he fears. Score points plus sets.
struct DesignC {
  int np, cur = 0; int deck[54], dn = 54; int row[5]; int hand[4][10], hn[4]{}; int pts[4]{}, fam[4][3]{}; int disc[54], xn = 0; int t = 0; bool fin = false;
  static int type(int c) { return c % 3; } static int need(int c) { return 1 + (c / 3) % 3; } static int family(int c) { return (c / 9) % 3; }
  DesignC(int n, Rng& r) : np(n) { for (int i = 0; i < 54; ++i) deck[i] = i; r.shuffle(deck, 54); for (int& c : row) c = deck[--dn]; for (int p = 0; p < np; ++p) for (int k = 0; k < 3; ++k) hand[p][hn[p]++] = deck[--dn]; }
  bool over() const { return fin; }
  int moves(int* m) const {
    int n = 0; if (hn[cur] < 8) { for (int i = 0; i < 5; ++i) if (row[i] >= 0) m[n++] = i; }
    for (int i = 0; i < hn[cur]; ++i) { int c = hand[cur][i], k = 0; for (int j = 0; j < hn[cur]; ++j) if (j != i && type(hand[cur][j]) == type(c)) ++k; if (k >= need(c)) m[n++] = 10 + i; }
    if (!n) m[n++] = 99; return n;
  }
  void apply(int m) {
    if (m < 5) { hand[cur][hn[cur]++] = row[m]; row[m] = dn ? deck[--dn] : -1; }
    else if (m < 99) { int i = m - 10, c = hand[cur][i], k = need(c); pts[cur] += 1 + 2 * need(c); ++fam[cur][family(c)]; hand[cur][i] = hand[cur][--hn[cur]];
      for (int j = hn[cur] - 1; j >= 0 && k; --j) if (type(hand[cur][j]) == type(c)) { hand[cur][j] = hand[cur][--hn[cur]]; --k; } }
    if (++cur == np) { cur = 0; ++t; bool empty = !dn; for (int c : row) empty &= c < 0; if (!dn || t > 40) fin = true; (void)empty; }
  }
  double score(int p) const { int s = pts[p]; for (int f : fam[p]) s += f >= 3 ? 4 : 0; return s; }
  void determinize(int me, Rng& r) { int pool[54], n = 0; for (int i = 0; i < dn; ++i) pool[n++] = deck[i]; for (int p = 0; p < np; ++p) if (p != me) for (int i = 0; i < hn[p]; ++i) pool[n++] = hand[p][i];
    r.shuffle(pool, n); for (int i = 0; i < dn; ++i) deck[i] = pool[--n]; for (int p = 0; p < np; ++p) if (p != me) for (int i = 0; i < hn[p]; ++i) hand[p][i] = pool[--n]; }
  int greedy(Rng& r) const { int m[64]; int n = moves(m); int b = m[0]; double bv = -1e9; for (int i = 0; i < n; ++i) { double v = r.unit() * .3; if (m[i] >= 10 && m[i] < 99) v += 5 + need(hand[cur][m[i] - 10]); else if (m[i] < 5) for (int j = 0; j < hn[cur]; ++j) v += type(hand[cur][j]) == type(row[m[i]]); if (v > bv) { bv = v; b = m[i]; } } return b; }
  void collect(Stats&, const double*) const {}
};
