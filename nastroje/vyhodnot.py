#!/usr/bin/env python3
"""Vyhodnotí jednu testovaciu hru: istoty po kolách a hlasovanie. (výstup je spoiler)"""
import sys, re, json, pathlib
d = pathlib.Path(sys.argv[1]); full = '-v' in sys.argv
F = json.loads((pathlib.Path(__file__).parent.parent/'SPOILERS/facts.json').read_text())
v = F['murder']['murderer']; pr = F['characters'][v]['name'].split()[-1][:4].lower()
h = json.loads((d/'zostava.json').read_text())
ok = 0
for i in h:
    r = []
    for k in '123':
        t = (d/f'{k}c-{i}.txt').read_text(); m = re.search(r'S[ÚU]KROMNE:(.*)', t, re.S); m = m.group(1) if m else t[-150:]
        p = re.search(r'podozriv\w*\s*=\s*([^;]*)', m); c = re.search(r'(\d+)\s*(?:–\d+)?\s*%', m) or re.search(r'istota\s*=\s*(\d+)', m)
        r.append(f"{(p.group(1).strip() if p else '?')[:18]}:{c.group(1) if c else '?'}")
    t = (d/f'hlas-{i}.txt').read_text(); vr = re.search(r'VRAH:\s*(.*)', t).group(1); ist = re.search(r'ISTOTA:\s*(.*)', t).group(1)
    s = pr in vr.lower(); ok += (s and i != v)
    print(f"{i:10}", ' | '.join(f'{x:22}' for x in r), '=>', vr[:24], ist)
    if full:
        for f in ('KEDY', 'NEJASNOSTI', 'CIELE', 'ZÁBAVA'):
            m = re.search(rf'^{f}[^\n:]*:(.*?)(?=\n[A-ZÁ-Ž ]{{5,}}:|\Z)', t, re.S | re.M); print('    ', f, (m.group(1).strip() if m else '-')[:420])
print(f"SPRÁVNE {ok}/{len(h)-1}")
