// Vypíše zamiešané hádanky na kontrolu nezávislým čitateľom. Kľúč ide do samostatného súboru.
// node tools/riddle-list.mjs <priečinok>
import fs from 'node:fs'; import { byId, makeRng } from '../src/hunt.js'; const dir = process.argv[2]; fs.mkdirSync(dir, { recursive: true });
for (const lang of ['sk', 'en']) { const rng = makeRng(lang === 'sk' ? 11 : 12); const all = rng.shuffle(Object.values(byId).flatMap(p => p[lang].r.map(r => [p.id, r]))); fs.writeFileSync(`${dir}/hadanky-${lang}.txt`, 'PLACES: ' + rng.shuffle(Object.values(byId)).map(p => `${p.id} (${p[lang].name}${p.area === 'out' ? ', outdoors' : ''})`).join(', ') + '\n\n' + all.map(([, r], i) => `${i + 1}. ${r}`).join('\n') + '\n'); fs.writeFileSync(`${dir}/kluc-${lang}.json`, JSON.stringify(all.map(x => x[0]))); }
