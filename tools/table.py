#!/usr/bin/env python3
"""A dumb table for rulebook playtests: moves cards, knows NO rules, logs everything.
table.py FILE new N              shuffle everything for N players (scare deck, evening pile, midnight pile)
table.py FILE show               show the whole table (all hands are open to the tester)
table.py FILE stack E M          put E evening guests on top of M midnight guests as the guest deck
table.py FILE reveal SLOT        turn over the next guest into slot 1-4
table.py FILE draw PLAYER [K]    PLAYER draws K scare cards from the scare deck
table.py FILE reshuffle          shuffle the discard pile into the scare deck
table.py FILE place PLAYER CARD SLOT   put CARD from the hand next to the guest in SLOT, on PLAYER's side
table.py FILE back PLAYER CARD SLOT    PLAYER takes CARD from SLOT back to the hand
table.py FILE clear SLOT         discard all scare cards still lying at SLOT
table.py FILE take PLAYER SLOT   PLAYER puts the guest from SLOT in front of himself
table.py FILE note "text"        write a remark (turn starts, sums, reasons, final score)
"""
import sys, json, random, pathlib
f = pathlib.Path(sys.argv[1]); cmd = sys.argv[2]; a = sys.argv[3:]
D = json.loads((pathlib.Path(__file__).parent.parent / 'cards.json').read_text()); T = 'RPTK'
G = lambda i: f"{D['guests'][i]['name']} (odvaha {D['guests'][i]['nerve']}, body {D['guests'][i]['value']}, bojí sa: {D['scares'][D['guests'][i]['fear']]['name']}, {D['families'][D['guests'][i]['fam']]})"
if cmd == 'new':
    r = random.Random(int(a[1]) if len(a) > 1 else 1); n = int(a[0])
    sc = [T[t] + str(v) for t in range(4) for v in D['values']]; r.shuffle(sc)
    e = [i for i, g in enumerate(D['guests']) if g['value'] < 4]; m = [i for i, g in enumerate(D['guests']) if g['value'] >= 4]; r.shuffle(e); r.shuffle(m)
    s = dict(n=n, deck=sc, disc=[], eve=e, mid=m, guests=[], row={}, hands={str(p): [] for p in range(1, n + 1)}, piles={}, won={str(p): [] for p in range(1, n + 1)}, seed=r.random(), log=[])
else: s = json.loads(f.read_text())
def die(m): print('NEDÁ SA:', m); sys.exit(1)
out = ''
if cmd == 'stack': s['guests'] = s['eve'][:int(a[0])] + s['mid'][:int(a[1])]
elif cmd == 'reveal':
    if not s['guests']: die('balíček hostí je prázdny')
    if a[0] in s['row']: die('na tomto mieste už hosť je')
    g = s['guests'].pop(0); s['row'][a[0]] = g; s['piles'][a[0]] = {}; out = G(g); a.append(str(g))
elif cmd == 'draw':
    k = int(a[1]) if len(a) > 1 else 1; got = []
    for _ in range(k):
        if not s['deck']: out += ' BALÍČEK JE PRÁZDNY'; break
        got.append(s['deck'].pop(0))
    s['hands'][a[0]] += got; out = f"{got}" + out; a = [a[0], str(k), ' '.join(got)]
elif cmd == 'reshuffle': r = random.Random(s['seed'] * 1000 + len(s['log'])); r.shuffle(s['disc']); s['deck'] += s['disc']; s['disc'] = []; out = f"v balíčku je {len(s['deck'])}"
elif cmd == 'place':
    p, c, q = a
    if c not in s['hands'][p]: die('túto kartu hráč nemá')
    if q not in s['row']: die('tam nie je hosť')
    s['hands'][p].remove(c); s['piles'][q].setdefault(p, []).append(c)
elif cmd == 'back':
    p, c, q = a
    if c not in s['piles'].get(q, {}).get(p, []): die('táto karta tam nie je')
    s['piles'][q][p].remove(c); s['hands'][p].append(c)
elif cmd == 'clear':
    for l in s['piles'][a[0]].values(): s['disc'] += l
    s['piles'][a[0]] = {}
elif cmd == 'take': s['won'][a[0]].append(s['row'].pop(a[1]))
elif cmd == 'show':
    print(f"Balíček strachu: {len(s['deck'])}, odhodené: {len(s['disc'])}, hostia v balíčku: {len(s['guests'])}")
    for q, g in sorted(s['row'].items()): print(f"Miesto {q}: {G(g)} | karty: " + (', '.join(f'hráč {p}: {l}' for p, l in s['piles'][q].items() if l) or 'nič'))
    for p in s['hands']: print(f"Hráč {p}: ruka {sorted(s['hands'][p])} | hostia: {[G(g) for g in s['won'][p]]}")
elif cmd not in ('new', 'note'): die('neznámy príkaz')
if cmd != 'show': s['log'].append([cmd] + a)
f.write_text(json.dumps(s, ensure_ascii=False)); print(out or 'ok')
