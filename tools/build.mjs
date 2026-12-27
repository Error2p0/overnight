// Vyrobí pdf/karty.pdf (54 kariet 63 x 88 mm s orezovými čiarami + zadné strany) a pdf/pravidla.pdf (2 strany A4).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { INK, TYPE, FAM, typeIcon, famIcon, icon, scareArt, guestArt, hotelBack, ghost } from './art.mjs';
import { pravidla } from './rules.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'cards.json'), 'utf8'));
const font = (fam, file, w, st = 'normal') => ['latin', 'latin-ext'].map(s => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'assets/fonts', `${file}-${s}-${w}-${st}.woff2`)).toString('base64')}) format('woff2');unicode-range:${s === 'latin' ? 'U+0000-00FF,U+2000-206F,U+20AC,U+2212' : 'U+0100-02BA,U+1E00-1E9F'}}`).join('');
export const FONTS = [400, 500, 700, 800].map(w => font('Alegreya Sans', 'alegreya-sans', w)).join('') + font('Alegreya Sans', 'alegreya-sans', 400, 'italic') + [600, 800].map(w => font('Grenze Gotisch', 'grenze-gotisch', w)).join('');
export const CARD_CSS = `
.k{width:63mm;height:88mm;position:relative;overflow:hidden;background:#fbf7ec;color:${INK};font:400 8.6pt/1.15 'Alegreya Sans'}
.k .ram{position:absolute;inset:2.4mm;border:.5mm solid ${INK};border-radius:2.6mm;overflow:hidden;background:#fbf7ec}
.num{font:800 30pt/1 'Grenze Gotisch';font-variant-numeric:lining-nums}
.sc .art{position:absolute;left:0;right:0;top:15mm;height:45mm;border-top:.5mm solid ${INK};border-bottom:.5mm solid ${INK}}
.roh{position:absolute;display:flex;align-items:center;gap:1.6mm}
.sc .hore{left:2.4mm;top:.2mm}.sc .hore .num{font-size:40pt;line-height:14.5mm}.sc .meno{position:absolute;right:3mm;top:3.6mm;text-align:right;font:600 16pt/1 'Grenze Gotisch'}
.sc .meno small{display:block;font:italic 400 8pt/1.2 'Alegreya Sans'}
.sc .efekt{position:absolute;left:3mm;right:3mm;top:62mm;height:20mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:10pt;line-height:1.14}
.sc .efekt b{font:600 13.5pt/1.1 'Grenze Gotisch';display:block}
.gu .art{position:absolute;left:0;right:0;top:0;height:47mm;border-bottom:.5mm solid ${INK}}
.odznak{position:absolute;background:#fbf7ec;border:.5mm solid ${INK};display:flex;align-items:center;justify-content:center;flex-direction:column}
.odv{left:-.5mm;top:-.5mm;width:14.5mm;height:16.5mm;border-radius:0 0 5mm 0}.odv span,.bod span{font:500 6.6pt/1 'Alegreya Sans'}
.odv .num{font-size:28pt;line-height:.86}
.bod{right:-.5mm;top:-.5mm;width:13mm;height:14.500mm;border-radius:0 0 0 5mm;background:#ffd45e}.bod .num{font-size:22pt;line-height:.86}
.gu .menog{position:absolute;left:2mm;right:2mm;top:48.6mm;text-align:center;font:600 15.5pt/1.02 'Grenze Gotisch'}
.gu .veta{position:absolute;left:3mm;right:3mm;top:55.2mm;text-align:center;font-style:italic;font-size:9.4pt}
.gu .spod{position:absolute;left:0;right:0;bottom:0;height:20.6mm;border-top:.5mm solid ${INK};display:flex}
.gu .spod>div{flex:1;display:flex;align-items:center;justify-content:center;gap:1.8mm;padding:0 1.6mm;line-height:1.08}
.gu .spod small{display:block;font-size:7.4pt}.gu .spod b{font-weight:700;font-size:10pt}
.cas{position:absolute;right:1mm;top:15.6mm;background:#fbf7ec;border:.4mm solid ${INK};border-radius:4mm;padding:.7mm 2.2mm;font:700 7.2pt/1.2 'Alegreya Sans'}
`;
const efekt = { 1: ['Môžete zahrať ešte 1 kartu', 'k hociktorému hosťovi, tretiu už nie'], 2: ['Potiahnite si 1 kartu', 'až keď je ťah vyhodnotený'], 3: ['Poriadny strach!', 'bez ďalšieho účinku'] };
export const scareCard = (t, v) => { const T = TYPE[t], s = data.scares[t]; const roh = `<span class="num" style="color:${T.d}">${v}</span>${icon(typeIcon[t], '8.4mm', T.d)}`;
  return `<div class="k sc"><div class="ram"><div class="roh hore">${roh}</div><div class="meno">${s.name}<small>${s.text}</small></div><div class="art">${scareArt(t, v)}</div><div class="efekt" style="background:${v < 3 ? T.l : 'none'};left:0;right:0;top:60.200mm;bottom:0;height:auto;padding:0 3mm"><b>${efekt[v][0]}</b>${efekt[v][1]}</div></div></div>`; };
export const guestCard = (i) => { const g = data.guests[i], late = g.value >= 4, F = FAM[g.fam], T = TYPE[g.fear];
  return `<div class="k gu"><div class="ram"><div class="art">${guestArt(i, g.fam, late)}</div><div class="odznak odv"><span class="num">${g.nerve}</span><span>odvaha</span></div><div class="odznak bod"><span class="num">${g.value}</span><span>body</span></div><div class="cas">${late ? 'polnočný' : 'večerný'}</div><div class="menog">${g.name}</div><div class="veta">${g.line}</div>
  <div class="spod"><div style="background:${T.l};border-right:.5mm solid ${INK}">${icon(typeIcon[g.fear], '9mm', T.d)}<span><small>bojí sa</small><b>${data.scares[g.fear].name}</b></span></div><div style="background:${F.l}">${icon(famIcon[g.fam], '7.600mm', F.d)}<b>${data.families[g.fam]}</b></div></div></div></div>`; };
const scares = []; for (let t = 0; t < 4; ++t) for (const v of data.values) scares.push(scareCard(t, v));
const guests = data.guests.map((_, i) => guestCard(i));
const cards = [...guests, ...scares];
const backS = `<div class="k" style="box-shadow:0 0 0 2mm #1b1f3b">${hotelBack('#1b1f3b', '#9fb4d8', '#ffd45e', 'STRACH')}</div>`, backG = `<div class="k" style="box-shadow:0 0 0 2mm #f6dcc2">${hotelBack('#f6dcc2', '#6b2f3e', '#6b2f3e', 'HOSŤ')}</div>`;
const marks = () => { let s = ''; const L = 10.5, T = 16.5; for (let c = 0; c <= 3; ++c) { const x = L + c * 63; s += `<i style="left:${x}mm;top:6mm;height:8.500mm;border-left:.2mm solid #000"></i><i style="left:${x}mm;bottom:6mm;height:8.500mm;border-left:.2mm solid #000"></i>`; } for (let r = 0; r <= 3; ++r) { const y = T + r * 88; s += `<i style="top:${y}mm;left:2.500mm;width:6.500mm;border-top:.2mm solid #000"></i><i style="top:${y}mm;right:2.500mm;width:6.500mm;border-top:.2mm solid #000"></i>`; } return s; };
const grid = () => { let s = ''; for (let c = 0; c <= 3; ++c) s += `<i style="left:${10.5 + c * 63}mm;top:16.5mm;height:264mm;border-left:.1mm solid #999"></i>`; for (let r = 0; r <= 3; ++r) s += `<i style="top:${16.5 + r * 88}mm;left:10.5mm;width:189mm;border-top:.1mm solid #999"></i>`; return s; };
const page = (list, note, lines = true) => `<section class="a4">${marks()}<div class="g">${list.join('')}</div>${lines ? grid() : ''}<p class="note">${note}</p></section>`;
let html = ''; for (let p = 0; p < 6; ++p) html += page(cards.slice(p * 9, p * 9 + 9), `${data.title} · karty ${p + 1}/6 · tlač na 100 %`);
html += page(Array(9).fill(backG), 'Zadná strana HOSTIA · tlačte 2-krát') + page(Array(9).fill(backS), 'Zadná strana STRACH · tlačte 4-krát');
const CSS = `${FONTS}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}.a4{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page}.a4 i{position:absolute;display:block}.g{position:absolute;left:10.5mm;top:16.5mm;display:grid;grid-template-columns:repeat(3,63mm);grid-auto-rows:88mm}.note{position:absolute;left:75mm;right:75mm;bottom:8mm;text-align:center;font:400 7.4pt 'Alegreya Sans'}@page{size:A4;margin:0}${CARD_CSS}`;
const doc = (css, body) => `<!doctype html><html lang="sk"><meta charset="utf-8"><title>${data.title}</title><style>${css}</style><body>${body}</body></html>`;
const browser = await chromium.launch(); const pg = await browser.newPage(); let bad = 0;
async function out(file, h, sel) {
  await pg.setContent(h); await pg.evaluate(() => document.fonts.ready);
  const over = await pg.evaluate((sel) => [...document.querySelectorAll(sel)].filter(e => e.scrollHeight > e.clientHeight + 4 || e.scrollWidth > e.clientWidth + 4).map(e => e.className + ': ' + e.textContent.slice(0, 40)), sel);
  if (over.length) { bad += over.length; console.log('PRETEČENIE', file, over); }
  fs.mkdirSync(path.join(root, 'pdf'), { recursive: true }); await pg.pdf({ path: path.join(root, 'pdf', file), preferCSSPageSize: true, printBackground: true });
}
await out('karty.pdf', doc(CSS, html), '.efekt,.spod>div,.ram');
await out('pravidla.pdf', doc(CSS + pravidla.css, pravidla.html({ data, guestCard, scareCard, icon, typeIcon, famIcon, TYPE, FAM, ghost, hotelBack })), '.str,.box');
// dĺžka mien na jeden riadok
await pg.setContent(doc(CSS, html)); await pg.evaluate(() => document.fonts.ready);
const two = await pg.evaluate(() => [...document.querySelectorAll('.menog,.veta')].filter(e => e.getClientRects()[0].height > parseFloat(getComputedStyle(e).lineHeight) * 1.6).map(e => e.textContent)); if (two.length) { bad++; console.log('DVA RIADKY', two); }
await browser.close(); console.log(`karty: ${cards.length}, chyby rozloženia: ${bad}`); if (bad) process.exitCode = 1;
