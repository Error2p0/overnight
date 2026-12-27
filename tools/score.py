"""score.py <answer folder> <answers prefix> : compares solver answers with the key."""
import json, sys
tot = ok = 0
for g in 'ABC':
    k = json.load(open(f'{sys.argv[1]}/{g}.json')); a = json.load(open(f'{sys.argv[2]}-{g}.json')); full = 0
    for h, cards in k.items():
        good = 0
        for i, (p, t, x) in enumerate(cards):
            tot += 1; r = a[h][i] == p; ok += r; good += r
            if not r: print(f'  {g} hunt {h} card {i+1} [{t}] {x}: solver said {a[h][i]}, right is {p}')
        full += good == len(cards)
    print(g, 'hunts fully solved', full, 'of', len(k))
print('cards', ok, 'of', tot)
