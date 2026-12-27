// Jadro: z nastavenia vyrobí hru (poradie skrýš, stopy, hry). Čistý JavaScript bez prehliadača, dá sa testovať v Node.
import { PLACES } from './places.js';
import { pickGames } from './games.js';
import { T } from './i18n.js';
export const LENGTHS = { short: 5, medium: 8, long: 12 };
export const MINUTES = { short: 20, medium: 35, long: 55 };
export const group = (age) => age <= 5 ? 'A' : age <= 7 ? 'B' : 'C';
export function makeRng(seed) {
  let a = (seed >>> 0) || 1; const next = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { next, int: (n) => Math.floor(next() * n), pick: (x) => x[Math.floor(next() * x.length)], shuffle: (x) => { const r = [...x]; for (let i = r.length - 1; i > 0; --i) { const j = Math.floor(next() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; } };
}
export const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
export const placesFor = (area) => PLACES.filter(p => area === 'mix' || p.area === area);
// tvary, ktoré sa dajú spoznať aj ako čierny tieň
const SHADOW_OK = ['shoes', 'coat', 'mug', 'umbrella', 'teddy', 'hat', 'chair', 'swing', 'slide', 'bike', 'barrow', 'bench', 'table'];
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const POOL = {
  A: ['picture', 'puzzle', 'path', 'pair', 'shadow'],
  B: ['riddle'],
  C8: ['mirror', 'backwards', 'numbers', 'symbols', 'logic', 'every2'],
  C9: ['mirror', 'shift', 'numbers', 'symbols', 'grid', 'logic', 'every2', 'backwards']
};
// v slovenčine sú CH, DZ a DŽ jedno písmeno
export const letters = (w, lang) => lang === 'sk' ? w.match(/ch|dz|dž|./giu) : [...w];
export const RULES = {
  notFirst: (x) => x !== 1, notLast: (x, _, m) => x !== m, even: (x) => x % 2 === 0, odd: (x) => x % 2 === 1, gt: (x, n) => x > n, lt: (x, n) => x < n, not: (x, n) => x !== n, nextTo: (x, n) => Math.abs(x - n) === 1, notNextTo: (x, n) => Math.abs(x - n) !== 1 // samo číslo n pravidlu vyhovuje, preto musí byť odpoveď jediná aj pri tomto čítaní
};
export const logicSolutions = (rules, m) => Array.from({ length: m }, (_, i) => i + 1).filter(x => rules.every(([k, n]) => RULES[k](x, n, m)));
function makeLogic(rng, place, places) {
  const others = rng.shuffle(places.filter(p => p !== place)).slice(0, 4); const row = rng.shuffle([place, ...others]); const m = row.length, x = row.indexOf(place) + 1;
  const all = [['notFirst'], ['notLast'], ['even'], ['odd']]; for (let n = 1; n <= m; ++n) all.push(['gt', n], ['lt', n], ['not', n], ['nextTo', n], ['notNextTo', n]);
  const valid = all.filter(r => !(r[0] === 'notNextTo' && r[1] === x) && logicSolutions([r], m).includes(x) && logicSolutions([r], m).length >= 2 && logicSolutions([r], m).length < m);
  for (let t = 0; t < 400; ++t) {
    const rules = rng.shuffle(valid).slice(0, 3); if (new Set(rules.map(r => r[0])).size < 3) continue;
    if (logicSolutions(rules, m).length === 1 && rules.every(r => logicSolutions(rules.filter(q => q !== r), m).length > 1)) return { row, rules };
  }
  return null;
}
function makeClue(type, rng, place, places, lang, heard) {
  const L = byId[place][lang], code = L.code;
  if (type === 'picture' || type === 'shadow') return { type };
  if (type === 'puzzle') return { type, order: rng.shuffle([0, 1, 2, 3]) };
  if (type === 'path') { const ends = rng.shuffle([place, ...rng.shuffle(places.filter(p => p !== place)).slice(0, 2)]); return { type, ends, start: rng.int(3), target: ends.indexOf(place), others: rng.shuffle([0, 1, 2]) }; }
  if (type === 'pair') { const [a, b] = rng.shuffle(places.filter(p => p !== place)); return { type, items: rng.shuffle([a, a, b, b, place]) }; }
  if (type === 'riddle') { const i = heard; return { type, text: L.r[i % 3], ri: i % 3 }; }
  if (type === 'mirror') return { type, text: code };
  if (type === 'backwards') return { type, text: [...code].reverse().join('') };
  if (type === 'numbers') return { type, words: code.split(' ').map(w => [...w].map(c => AZ.indexOf(c) + 1)) };
  if (type === 'shift') return { type, text: [...code].map(c => c === ' ' ? ' ' : AZ[(AZ.indexOf(c) + 1) % 26]).join('') };
  if (type === 'every2') { const body = code.replace(/ /g, ''); return { type, text: [...body].map((c, i) => c + (i < body.length - 1 ? AZ[rng.int(26)] : '')).join('') }; }
  if (type === 'grid') { const cells = rng.shuffle([...AZ, ...'****']); return { type, cells, words: code.split(' ').map(w => [...w].map(c => { const i = cells.indexOf(c); return [Math.floor(i / 6) + 1, i % 6 + 1]; })) }; }
  if (type === 'symbols') { const used = [...new Set(code.replace(/ /g, ''))]; const extra = rng.shuffle([...AZ].filter(c => !used.includes(c))).slice(0, Math.max(0, Math.min(3, 18 - used.length))); const key = Object.fromEntries([...used, ...extra].sort().map((c, i, a) => [c, 0])); const signs = rng.shuffle(Array.from({ length: 18 }, (_, i) => i)); Object.keys(key).forEach((c, i) => key[c] = signs[i]); return { type, key, words: code.split(' ').map(w => [...w].map(c => key[c])) }; }
  if (type === 'logic') { const l = makeLogic(rng, place, places); return l && { type, ...l }; }
  throw new Error(type);
}
// Nezávislé riešenie: vráti skrýšu, na ktorú stopa ukazuje, alebo null. Používajú ho testy.
export function solve(clue, places, lang) {
  const back = (txt) => { const m = places.filter(p => byId[p][lang].code.replace(/ /g, '') === txt.replace(/ /g, '')); return m.length === 1 ? m[0] : null; };
  switch (clue.type) {
    case 'picture': case 'shadow': case 'puzzle': return clue.place;
    case 'path': return clue.ends[clue.target];
    case 'pair': { const c = {}; clue.items.forEach(i => c[i] = (c[i] ?? 0) + 1); const one = Object.keys(c).filter(k => c[k] === 1); return one.length === 1 ? one[0] : null; }
    case 'riddle': { const m = places.filter(p => byId[p][lang].r.includes(clue.text)); return m.length === 1 ? m[0] : null; }
    case 'mirror': return back(clue.text);
    case 'backwards': return back([...clue.text].reverse().join(''));
    case 'numbers': return back(clue.words.flat().map(n => AZ[n - 1]).join(''));
    case 'shift': return back([...clue.text].map(c => c === ' ' ? ' ' : AZ[(AZ.indexOf(c) + 25) % 26]).join(''));
    case 'every2': return back([...clue.text].filter((_, i) => i % 2 === 0).join(''));
    case 'grid': return back(clue.words.flat().map(([r, c]) => clue.cells[(r - 1) * 6 + c - 1]).join(''));
    case 'symbols': { const inv = Object.fromEntries(Object.entries(clue.key).map(([a, b]) => [b, a])); return Object.keys(inv).length === Object.keys(clue.key).length ? back(clue.words.flat().map(n => inv[n]).join('')) : null; }
    case 'logic': { const s = logicSolutions(clue.rules, clue.row.length); return s.length === 1 ? clue.row[s[0] - 1] : null; }
  }
  return null;
}
export class HuntError extends Error { constructor(code, info) { super(code); this.code = code; this.info = info; } }
export function createHunt(o) {
  const { name = '', age, kids = 1, theme, length = 'medium', area = 'in', lang = 'sk', seed = 1 } = o; const n = LENGTHS[length];
  if (!(age >= 4 && age <= 10)) throw new HuntError('age'); if (!T[lang].themes[theme]) throw new HuntError('theme'); if (!n) throw new HuntError('length'); if (!(kids >= 1 && kids <= 12)) throw new HuntError('kids');
  const allowed = new Set(placesFor(area).map(p => p.id)); const places = [...new Set(o.places ?? [...allowed])].filter(p => allowed.has(p));
  if (places.length < n) throw new HuntError('places', { need: n, have: places.length });
  const rng = makeRng(seed), g = group(age), route = rng.shuffle(places).slice(0, n), pool = g === 'A' ? POOL.A : g === 'B' ? POOL.B : age === 8 ? POOL.C8 : POOL.C9;
  let bag = []; const clues = []; let prev = '';
  route.forEach((place, i) => {
    for (let t = 0; ; ++t) {
      if (t > 60) throw new HuntError('clue', { place });
      if (!bag.length) bag = rng.shuffle(pool); let k = bag.findIndex(x => x !== prev && !(x === 'shadow' && !SHADOW_OK.includes(place)) && !((x === 'pair' || x === 'path') && places.length < 3) && !(x === 'logic' && places.length < 5));
      if (k < 0) { bag = [...bag, ...rng.shuffle(pool)]; k = bag.findIndex(x => (x !== prev || pool.length === 1) && !(x === 'shadow' && !SHADOW_OK.includes(place)) && !(x === 'logic' && places.length < 5)); }
      const type = bag.splice(k, 1)[0]; const c = makeClue(type, rng, place, places, lang, rng.int(3)); if (!c) continue; prev = type; clues.push({ n: i + 1, place, ...c }); break;
    }
  });
  const nGames = Math.floor((n - 1) / 3); const gs = pickGames(rng, nGames, { age, kids, area: area }); const games = gs.map((x, i) => ({ after: (i + 1) * 3, game: x }));
  return { name: name.trim(), age, kids, theme, length, area, lang, seed, group: g, places, route, clues, games, minutes: MINUTES[length] };
}
