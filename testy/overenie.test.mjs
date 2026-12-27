// Kontrola príbehu: rozpory, jediný možný vrah, hra v zložení 6, 7 a 8.
// Výstup testov zámerne neprezrádza mená.
import test from 'node:test';
import assert from 'node:assert/strict';
import { facts, postavy, stopy, uvod, vypovede, riesenie, naText, min } from '../nastroje/obsah.mjs';

const ids = postavy.map(p => p.id);
const povinne = postavy.filter(p => !p.nepovinna).map(p => p.id);
const nepovinne = postavy.filter(p => p.nepovinna).map(p => p.id);
const zostavy = [povinne, [...povinne, nepovinne[0]], [...povinne, nepovinne[1]], ids];
const text = (o) => JSON.stringify(o);
const v = facts.murder.murderer;

test('hodiny: každý záznam po posune spĺňa H = T + posun, pred posunom H = T', () => {
  for (const e of facts.timeline) {
    const d = min(e.H) - min(e.T);
    const po = min(e.T) >= min(facts.clock.moved_at_T);
    assert.equal(d, po ? facts.clock.offset_minutes : 0, e.H + ' ' + e.where);
  }
  assert.equal(min(facts.murder.H) - min(facts.murder.T), facts.clock.offset_minutes);
  assert.equal(facts.clock.victim_watch.stopped_at, facts.murder.T);
});

test('nikto nie je na dvoch miestach naraz', () => {
  for (const id of [...ids, 'OBET']) {
    const ev = facts.timeline.filter(e => e.who.includes(id)).map(e => [min(e.H), min(e.until_H ?? e.H), e.where]).sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < ev.length; i++) assert.ok(ev[i][0] >= ev[i - 1][1] || ev[i][2] === ev[i - 1][2], id + ' ' + ev[i]);
  }
});

test('brožúry súhlasia s facts.json: každý záznam večera má rovnaké miesto a čas', () => {
  for (const p of postavy) for (const [h, miesto] of p.vecer) {
    const m = min(h);
    const ok = facts.timeline.some(e => e.who.includes(p.id) && e.where === miesto && m >= min(e.H) && m <= min(e.until_H ?? e.H));
    assert.ok(ok, `${p.id} ${h} ${miesto}`);
  }
});

test('všetky časy spomenuté v brožúrach a indíciách existujú v príbehu', () => {
  const zname = new Set(facts.timeline.flatMap(e => [e.H, e.until_H]).filter(Boolean));
  ['23:03', '23:35', '11:05', '23:06', '22:30', '23:10', '23:14', '23:25', '20:00', '21:30', '22:15', '00:10', '00:20'].forEach(t => zname.add(t));
  const vsetko = text(postavy) + stopy.map(s => naText(s.html) + (s.alt ?? '')).join(' ') + text(uvod) + text(vypovede) + text(riesenie);
  for (const t of vsetko.match(/\b\d\d:\d\d\b/g)) assert.ok(zname.has(t), 'neznámy čas ' + t);
});

test('indície súhlasia s facts.json', () => {
  for (const c of facts.clues.filter(c => c.id.startsWith('C'))) {
    const s = stopy.find(s => s.id === c.id);
    assert.ok(s, c.id); assert.equal(s.titul, c.title); assert.equal(s.kolo, c.round);
  }
  assert.equal(stopy.length, facts.clues.filter(c => c.id.startsWith('C')).length);
});

test('nápovedy neprezrádzajú meno a sedia s posunom', async () => {
  const { napovedy } = await import('../nastroje/obsah.mjs'); const s = text(napovedy);
  for (const p of postavy) assert.ok(!s.includes(p.kratko.split(' ').pop()));
  assert.ok(s.includes(facts.murder.H) && s.includes(facts.murder.T));
});

