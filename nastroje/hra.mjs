// Simulátor hry pre testovacích hráčov. Každý hráč vidí len svoj materiál a spoločný stôl.
// node hra.mjs <priecinok-hry> <postava> dalej         -> čaká na ostatných a vypíše ďalší krok
// node hra.mjs <priecinok-hry> <postava> povedz <subor> -> odovzdá text aktuálneho kroku
// node hra.mjs <priecinok-hry> start klara,liptak,...   -> založí hru
import fs from 'node:fs'; import path from 'node:path';
import { postavy, stopy, uvod, vypovede, naText } from './obsah.mjs';
const [dir, kto, co, subor] = process.argv.slice(2);
const F = (n) => path.join(dir, n);
if (kto === 'start') { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(F('zostava.json'), JSON.stringify(co.split(','))); console.log('ok'); process.exit(); }
const hraju = JSON.parse(fs.readFileSync(F('zostava.json')));
const P = Object.fromEntries(postavy.map(p => [p.id, p])); const ja = P[kto]; const meno = (i) => P[i].meno;
if (!ja || !hraju.includes(kto)) throw new Error('postava nehrá');
const KROKY = ['1a', '1b', '1c', '2a', '2b', '2c', '3a', '3b', '3c', 'hlas'];
const sub = (k, i) => F(`${k}-${i}.txt`);
const moj = KROKY.findIndex(k => !fs.existsSync(sub(k, kto)));
const zoz = (a) => a.map(x => '- ' + x).join('\n');
function brozura() {
  return `VAŠA BROŽÚRA (vidíte ju len vy)\nSte: ${ja.meno}, ${ja.rola}, ${ja.vek}\n${ja.kto}\nTAJOMSTVO: ${ja.tajomstvo}\nPREČO VÁS BUDÚ PODOZRIEVAŤ: ${ja.podozrenie}\nCIELE:\n${zoz(ja.ciele.map(([t, b]) => `${t} (${b} b.)`))}\nKOHO POZNÁTE:\n${zoz(ja.vztahy.map(([i, t]) => `${meno(i)}: ${t}`))}\nVÁŠ VEČER (časy podľa hodín v hoteli, inak ich nikto z hostí nepozná):\n${zoz(ja.vecer.map(([h, , t]) => `${h} – ${t}`))}`;
}
function kolo(n) {
  const k = ja.kola[n];
  let s = `=== ${n}. KOLO ===\nHostiteľ číta: ${uvod['kolo' + n]}\n`;
  s += `\nSPOLOČNÉ INDÍCIE (vidia všetci):\n` + stopy.filter(x => x.kolo === n).map(x => `[${x.titul}]\n${x.alt ? '(' + x.alt + ')\n' : ''}${naText(x.html)}`).join('\n\n');
  if (n === 1) for (const i of Object.keys(vypovede)) if (!hraju.includes(i)) s += `\n\n[${vypovede[i].titul}]\n${naText(vypovede[i].text)}\n${vypovede[i].pozn}`;
  s += `\n\nVAŠA STRANA NA ${n}. KOLO (vidíte ju len vy)\nVIETE:\n${zoz(k.viete)}\nUROBTE: ${k.urobte}\nDRŽTE V TAJNOSTI: ${k.skryte}\nOPÝTAJTE SA:\n${zoz(k.opytajte)}`;
  return s;
}
const prepis = (k) => hraju.map(i => `** ${meno(i)}: ${fs.readFileSync(sub(k, i), 'utf8').trim()}`).join('\n\n');
const POKYN = {
  a: 'Napíšte, čo pri stole poviete a urobíte (najviac 110 slov). Na konci položte 1–2 otázky konkrétnym ľuďom: „OTÁZKA pre Meno: …“.',
  b: 'Odpovedzte na otázky, ktoré vám iní položili (najviac 110 slov), a položte najviac 1–2 nové otázky.',
  c: 'Odpovedzte na posledné otázky (najviac 90 slov) a povedzte, koho zatiaľ podozrievate. Na posledný riadok (ten uvidí LEN organizátor testu) napíšte: SÚKROMNE: podozrivý=…; istota=0–100 %; dôvod=…',
  h: 'Tajné hlasovanie. Napíšte presne tieto riadky:\nVRAH: meno (ak ste vrah vy, napíšte JA)\nISTOTA: 0–100 %\nAKO SA TO STALO: 2–4 vety\nKEDY STE SI ZAČALI BYŤ ISTÍ: kolo a dôvod\nCIELE: ktoré svoje ciele ste splnili\nNEJASNOSTI: čo vám v materiáli prekážalo, bolo nejasné alebo si odporovalo\nZÁBAVA: 1–10'
};
if (co === 'povedz') {
  const t = fs.readFileSync(subor, 'utf8'); if (t.trim().length < 5) throw new Error('prázdny text');
  fs.writeFileSync(sub(KROKY[moj], kto) + '.tmp', t); fs.renameSync(sub(KROKY[moj], kto) + '.tmp', sub(KROKY[moj], kto)); console.log('Odovzdané. Teraz zavolajte: dalej'); process.exit();
}
if (moj === -1) { console.log('HRA JE U KONCA. Hotovo, skončite.'); process.exit(); }
const bezSuk = (t) => t.replace(/^.*S[ÚU]KROMNE:[\s\S]*?(?=\n\n\*\* |$)/gmi, '').trim();
if (moj > 0) {
  const p = KROKY[moj - 1]; const t0 = Date.now();
  while (!hraju.every(i => fs.existsSync(sub(p, i)))) { if (Date.now() - t0 > 540e3) { console.log('Ostatní ešte píšu. Zavolajte „dalej“ znova.'); process.exit(); } await new Promise(r => setTimeout(r, 1500)); }
}
const k = KROKY[moj]; let out = '';
if (moj === 0) out += `${uvod.prichod}\n\n${uvod.vecer}\n\n${uvod.polnoc}\n\nPRAVIDLÁ: Vrah je presne jeden a konal sám. O vražde a o tom, čo s ňou súvisí, smie klamať len vrah. Ostatní nesmú tvrdiť nepravdu o tom, kde boli a čo videli, ale smú odmietnuť odpoveď alebo sa vyhnúť. V 3. kole musia všetci okrem vraha na priamu otázku, kde boli, odpovedať pravdivo. Čo v brožúre nie je, na to si nespomínate, miesta, časy ani svedkov si nevymýšľajte. Kto nehrá, nie je vrah. Hrajú: ${hraju.map(meno).join(', ')}.\n\n${brozura()}\n\n`;
else out += `--- ČO POVEDALI OSTATNÍ ---\n${bezSuk(prepis(KROKY[moj - 1]))}\n\n`;
if (k.endsWith('a')) out += kolo(+k[0]) + '\n\n';
out += `>>> VÁŠ KROK (${moj + 1}/${KROKY.length}): ${POKYN[k === 'hlas' ? 'h' : k[1]]}`;
console.log(out);
