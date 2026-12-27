#!/usr/bin/env python3
"""Replays a table log with an independent implementation of the rules and lists every deviation."""
import sys, json, pathlib
root = pathlib.Path(__file__).parent.parent; D = json.loads((root / 'cards.json').read_text()); s = json.loads(pathlib.Path(sys.argv[1]).read_text()); n = s['n']; T = 'RPTK'
fear = lambda c, g: int(c[1]) + (T.index(c[0]) == D['guests'][g]['fear'])
hands = {p: [] for p in range(1, n + 1)}; row = {}; pile = {}; won = {p: [] for p in hands}; errs = []; L = [l for l in s['log'] if l[0] != 'note' and l[0] != 'new']
i = 0
def nxt(): return L[i] if i < len(L) else ['END']
start = {2: (6, 6), 3: (8, 7), 4: (9, 9)}[n]; rows = 4 if n == 4 else 3; setup = True; turns = 0; cur = None; first = None; left = sum(start); over = False
def turn_order(p): return p % n + 1
def flee(q, by):
    global i, left
    sums = {p: sum(fear(c, row[q]) for c in l) for p, l in pile[q].items() if l}; best = max(sums.values()); w = by
    if sums.get(by) != best:
        w = turn_order(by)
        while sums.get(w) != best: w = turn_order(w)
    back = {p: max(int(c[1]) for c in l) for p, l in pile[q].items() if l and p != w and len(hands[p]) < 7}; taken = False
    while nxt()[0] in ('take', 'back', 'clear', 'reveal') :
        l = nxt(); i += 1
        if l[0] == 'take': taken = True; (int(l[1]) == w and l[2] == q) or errs.append(f'krok {i}: hosťa mal získať hráč {w}, nie {l[1]}'); won[int(l[1])].append(row[q])
        elif l[0] == 'back': p = int(l[1]); (p in back and int(l[2][1]) == back.pop(p, None)) or errs.append(f'krok {i}: nesprávna útecha {l}'); hands[p].append(l[2]); pile[q][p].remove(l[2])
        elif l[0] == 'reveal': row[q] = int(l[2]); pile[q] = {}; left -= 1; return bool(back) and errs.append(f'krok {i}: chýba útecha pre {list(back)}')
    if not taken: errs.append(f'krok {i}: hosť mal utiecť')
    if back: errs.append(f'krok {i}: chýba útecha pre {list(back)}')
    if left > 0: errs.append(f'krok {i}: chýba nový hosť')
    row.pop(q, None); pile.pop(q, None)
last = False
while i < len(L):
    l = L[i]; i += 1
    if setup:
        if l[0] == 'stack': (int(l[1]), int(l[2])) == start or errs.append(f'zlý počet hostí {l}')
        elif l[0] == 'reveal': row[l[1]] = int(l[2]); pile[l[1]] = {}; left -= 1
        elif l[0] == 'draw': hands[int(l[1])] += l[3].split()
        if len(row) == rows and all(len(h) >= 4 for h in hands.values()): setup = False; all(len(h) == 4 for h in hands.values()) or errs.append('nesprávny počet kariet na začiatku')
        continue
    if l[0] == 'reshuffle': continue
    if l[0] not in ('draw', 'place'): errs.append(f'krok {i}: neočakávané {l}'); continue
    p = int(l[1])
    if cur is not None and p != turn_order(cur): errs.append(f'krok {i}: na ťahu mal byť hráč {turn_order(cur)}, hral {p}')
    if over: errs.append(f'krok {i}: hra už mala skončiť')
    if first is None: first = p
    cur = p; turns += 1
    if l[0] == 'draw':
        got = l[3].split(); want = min(2, 7 - len(hands[p])); 
        while len(got) < want and nxt()[0] in ('reshuffle', 'draw') and (nxt()[0] == 'reshuffle' or int(nxt()[1]) == p):
            if nxt()[0] == 'draw': got += nxt()[3].split()
            i += 1
        len(got) == want or errs.append(f'krok {i}: potiahnutých {len(got)}, malo byť {want}'); hands[p] += got
    else:
        for k in range(2):
            c, q = l[2], l[3]; hands[p].remove(c); pile[q].setdefault(p, []).append(c); tot = sum(fear(x, row[q]) for h in pile[q].values() for x in h)
            if tot >= D['guests'][row[q]]['nerve']: flee(q, p)
            elif nxt()[0] == 'take': errs.append(f'krok {i}: hosť ešte nemal utiecť ({tot})'); i += 1
            if c[1] == '2':
                if nxt()[0] == 'reshuffle': i += 1
                if nxt()[0] == 'draw' and int(nxt()[1]) == p and len(nxt()[3].split()) == 1: hands[p] += nxt()[3].split(); i += 1
                elif len(hands[p]) < 7: errs.append(f'krok {i}: chýba ťahanie po dvojke')
            if k == 0 and c[1] == '1' and nxt()[0] == 'place' and int(nxt()[1]) == p: l = nxt(); i += 1
            else: break
    if left == 0 and len(row) < rows: last = True
    if (last and turn_order(cur) == first) or not row: over = True
over or errs.append('hra neskončila podľa pravidiel')
sc = {p: sum(D['guests'][g]['value'] for g in w) + 3 * min(sum(D['guests'][g]['fam'] == f for g in w) for f in range(3)) for p, w in won.items()}
print('ťahov:', turns, '| správne skóre:', sc, '| odchýlky:', len(errs)); [print(' -', e) for e in errs]