test('každý má tajomstvo, ciele, podozrenie a úlohu v každom kole', () => {
  assert.equal(postavy.length, 8);
  for (const p of postavy) {
    for (const k of ['tajomstvo', 'podozrenie', 'kto', 'verejne', 'kostym']) assert.ok(p[k].length > 20, p.id + k);
    assert.ok(p.ciele.length >= 2);
    for (const k of [1, 2, 3]) for (const f of ['viete', 'urobte', 'skryte', 'opytajte']) assert.ok(p.kola[k][f]?.length, p.id + k + f);
    for (const x of ids) if (x !== p.id) assert.ok(p.vztahy.some(([i]) => i === x), p.id + ' nepozná ' + x);
  }
});

test('o vražde klame len vrah; ostatní majú v 3. kole pravdivé miesto', () => {
  for (const l of facts.lies) assert.equal(l.who, v);
  for (const p of postavy) {
    const r3 = p.kola[3].viete.join(' ');
    if (p.id === v) assert.ok(!/odpovedzte pravdivo/.test(r3)); else assert.ok(/odpovedzte pravdivo/.test(r3), p.id);
  }
  assert.equal(postavy.filter(p => /smiete .*klamať/.test(text(p))).length, 1);
});

test('nepovinné postavy nenesú nenahraditeľnú informáciu', () => {
  for (const k of facts.knowledge) if (nepovinne.includes(k.who)) assert.equal(k.essential, false, k.id);
  assert.ok(!nepovinne.includes(v));
  assert.notEqual(facts.clock.moved_by, nepovinne[0]);
  for (const id of nepovinne) assert.ok(vypovede[id].text.length > 50);
  // Zlaté pravidlo: jediný svedok povinnej postavy nesmie byť nepovinná postava.
  const okno = [min(facts.murder.H), min(facts.murder.H)];
  for (const id of povinne.filter(i => i !== v)) {
    const e = facts.timeline.find(e => e.who.includes(id) && min(e.H) <= okno[0] && min(e.until_H ?? e.H) >= okno[1]);
    assert.ok(e.npc || e.proof || e.who.some(w => w !== id && povinne.includes(w)), id);
  }
});

// ---- Riešiteľ: ktorí podozriví zostanú pri danom posune hodín? ----
const kryty = (id, H, hraju) => facts.timeline.some(e => !e.secret && e.who.includes(id) && min(e.H) <= H && min(e.until_H ?? e.H) >= H && e.where !== 'kancelaria'
  && (e.npc || e.proof || e.who.some(w => w !== id && hraju.includes(w))));
const krytyTombola = (id, H, hraju) => facts.timeline.some(e => !e.secret && e.who.includes(id) && min(e.H) <= H && min(e.until_H ?? e.H) >= H && (e.npc || e.proof || e.who.some(w => w !== id && hraju.includes(w))));
const kandidati = (posun, hraju) => { const H = min(facts.clock.victim_watch.stopped_at) + posun; return ids.filter(id => posun ? !kryty(id, H, hraju) : !krytyTombola(id, H, hraju)); };

test('posun hodín: s dôkazmi 3. kola je možný len jeden', () => {
  const mozne = [-60, -30, 0, 15, 30, 45, 60].filter(d => {
    const H = min(facts.clock.victim_watch.stopped_at) + d;
    const ohnostroj = min('00:30') - min('00:00') === d;                    // skutočná polnoc pri H 00:30
    const humoreska = min('23:30') - min('23:00') === d;                    // rozhlas
    const kava = H >= min('23:20');     // žil
    const telo = min('00:05') - H <= 45 && min('00:05') - H >= 0;           // teplota tela
    return ohnostroj && humoreska && kava && telo;
  });
  assert.deepEqual(mozne, [facts.clock.offset_minutes]);
  // Každý z nezávislých okruhov vyvracia nulový posun aj sám.
  assert.ok(min('23:05') < min('23:20') && min('00:05') - min('23:05') > 45);
});

