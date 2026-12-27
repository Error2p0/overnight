// Design B "Last straw": ghosts pile scare cards on guests lying in a shared row. Every ghost plays to its own side
// of the guest. When the fear reaches the guest's nerve he runs away, and the ghost who scared him most takes him.
#pragma once
#include "engine.hpp"

struct Config {
  std::string name = "base";
  int vals[9] = {1, 1, 1, 2, 2, 2, 3, 3, 4};   // values of the nine cards of each scare type
  int ability[4] = {0, 0, 0, 0};               // 0 none, 1 draw a card, 2 chase away the lowest rival card, 3 peek/slide own card, 4 play one more card
  int abv[5] = {0, 0, 0, 0, 0};                // ability by card value (added to the ability by type)
  int halves = 0;                              // 1 = cheap guests come first, valuable guests after midnight
  int match = 1;                               // extra fear when the type is what the guest is afraid of
  int nerve[18], value[18], fear[18], fam[18], late[18];
  int row = 4, handStart = 4, handMax = 7, draw = 2;
  int seatBonus[5][4] = {{0}};                 // extra starting cards per seat, by player count
  int guests[5] = {0, 0, 12, 15, 18};          // guests used per player count
  int tie = 1;                                 // 1 = the ghost who completed the fear wins ties, 0 = the other one
  int consol = 0;                              // 0 none, 1 losers take back their best card, 2 losers draw a card
  int finisherDraw = 0;                        // finisher who does not win draws cards
  int openMax = 3;                             // highest card allowed as the first card on a guest
  int lastBonus = 0;                           // the finishing card counts this much more when deciding who takes the guest
  int finisherPts = 0;                         // finisher who does not win scores points
  int famMode = 1, famPts = 3;                 // 1 = every trio of different families, 2 = most of a family, 3 = growing sets
  int reshuffles = 99;                         // how often the discard pile may be reshuffled
  int equalTurns = 1;                          // end: 1 = finish the round, 0 = at once, 2 = everybody else gets one more turn
  int rowFor[5] = {0, 0, 0, 0, 0};             // row size per player count (0 = use row)
  Config() {
    static const int nv[18] = {4, 5, 5, 6, 6, 7, 7, 8, 9, 4, 5, 6, 6, 7, 7, 8, 8, 9}, va[18] = {2, 2, 3, 3, 3, 4, 4, 5, 6, 2, 3, 3, 3, 4, 4, 5, 5, 6};
    static const int fe[18] = {0, 3, 1, 2, 0, 0, 1, 0, 3, 1, 1, 2, 3, 3, 2, 1, 0, 2}, fa[18] = {0, 1, 0, 0, 1, 0, 0, 2, 0, 2, 1, 2, 2, 1, 1, 2, 2, 1};
    for (int i = 0; i < 18; ++i) { nerve[i] = nv[i]; value[i] = va[i]; fear[i] = fe[i]; fam[i] = fa[i]; late[i] = va[i] >= 4; }
  }
};

// The rules as printed. Every accepted step of the balance loop is recorded in log/balance.md.
inline Config FINAL() { 
  Config c; c.name = "final";
  const int v[9] = {1, 1, 1, 2, 2, 2, 3, 3, 3}; std::copy(v, v + 9, c.vals);   // step 1: no fours
  c.abv[0] = 4; c.abv[1] = 1;                                                  // steps 3 and 4: ones play on, twos draw
  c.halves = 1; c.consol = 1;                                                  // steps 5 and 6
  c.rowFor[2] = 3; c.rowFor[3] = 3; c.rowFor[4] = 4;                           // step 9
  c.seatBonus[2][0] = 1;                                                       // step 11: the starter gets one more card with 2 players
  return c;
 }

