"""Subset the OFL fonts to Latin + Latin Extended and write widths for the layout engine.
Usage: make_fonts.py <folder with the original TTF files>"""
import sys, json, base64
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
src = sys.argv[1]; U = list(range(0x20, 0x17f)) + [0x2013, 0x2014, 0x2018, 0x2019, 0x201a, 0x201c, 0x201d, 0x201e, 0x2022, 0x2026, 0x20ac, 0x2192, 0x2605, 0xd7]
out, met = {}, {}
for key, file, var in (('Andika', 'andika_Andika-Regular.ttf', None), ('AndikaBold', 'andika_Andika-Bold.ttf', None), ('Baloo', 'baloo2_Baloo2.ttf', {'wght': 700})):
    f = TTFont(f'{src}/{file}')
    if var: f = instantiateVariableFont(f, var)
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.name_IDs = ['*']; o.drop_tables += ['Silf', 'Glat', 'Gloc', 'Feat', 'Sill', 'DSIG', 'STAT']
    s = subset.Subsetter(o); s.populate(unicodes=U); s.subset(f)
    f.save(f'assets/{key}.ttf'); cm = f.getBestCmap(); hm = f['hmtx']; em = f['head'].unitsPerEm
    met[key] = {chr(c): round(hm[g][0] / em, 4) for c, g in cm.items()}
json.dump(met, open('src/metrics.json', 'w'), ensure_ascii=False)