for (const hraju of zostavy) {
  test(`zostava ${hraju.length} hráčov: po 3. kole práve jeden možný vrah`, () => {
    const k = kandidati(facts.clock.offset_minutes, hraju);
    assert.equal(k.length, 1); assert.equal(k[0], v); assert.ok(hraju.includes(v));
  });
  test(`zostava ${hraju.length} hráčov: po 2. kole zostávajú aspoň štyria podozriví`, () => {
    // V 2. kole ešte nie je istý posun ani svedectvá personálu.
    const k = new Set([...kandidati(0, hraju), ...kandidati(facts.clock.offset_minutes, hraju)].filter(i => povinne.includes(i)));
    assert.ok(k.size >= 4, 'počet ' + k.size);
  });
}

test('schodisko: vrah vyšiel zdola a zbehol dolu, keď ostatní bez svedka už svedka mali', () => {
  const dolu = 23 * 60 + 43; const e = facts.timeline.filter(e => min(e.H) <= dolu && min(e.until_H ?? e.H) >= dolu);
  for (const id of povinne.filter(i => i !== v)) assert.ok(e.some(x => x.who.includes(id) && (x.npc || x.where === 'zamestnanecka' || x.who.length > 1)), id);
  assert.ok(!e.some(x => x.who.includes(v) && !x.secret));
});

test('svedok bez svedka: dôkaz pravdivosti je v hre a sedí s programom rozhlasu', () => {
  const e = facts.timeline.find(e => /C9/.test(e.proof ?? '')); const id = e.who[0];
  const pr = naText(stopy.find(s => s.id === 'C9').html).split('\n');
  const co = (t) => pr.find(r => r.trim().startsWith(t));
  assert.ok(/Humoresk/.test(co(e.T)), 'v skutočnom čase'); assert.ok(!/Humoresk/.test(co(e.H)), 'v hotelovom čase iné');
  assert.ok(/Humoresk/.test(postavy.find(p => p.id === id).kola[2].viete.join(' ')));
});

test('vrahovo falošné alibi vyvracia nezávislá indícia a jeho skutočné miesto je miesto činu', () => {
  const l = facts.lies.find(l => l.about === 'murder');
  assert.equal(l.truth_place, facts.murder.place);
  for (const c of l.refuted_by) assert.equal(facts.clues.find(x => x.id === c).round, 3);
  assert.ok(facts.timeline.some(e => e.who.includes(v) && e.where === facts.murder.place && min(e.H) <= min(facts.murder.H) && min(e.until_H) >= min(facts.murder.H)));
});

test('bezpečné súbory neobsahujú spoilery', async () => {
  const fs = await import('node:fs'); const { koren } = await import('../nastroje/obsah.mjs');
  for (const f of ['README.md', 'PLAN.md', 'DECISIONS.md']) {
    if (!fs.existsSync(koren + '/' + f)) continue;
    const t = fs.readFileSync(koren + '/' + f, 'utf8');
    assert.ok(!/posun(ul|uté|utý|u) hod|Blaho|vrahom je|moved.*clock/i.test(t), f);
  }
});
test('bezpečné súbory neprezrádzajú texty zo zalepených obálok', async () => {
  const { execFileSync } = await import('node:child_process'); const { readdirSync } = await import('node:fs'); const { uvod, napovedy, riesenie, stopy } = await import('../SPOILERS/obsah/stopy.mjs');
  const koren = new URL('../tlac/', import.meta.url).pathname; const cisty = (s) => s.replace(/<[^>]*>/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').toLowerCase();
  const vety = [uvod.kolo3, ...napovedy.map(n => n[1]), ...riesenie.nahlas, ...stopy.map(s => s.html)].flatMap(t => t.replace(/<[^>]*>/g, '. ').split(/[.!?\n]+/)).map(cisty).map(s => s.trim()).filter(s => s.split(' ').length >= 5); assert.ok(vety.length > 40);
  for (const f of readdirSync(koren).filter(f => f.endsWith('.pdf'))) { const t = cisty(execFileSync('pdftotext', ['-raw', koren + f, '-']).toString()); vety.forEach((v, i) => assert.ok(!t.includes(v), `${f} obsahuje tajný text č. ${i}`)); }
});