struct Ghosts {
  static inline Config cfg;
  int8_t np, cur = 0, rowN, gd = 0, dn = 0, xn = 0, shuffles = 0; bool last = false, fin = false; int8_t extra = 0, more = -1;
  int8_t gdeck[18], row[5], deck[36], disc[36], hand[4][12], hn[4]{}, pileC[5][4][12], pileN[5][4]{}, fearSum[5][4]{}, pts[4]{}, famc[4][3]{}, took[4]{}; int16_t turnNo = 0;
  uint16_t playedKind[4][20]{}; int16_t born[5]{}, waitSum = 0, waitCnt = 0, waitLong = 0;
  void leaves(int s) { int w = turnNo + 1 - born[s]; waitSum = int16_t(waitSum + w); ++waitCnt; waitLong += w >= 6 * np; born[s] = int16_t(turnNo + 1); }
  static int type(int c) { return c / 9; } static int val(int c) { return cfg.vals[c % 9]; }
  static int kind(int c) { return type(c) * 5 + val(c) - 1; }
  static int abil(int c) { int a = cfg.ability[type(c)]; return a ? a : cfg.abv[val(c) - 1]; }
  static int fearOf(int c, int g) { return val(c) + (type(c) == cfg.fear[g] ? cfg.match : 0); }
  Rng rr{1};
  Ghosts(int n, Rng& r) : np(int8_t(n)), rowN(int8_t(cfg.rowFor[n] ? cfg.rowFor[n] : cfg.row)), rr(r.next()) {
    int8_t all[18]; for (int i = 0; i < 18; ++i) all[i] = int8_t(i); r.shuffle(all, 18); gd = int8_t(cfg.guests[n]);
    if (cfg.halves) { // guests are dealt from the end of gdeck: first the lower half by value, then the upper half; guests set aside come evenly from both
      int8_t lo[18], hi[18]; int a = 0, b = 0; for (int i = 0; i < 18; ++i) (cfg.late[all[i]] ? hi[b++] : lo[a++]) = all[i];
      int h = gd / 2; for (int i = 0; i < h; ++i) gdeck[i] = hi[i]; for (int i = 0; i < gd - h; ++i) gdeck[h + i] = lo[i];
    } else std::copy(all, all + gd, gdeck);
    for (int i = 0; i < 36; ++i) deck[i] = int8_t(i); r.shuffle(deck, 36); dn = 36;
    for (int i = 0; i < 5; ++i) row[i] = i < rowN && gd ? gdeck[--gd] : -1;
    for (int p = 0; p < np; ++p) for (int k = 0; k < cfg.handStart + cfg.seatBonus[n][p]; ++k) drawCard(p);
  }
  void drawCard(int p) {
    if (hn[p] >= cfg.handMax) return;
    if (!dn) { if (shuffles >= cfg.reshuffles) { last = true; return; } ++shuffles; std::copy(disc, disc + xn, deck); dn = xn; xn = 0; rr.shuffle(deck, dn); if (!dn) return; }
    hand[p][hn[p]++] = deck[--dn];
  }
  bool over() const { return fin; }
  bool allowed(int c, int s) const { if (val(c) <= cfg.openMax) return true; for (int p = 0; p < np; ++p) if (pileN[s][p]) return true; return false; }
  int total(int s) const { int t = 0; for (int p = 0; p < np; ++p) t += fearSum[s][p]; return t; }
  bool canDraw() const { return hn[cur] < cfg.handMax && !extra && (dn || (xn && shuffles < cfg.reshuffles)); }
  // move: 0 = draw, 1 + 5*i + s = play hand card i on slot s, 200 = pass
  int moves(int* m) const {
    int n = 0; if (canDraw()) m[n++] = 0;
    if (extra) m[n++] = 200;
    uint32_t seen = 0;
    for (int i = 0; i < hn[cur]; ++i) { int k = kind(hand[cur][i]); if (seen >> k & 1) continue; seen |= 1u << k; for (int s = 0; s < rowN; ++s) if (row[s] >= 0 && allowed(hand[cur][i], s)) m[n++] = 1 + 5 * i + s; }
    if (!n) m[n++] = 200; return n;
  }
  void endTurn() {
    extra = 0; ++turnNo;
    bool gap = false; int left = 0; for (int s = 0; s < rowN; ++s) if (row[s] < 0) gap = true; else ++left;
    if (gap && !gd) last = true;
    cur = int8_t((cur + 1) % np);
    if (cfg.equalTurns == 2) { if (last && more < 0) more = int8_t(np - 1); else if (more > 0) --more; if (more == 0) fin = true; if (!left) fin = true; }
    else if ((last && (!cfg.equalTurns || cur == 0)) || !left) fin = true;
    if (turnNo > 400) fin = true;
  }
  void flee(int s, int by) {
    leaves(s); fearSum[s][by] = int8_t(fearSum[s][by] + cfg.lastBonus);
    int best = -1, w = by; for (int p = 0; p < np; ++p) best = std::max<int>(best, fearSum[s][p]);
    if (fearSum[s][by] == best && cfg.tie) w = by; else for (int k = 1; k <= np; ++k) { int p = (by + k) % np; if (fearSum[s][p] == best) { w = p; break; } }
    int g = row[s]; goneMask |= 1u << g; pts[w] = int8_t(pts[w] + cfg.value[g]); ++famc[w][cfg.fam[g]]; ++took[w];
    for (int p = 0; p < np; ++p) {
      if (cfg.consol == 1 && p != w && pileN[s][p] && hn[p] < cfg.handMax) { int bi = 0; for (int i = 1; i < pileN[s][p]; ++i) if (val(pileC[s][p][i]) > val(pileC[s][p][bi])) bi = i; hand[p][hn[p]++] = pileC[s][p][bi]; pileC[s][p][bi] = pileC[s][p][--pileN[s][p]]; }
      for (int i = 0; i < pileN[s][p]; ++i) disc[xn++] = pileC[s][p][i];
    }
    for (int p = 0; p < np; ++p) { if (cfg.consol == 2 && p != w && pileN[s][p]) drawCard(p); pileN[s][p] = 0; fearSum[s][p] = 0; }
    if (w != by) pts[by] = int8_t(pts[by] + cfg.finisherPts);
    if (cfg.finisherDraw && w != by) for (int k = 0; k < cfg.finisherDraw; ++k) drawCard(by);
    row[s] = gd ? gdeck[--gd] : -1;
  }
  void apply(int m) {
    if (m == 200) { endTurn(); return; }
    if (m == 0) { for (int k = 0; k < cfg.draw; ++k) drawCard(cur); endTurn(); return; }
    --m; int i = m / 5, s = m % 5, p = cur, c = hand[p][i]; hand[p][i] = hand[p][--hn[p]]; ++playedKind[p][kind(c)];
    int ab = abil(c);
    pileC[s][p][pileN[s][p]++] = int8_t(c); fearSum[s][p] = int8_t(fearSum[s][p] + fearOf(c, row[s]));
    if (ab == 2) { int bp = -1, bi = 0, bf = 99; for (int q = 0; q < np; ++q) if (q != p) for (int j = 0; j < pileN[s][q]; ++j) { int f = fearOf(pileC[s][q][j], row[s]); if (f < bf || (f == bf && fearSum[s][q] > fearSum[s][bp])) { bf = f; bp = q; bi = j; } }
      if (bp >= 0) { disc[xn++] = pileC[s][bp][bi]; pileC[s][bp][bi] = pileC[s][bp][--pileN[s][bp]]; fearSum[s][bp] = int8_t(fearSum[s][bp] - bf); } }
    if (total(s) >= cfg.nerve[row[s]]) flee(s, p);
    if (ab == 1) drawCard(p);
    if (ab == 4 && !extra && hn[p] && !fin) { bool any = false; for (int k = 0; k < rowN; ++k) any |= row[k] >= 0; if (any) { extra = 1; return; } }
    endTurn();
  }
  double famScore(const int8_t* f) const {
    if (cfg.famMode == 1) return cfg.famPts * std::min({f[0], f[1], f[2]});
    if (cfg.famMode == 3) { double s = 0; for (int i = 0; i < 3; ++i) s += f[i] * (f[i] - 1) / 2.0 * cfg.famPts; return s; }
    return 0;
  }
  double score(int p) const {
    double s = pts[p] + famScore(famc[p]);
    if (cfg.famMode == 2) for (int f = 0; f < 3; ++f) { int b = 0, n = 0; for (int q = 0; q < np; ++q) b = std::max<int>(b, famc[q][f]); if (b && famc[p][f] == b) { for (int q = 0; q < np; ++q) n += famc[q][f] == b; s += double(cfg.famPts) / n; } }
    return s + took[p] * 0.001;                 // tie break: more guests
  }
  void determinize(int me, Rng& r) {
    int8_t pool[36]; int n = 0; for (int i = 0; i < dn; ++i) pool[n++] = deck[i]; for (int p = 0; p < np; ++p) if (p != me) for (int i = 0; i < hn[p]; ++i) pool[n++] = hand[p][i];
    r.shuffle(pool, n); for (int i = 0; i < dn; ++i) deck[i] = pool[--n]; for (int p = 0; p < np; ++p) if (p != me) for (int i = 0; i < hn[p]; ++i) hand[p][i] = pool[--n];
    if (gd) { // guests that were set aside are unknown too
      int8_t all[18]; int k = 0; bool seen[18]{}; for (int i = 0; i < rowN; ++i) if (row[i] >= 0) seen[row[i]] = true; for (int i = 0; i < 18; ++i) if (!seen[i] && !gone(i)) all[k++] = int8_t(i);
      r.shuffle(all, k);
      if (cfg.halves) { int h = std::min<int>(gd, cfg.guests[np] / 2), a = 0, b = h; for (int i = 0; i < k; ++i) if (cfg.late[all[i]]) { if (a < h) gdeck[a++] = all[i]; } else if (b < gd) gdeck[b++] = all[i]; }
      else for (int i = 0; i < gd; ++i) gdeck[i] = all[i]; }
    rr = Rng(r.next());
  }
  uint32_t goneMask = 0; bool gone(int g) const { return goneMask >> g & 1; }
  double guestWorth(int p, int g) const { int8_t f[3] = {famc[p][0], famc[p][1], famc[p][2]}; double a = famScore(f); ++f[cfg.fam[g]]; double v = cfg.value[g] + (famScore(f) - a); if (cfg.famMode == 2) v += cfg.famPts * 0.3; if (cfg.famMode == 1) v += 0.6; return v; }
  // Greedy: takes the best guest it can finish now, otherwise adds to the guest where its share is worth most.
  int greedy(Rng& r) const {
    const int p = cur; double bv = -1e9; int b = 200; bool any = false;
    double w[5]; int tot[5], my[5], op[5];
    for (int s = 0; s < rowN; ++s) if (row[s] >= 0) { w[s] = guestWorth(p, row[s]); tot[s] = 0; op[s] = 0; my[s] = fearSum[s][p]; for (int q = 0; q < np; ++q) { tot[s] += fearSum[s][q]; if (q != p) op[s] = std::max<int>(op[s], fearSum[s][q]); } }
    if (canDraw()) { bv = r.unit() * .25 + (hn[p] <= 1 ? 2.4 : hn[p] <= 3 ? 1.1 : 0.3); b = 0; any = true; }
    if (extra) { double v = r.unit() * .25 + 0.2; if (v > bv) { bv = v; b = 200; } any = true; }
    uint32_t seen = 0;
    for (int i = 0; i < hn[p]; ++i) {
      int c = hand[p][i], k = kind(c); if (seen >> k & 1) continue; seen |= 1u << k;
      int ab = abil(c), vc = val(c); double cost = 0.45 * vc; if (ab == 1) cost -= 0.6; if (ab == 4) cost -= 0.5;
      for (int s = 0; s < rowN; ++s) if (row[s] >= 0 && allowed(c, s)) {
        int g = row[s], f = fearOf(c, g), t = tot[s], mine = my[s] + f, opp = op[s]; double v = r.unit() * .25 - cost;
        if (ab == 2 && opp) { v += 0.5; opp -= 1; t -= 1; }
        int rem = cfg.nerve[g] - t - f;
        if (rem <= 0) v += (mine + cfg.lastBonus > opp || (mine == opp && cfg.tie)) ? w[s] : -0.7 * w[s] / (np - 1) - 1;
        else { double share = double(mine - opp) / cfg.nerve[g]; v += w[s] * (0.25 + 0.5 * share) - (rem <= 3 ? (mine - opp >= rem ? -0.3 : 1.0) : 0); }
        if (v > bv || !any) { bv = v; b = 1 + 5 * i + s; any = true; } } }
    return b;
  }
  void collect(Stats& st, const double* w) const {
    st.rowSum += double(waitSum) / np; st.rowCnt += waitCnt; st.rowLong += waitLong; for (int s = 0; s < rowN; ++s) if (row[s] >= 0) { int a = turnNo - born[s]; st.rowSum += double(a) / np; ++st.rowCnt; st.rowLong += a >= 6 * np; }
    if (st.cardUsed.empty()) { st.cardUsed.resize(20); st.cardWon.resize(20); st.cardHeld.resize(20); }
    for (int p = 0; p < np; ++p) for (int k = 0; k < 20; ++k) if (playedKind[p][k]) { st.cardUsed[k] += playedKind[p][k]; st.cardWon[k] += playedKind[p][k] * w[p] * np; }
  }
};
