// Spoločné načítanie obsahu a prevod HTML indícií na čistý text.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const facts = JSON.parse(fs.readFileSync(path.join(koren, 'SPOILERS/facts.json'), 'utf8'));
export const { postavy } = await import('../SPOILERS/obsah/postavy.mjs');
export const { stopy, uvod, vypovede, riesenie, napovedy } = await import('../SPOILERS/obsah/stopy.mjs');
export const naText = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<\/td><td>/g, '  ').replace(/<(br|\/p|\/tr|\/h4|\/div)[^>]*>/g, '\n').replace(/<[^>]+>/g, '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
export const min = (t) => { let [h, m] = t.split(':').map(Number); if (h < 12) h += 24; return h * 60 + m; };
