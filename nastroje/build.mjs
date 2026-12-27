// Vyrobí všetky PDF. Bezpečné súbory idú do tlac/, prezrádzajúce do SPOILERS/tlac/.
import fs from 'node:fs';
import path from 'node:path';
import { koren, postavy, stopy, uvod, vypovede, riesenie, napovedy } from './obsah.mjs';
import { sprievodca, poznamky } from './sprievodca.mjs';
import { chromium } from 'playwright';

const font = (rodina, subor, w = 400, st = 'normal') => ['latin', 'latin-ext'].map(s => {
  const b = fs.readFileSync(path.join(koren, 'assets/fonts', `${subor}-${s}-${w}-${st}.woff2`)).toString('base64');
  const r = s === 'latin' ? 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212' : 'U+0100-02BA,U+1E00-1E9F,U+20A0-20AB,U+2113';
  return `@font-face{font-family:'${rodina}';font-weight:${w};font-style:${st};src:url(data:font/woff2;base64,${b}) format('woff2');unicode-range:${r}}`;
}).join('');
const FONTY = font('EB Garamond', 'eb-garamond') + font('EB Garamond', 'eb-garamond', 400, 'italic') + font('EB Garamond', 'eb-garamond', 600)
  + font('Limelight', 'limelight') + font('Josefin Sans', 'josefin-sans') + font('Josefin Sans', 'josefin-sans', 600)
  + font('Courier Prime', 'courier-prime') + font('Courier Prime', 'courier-prime', 700) + font('Caveat', 'caveat', 500);

const CSS = `${FONTY}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact}
body{font:12.2pt/1.36 'EB Garamond',serif;color:#000;hyphens:none}
h1,h2,.deco{font-family:'Limelight',serif;font-weight:400;line-height:1.1}
h3,.st{font-family:'Josefin Sans',sans-serif;font-weight:600;font-size:10.5pt;letter-spacing:.04em;margin:3.2mm 0 .8mm}
p{margin:0 0 2mm}ul,ol{margin:0 0 2mm 5mm}li{margin:0 0 1.1mm}
small{font-size:9.5pt}
.a4{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page}
.a4l{width:297mm;height:210mm;position:relative;overflow:hidden;break-after:page;display:flex}
.a5{font-size:13.6pt;width:148.5mm;height:210mm;position:relative;overflow:hidden;padding:13mm 14mm 14mm}
.a4>.in{padding:17mm 18mm 16mm;height:100%}
.ram{position:absolute;inset:6mm;border:1.1pt solid #000;pointer-events:none}
.ram:before{content:'';position:absolute;inset:1.1mm;border:.4pt solid #000}
.pata{position:absolute;left:0;right:0;bottom:7.5mm;text-align:center;font:400 8.5pt 'Josefin Sans'}
.obal{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%}
.obal h1{font-size:27pt;margin:3mm 0}.obal .rola{font-style:italic;font-size:14pt}
.stop{border:1.2pt solid #000;padding:2.2mm 3mm;text-align:center;font:600 10pt/1.3 'Josefin Sans';margin-top:3mm}
.karta{border:.8pt solid #000;padding:2.4mm 3.4mm;margin:2mm 0 3mm;background:#f1f1f1}
table{border-collapse:collapse;width:100%}
.cas td{padding:.7mm 0;vertical-align:top}.cas td:first-child{width:15mm;font-weight:600}
.program td{padding:.9mm 0;vertical-align:top}.program td:first-child{width:17mm;font-weight:600}
.mriezka td,.mriezka th{border:.5pt solid #000;height:9.6mm;padding:1mm;font-size:9.5pt;text-align:left;font-weight:400}.mriezka th{font:600 8.5pt/1.15 'Josefin Sans';background:#eee}
.stroj{font:11.3pt/1.42 'Courier Prime',monospace}.stroj h4{font-size:12pt;margin-bottom:3mm;text-align:center}.stroj small{font-size:9.5pt}
.ruka{font:500 16pt/1.25 'Caveat',cursive}.velka{font-size:20pt;margin-bottom:6mm}
.indicia{font-size:13.6pt;width:148.5mm;height:210mm;padding:12mm 13mm;position:relative;overflow:hidden}
.indicia .hl{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.6pt solid #000;padding-bottom:1.6mm;margin-bottom:4.5mm}
.indicia .hl h2{font-size:17pt}.indicia .hl span{font:600 9.5pt 'Josefin Sans'}
.telo-i{border:.5pt solid #777;padding:6mm 7mm}
.kresba{display:block;width:100%;margin-bottom:3mm}.hod{width:62mm;margin:0 auto 4mm}
.papier .telo-i{border:0;padding:0}
.uradny .telo-i{border:1.4pt double #000}
.ozdobny .telo-i{border:2pt solid #000;outline:.5pt solid #000;outline-offset:-3mm;padding:9mm}
.ozdobny h4{font-size:22pt;text-align:center;margin-bottom:3mm}.stred{text-align:center;font-style:italic;margin-bottom:5mm}
.spaleny .stroj{border:1.6pt solid #000;border-radius:38% 12% 46% 9%/14% 42% 11% 35%;padding:15mm 12mm;margin:4mm 0 7mm;background:radial-gradient(ellipse at 50% 50%,#fff 45%,#aaa 78%,#222 100%)}
.noviny .telo-i{border:0;border-top:2pt double #000;border-bottom:2pt double #000;column-rule:.4pt solid #000}
h4.noviny{font:600 15pt 'EB Garamond';text-align:center;margin-bottom:3mm;border-bottom:.5pt solid;padding-bottom:2mm}
.uzky .stroj{border:.8pt dashed #000;padding:6mm;width:88mm;margin:4mm auto}.uzky .ruka{text-align:center;font-size:22pt;margin-bottom:6mm}
.kalendar{border:1pt solid #000;padding:5mm 6mm;margin-bottom:5mm;background:repeating-linear-gradient(#fff 0 9.4mm,#bbb 9.4mm 9.6mm)}
.kalendar h4{font:600 13pt 'Josefin Sans';margin-bottom:3mm;background:#fff}.kalendar .ruka{line-height:9.6mm;font-size:17pt}
.ustrizok{width:84mm;margin:8mm auto 10mm;border:1.2pt solid #000;border-left:3pt dotted #000;padding:5mm;text-align:center;font:600 11pt/1.4 'Josefin Sans';transform:rotate(-3deg)}
.cislo{font:400 44pt/1.15 'Limelight'}
.uvodzovky{font-size:14.5pt;line-height:1.45;font-style:italic}.podpis{text-align:right;margin-top:4mm}
.rez{position:absolute;border:0 dashed #888}
.seda{color:#444}
@page{margin:0}
`;
const strana = (t, orient) => `<!doctype html><html lang="sk"><meta charset="utf-8"><style>${CSS}@page{size:${orient}}</style><body>${t}</body></html>`;

// --- kresby ---
export const hotel = (w = 90) => `<svg viewBox="0 0 300 190" style="width:${w}mm;display:block" stroke="#000" stroke-linejoin="round">
<rect x="1" y="1" width="298" height="188" fill="#111" stroke="none"/>
<circle cx="236" cy="42" r="17" fill="#fff" stroke="none"/><circle cx="229" cy="38" r="15" fill="#111" stroke="none"/>
${[[30, 24], [62, 48], [92, 20], [270, 82], [196, 20], [150, 14], [20, 70], [282, 26], [118, 52], [205, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#fff" stroke="none"/>`).join('')}
<path d="M0 150L52 84 78 108 128 38 160 80 178 66 232 116 256 98 300 140V190H0z" fill="#fff"/>
<path d="M128 38L118 74 130 90 122 122 146 104 160 80zM52 84L46 112 60 124 78 108zM178 66L174 92 192 108 232 116z" fill="#999" stroke="none"/>
<path d="M0 160Q70 138 150 154T300 150V190H0z" fill="#fff"/>
<g fill="#fff" stroke-width="1.6"><path d="M96 158V124H204V158z"/><path d="M88 126L112 102H188L212 126z" fill="#222"/><path d="M136 126V96L150 78 164 96V126z"/><path d="M131 97L150 73 169 97z" fill="#222"/><circle cx="150" cy="104" r="6.5"/><path d="M150 104V99.500M150 104L153 106" fill="none"/></g>
<g fill="#222" stroke="none">${[103, 117, 175, 189].map(x => `<rect x="${x}" y="131" width="8" height="9"/><rect x="${x}" y="145" width="8" height="8"/>`).join('')}<path d="M143 158v-16a7 7 0 0 1 14 0v16z"/></g>
<g fill="#222" stroke="none">${[[24, 170], [40, 176], [60, 168], [236, 170], [256, 178], [276, 168], [222, 180]].map(([x, y]) => `<path d="M${x} ${y - 24}l8 14h-5l7 12h-20l7-12h-5z"/>`).join('')}</g></svg>`;
const linka = `<svg viewBox="0 0 200 10" style="width:62mm;margin:3mm auto;display:block"><path d="M0 5h84M116 5h84" stroke="#000"/><path d="M100 0l7 5-7 5-7-5zM88 5l3-2 3 2-3 2zM106 5l3-2 3 2-3 2z" fill="#000"/></svg>`;

const velke = (t) => t[0].toUpperCase() + t.slice(1);
const zoz = (a) => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const P = Object.fromEntries(postavy.map(p => [p.id, p]));

// --- brožúra: 8 strán A5 ---
function brozura(p) {
  const s = [];
  s.push(`<div class="obal">${hotel(86)}<h1>${p.meno}</h1><p class="rola">${p.rola}</p>${linka}<p>Silvester 1927<br>Hotel Vdovin štít</p><div class="stop">Tajné. Číta len hráč tejto postavy.<br>Otvorte, až keď hostiteľ povie.</div></div><div class="ram"></div>`);
  s.push(`<h2 style="font-size:19pt">Kto ste</h2>${linka}<p><b>${p.meno}</b>, ${p.rola}, ${p.vek} rokov.</p><p>${p.kto}</p><h3>Vaše tajomstvo</h3><div class="karta">${p.tajomstvo}</div><h3>Prečo vás budú podozrievať</h3><p>${p.podozrenie}</p><h3>Vaše ciele</h3>${zoz(p.ciele.map(([t, b]) => `${t} <b>(${b} ${b === 1 ? 'bod' : 'body'})</b>`))}`);
  s.push(`<h2 style="font-size:19pt">Váš večer</h2>${linka}<p>Časy sú také, aké ste videli na hodinách v hoteli.</p><table class="cas">${p.vecer.map(([h, , t]) => `<tr><td>${h}</td><td>${t}</td></tr>`).join('')}</table><h3>Koho poznáte</h3><div style="font-size:12.4pt;line-height:1.28">${p.vztahy.map(([i, t]) => `<p style="margin-bottom:1.1mm"><b>${velke(P[i].kratko)}.</b> ${t}</p>`).join('')}</div>`);
  for (const n of [1, 2, 3]) {
    const k = p.kola[n];
    s.push(`<h2 style="font-size:19pt">${n}. kolo</h2>${linka}<h3>Viete</h3>${zoz(k.viete)}<h3>Urobte</h3><div class="karta">${k.urobte}</div><h3>Držte v tajnosti</h3><p>${k.skryte}</p><h3>Opýtajte sa</h3>${zoz(k.opytajte)}<div class="stop">${n < 3 ? `STOP. Ďalej čítajte až v ${n + 1}. kole.` : 'Toto je posledné kolo. Potom sa hlasuje.'}</div>`);
  }
  s.push(`<h2 style="font-size:19pt">Moje poznámky</h2>${linka}<p>Kto kde bol a kto to potvrdil?</p><table class="mriezka"><tr><th style="width:28mm">Meno</th><th style="width:16mm">Kedy</th><th>Kde</th><th>Svedok</th></tr>${postavy.filter(x => x.id !== p.id).map(x => `<tr><td>${velke(x.kratko)}</td><td></td><td></td><td></td></tr>`).join('')}</table><h3>Čo mi nesedí</h3>${'<div style="border-bottom:.4pt solid #777;height:8.6mm"></div>'.repeat(5)}`);
  s.push(`<div class="obal"><h3>Pravidlá</h3><div style="text-align:left"><ul><li>Vrah je presne jeden a konal sám. Vie o tom od začiatku.</li><li>O vražde a o tom, čo s ňou súvisí, smie klamať <b>len vrah</b>.</li><li>Ostatní nesmú klamať o tom, kde boli a čo videli. Môžu však odmietnuť odpoveď.</li><li>V 3. kole musí každý okrem vraha na priamu otázku, kde bol, odpovedať pravdivo.</li><li>Brožúru nikomu neukazujte ani z nej nečítajte nahlas. Hovorte vlastnými slovami.</li><li>Spýtajú sa vás na niečo, čo v brožúre nie je? Povedzte: „Na to si nespomínam.“ Miesta, časy ani svedkov si nevymýšľajte.</li></ul></div>${linka}${hotel(60)}</div><div class="ram"></div>`);
  return s;
}
const a5 = (h, i) => `<div class="a5">${h}${i > 1 && i < 8 ? `<div class="pata">${i}</div>` : ''}</div>`;
const mobil = (s) => s.map((h, i) => `<div style="break-after:page">${a5(h, i + 1)}</div>`).join('');
// skladaná brožúra: strany 8|1, 2|7, 6|3, 4|5
const skladana = (s) => [[8, 1], [2, 7], [6, 3], [4, 5]].map(([a, b]) => `<div class="a4l">${a5(s[a - 1], a)}${a5(s[b - 1], b)}</div>`).join('');

// --- indície ---
const indicia = (x) => `<div class="indicia ${x.styl}"><div class="hl"><h2>${x.titul}</h2><span>${x.kolo}. kolo</span></div><div class="telo-i">${x.html}</div></div>`;
const vypoved = (x) => `<div class="indicia papier"><div class="hl"><h2>${x.titul}</h2><span>1. kolo</span></div><div class="telo-i"><p class="uvodzovky">${x.text}</p><p style="margin-top:6mm">${x.pozn}</p></div></div>`;
function dvojice(karty) {
  let o = ''; for (let i = 0; i < karty.length; i += 2) o += `<div class="a4l">${karty[i]}${karty[i + 1] ?? '<div class="a5"></div>'}<div class="rez" style="left:148.5mm;top:0;height:210mm;border-left-width:.6pt"></div></div>`; return o;
}
const titulka = (nadpis, text) => `<div class="a4l"><div class="ram"></div><div class="obal" style="width:100%;padding:0 40mm"><h1>${nadpis}</h1>${linka}<div style="font-size:14pt">${text}</div></div></div>`;
const indicie = [1, 2, 3].map(n => { const k = stopy.filter(s => s.kolo === n); return titulka(`${n}. kolo`, `<p>${k.length < 5 ? `Nasledujú ${k.length} indície` : `Nasleduje ${k.length} indícií`}${n === 3 ? ' a text na čítanie' : ''}. Rozstrihnite ich, preložte textom dovnútra a vložte do obálky „Indície, ${n}. kolo“.</p>${n === 3 ? '<p>Text na čítanie dajte navrch. Hostiteľ ho prečíta hneď po otvorení obálky.</p>' : ''}<p>Ak hráte tiež, nečítajte ich.</p>`) + dvojice([...(n === 3 ? [`<div class="indicia papier"><div class="hl"><h2>Prečítajte nahlas</h2><span>3. kolo</span></div><div class="telo-i"><p>Čítajte pomaly, je to dôležité. Potom vyložte ostatné indície.</p>${uvod.kolo3.split('\n\n').map(t => `<p class="uvodzovky" style="margin-top:4mm">${t}</p>`).join('')}</div></div>`] : []), ...k.map(indicia)]); }).join('')
  + titulka('Neprítomní hostia', '<p>Nasledujúce dve karty použite len vtedy, keď niektorú z dvoch nepovinných postáv nikto nehrá. Kartu chýbajúcej postavy prečítajte nahlas v 1. kole, hneď po vyložení indícií. Ostatné odložte.</p>') + dvojice(Object.values(vypovede).map(vypoved))
  + titulka('Nápovedy', '<p>Nasledujú tri nápovedy, od najslabšej po najsilnejšiu. Každú preložte textom dovnútra a vložte do obálky „Nápovedy“.</p><p>Otvorte ich v 3. kole, len ak je stôl bezradný. Po jednej.</p>')
  + dvojice(napovedy.map(([t, x]) => `<div class="indicia papier"><div class="hl"><h2>${t}</h2><span>3. kolo</span></div><div class="telo-i"><p class="uvodzovky">${x}</p></div></div>`));

// --- riešenie ---
const ries = `<div class="a4"><div class="ram"></div><div class="obal" style="padding:0 30mm">${hotel(110)}<h1 style="margin-top:12mm">Riešenie</h1>${linka}<div class="stop" style="font-size:15pt;padding:6mm">STOP! Otvorte až po hlasovaní.<br>Ďalšie strany prezrádzajú vraha.</div><p style="margin-top:8mm">Vytlačte, nečítajte a vložte do obálky „Riešenie“.</p></div></div>
<div class="a4"><div class="in"><h1>Čo sa naozaj stalo</h1>${linka}<p class="seda">Čítajte nahlas, pomaly. Po každom odseku urobte krátku prestávku.</p><div style="font-size:12.6pt;line-height:1.36">${riesenie.nahlas.map(t => `<p style="margin-bottom:3.4mm">${t}</p>`).join('')}</div></div></div>
<div class="a4"><div class="in"><h1>Ako sa na to dalo prísť</h1>${linka}<ol>${riesenie.kroky.map(([a, b]) => `<li style="margin-bottom:2.4mm"><b>${a}</b><br>${b}</li>`).join('')}</ol><h3>Kde kto bol</h3><table class="mriezka"><tr><th>Meno</th><th>Keď hotel ukazoval 23:05</th><th>Keď hotel ukazoval 23:35 (čas vraždy)</th></tr>${[
  ['Klára', 'tombola, na pódiu', 'knižnica, sama'], ['Doktor Lipták', 'ambulancia, sám', 'recepcia, s Floriánom a Margitou'], ['Margita', 'telefónna búdka, sama', 'recepcia, s Floriánom a doktorom'], ['Florián', 'kotolňa, sám', 'recepcia, s Margitou a doktorom'], ['Juraj', 'terasa, sám', 'zamestnanecká izba, sám pri rozhlase'], ['Oskar Blaho', 'tombola, na pódiu', '<b>kancelária</b>'], ['Lola', 'tombola, na pódiu', 'salón, na pódiu'], ['Irena', 'tmavá komora, sama', 'salón, prvý rad']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div></div><div class="a4"><div class="in"><h1>Tajomstvá ostatných</h1>${linka}<p>Prečítajte každému to jeho.</p><p>${postavy.filter(p => p.id !== 'blaho').map(p => `<b>${velke(p.kratko)}:</b> ${p.id === 'florian' ? 'O 21:00 ste v suteréne zablikali svetlami a posunuli hlavné hodiny o pol hodiny dopredu, aby kúpna dohoda prepadla skôr.' : p.tajomstvo}`).join('</p><p>')}</p></div></div>`;

// --- bezpečné tlačoviny ---
const pozvanka = (p) => `<div class="a5" style="padding:15mm 15mm"><div class="ram"></div><div style="text-align:center">${`<div style="display:flex;justify-content:center">${hotel(62)}</div>`}<h1 style="font-size:20pt;margin:4mm 0 1mm">Silvester 1927</h1><p><i>Hotel Vdovin štít vás srdečne pozýva</i></p></div>
<p style="text-align:center;font-size:14pt;margin-top:2mm">Prídete ako<br><b style="font-size:17pt">${p.meno}</b><br><i>${p.rola}</i></p><p>${p.verejne}</p><h3>Čo na seba</h3><p>${p.kostym}</p>
<table style="margin-top:3mm">${['Pre koho', 'Kedy', 'Kde', 'Potvrďte do'].map(t => `<tr><td style="width:27mm;padding-top:1.6mm">${t}:</td><td style="border-bottom:.5pt solid #000"></td></tr>`).join('')}</table>
<p style="position:absolute;left:15mm;right:15mm;bottom:10mm;text-align:center;font-size:11pt"><i>Čaká vás večera a jedna vražda. Hra trvá 2,5 hodiny a je od 16 rokov.</i></p></div>`;
const menovka = (p) => `<div style="height:74mm;position:relative;border-bottom:.5pt dashed #888"><div style="position:absolute;left:0;right:0;top:0;height:37mm;transform:rotate(180deg);display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="deco" style="font-size:21pt">${p.meno}</div><i>${p.rola}</i></div><div style="position:absolute;left:0;right:0;top:37mm;border-top:.4pt dotted #aaa"></div><div style="position:absolute;left:0;right:0;top:37mm;height:37mm;display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="deco" style="font-size:21pt">${p.meno}</div><i>${p.rola}</i></div></div>`;
const menovky = `<div class="a4"><div class="in"><h1>Menovky na stôl</h1>${linka}<p>Vystrihnite po prerušovaných čiarach a preložte po bodkovanej čiare. Menovka stojí ako strieška a meno vidno z oboch strán. Vhodný je tvrdší papier (160 g).</p><p>Na strane sú štyri menovky. Meno na zadnej strane je vytlačené naopak, po preložení sa otočí správne.</p></div></div>` + [0, 4].map(i => `<div class="a4">${postavy.slice(i, i + 4).map(menovka).join('')}</div>`).join('');
const stitok = (a, b) => `<div style="width:95mm;height:44mm;border:1.2pt solid #000;outline:.4pt solid #000;outline-offset:-2mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:4mm"><div class="deco" style="font-size:16pt">${a}</div><div style="font-size:11.5pt;margin-top:1.5mm">${b}</div></div>`;
const stitkyArr = [...[1, 2, 3].map(n => [`Indície, ${n}. kolo`, `Otvorí hostiteľ na začiatku ${n}. kola.`]), ['Riešenie', 'Otvorte až po hlasovaní!'], ['Neprítomní hostia', 'Len keď niektorá nepovinná postava chýba.'], ['Hlasovacie lístky', 'Rozdajte po 3. kole.'], ['Nápovedy', 'V 3. kole, len keď je stôl bezradný.'], ...postavy.map(p => [p.meno, 'Brožúra. Otvorí len hráč tejto postavy.'])];
const stitky = [0, 10].map(i => `<div class="a4"><div style="padding:14mm 8mm;display:grid;grid-template-columns:95mm 95mm;gap:6mm 4mm">${stitkyArr.slice(i, i + 10).map(([a, b]) => stitok(a, b)).join('')}</div>${i ? '<p style="position:absolute;bottom:14mm;left:18mm;right:18mm;text-align:center">Vystrihnite a nalepte na obálky. Na indície stačí obálka C5, na brožúry tiež C5.</p>' : ''}</div>`).join('');
const listok = `<div style="width:105mm;height:148.5mm;padding:9mm 9mm;border:.4pt dashed #999"><h2 style="font-size:16pt;text-align:center">Hlasovací lístok</h2>${linka}${['Moja postava', 'Kto zabil Kornela Hradného?', 'Prečo?', 'Ako a kedy sa to stalo?'].map((t, i) => `<h3>${t}</h3><div style="border-bottom:.5pt solid #000;height:7mm"></div>${i > 1 ? '<div style="border-bottom:.5pt solid #000;height:8mm"></div>' : ''}`).join('')}<h3>Nakoľko ste si istí?</h3><p>&#9675; tipujem &nbsp; &#9675; asi áno &nbsp; &#9675; celkom iste</p></div>`;
const hlasovanie = [0, 1].map(() => `<div class="a4"><div style="display:grid;grid-template-columns:105mm 105mm">${listok.repeat(4)}</div></div>`).join('');

const vystupy = [
  ['tlac/pozvanky.pdf', dvojice(postavy.map(pozvanka)), 'A4 landscape'],
  ['tlac/menovky.pdf', menovky, 'A4'],
  ['tlac/stitky-na-obalky.pdf', stitky, 'A4'],
  ['tlac/hlasovacie-listky.pdf', hlasovanie, 'A4'],
  ['tlac/sprievodca-hostitela.pdf', sprievodca({ hotel, linka, postavy, uvod }), 'A4'],
  ['SPOILERS/tlac/indicie.pdf', indicie, 'A4 landscape'],
  ['SPOILERS/tlac/riesenie.pdf', ries, 'A4'],
  ...postavy.flatMap((p, i) => { const s = brozura(p); const n = `${i + 1}-${p.id}`; return [[`SPOILERS/tlac/brozury-na-tlac/${n}.pdf`, skladana(s), 'A4 landscape'], [`SPOILERS/tlac/brozury-do-mobilu/${n}.pdf`, mobil(s), '148.5mm 210mm']]; })
];
const browser = await chromium.launch();
const page = await browser.newPage();
let chyby = 0;
for (const [f, html, orient] of vystupy) {
  await page.setContent(strana(html, orient)); await page.evaluate(() => document.fonts.ready);
  // kontrola pretečenia: obsah strany nesmie presiahnuť jej výšku ani naraziť na pätu
  const zle = await page.evaluate(() => [...document.querySelectorAll('.a5,.indicia,.a4>.in')].map((e, i) => {
    const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); const lim = r.bottom - parseFloat(cs.paddingBottom) + 1;
    let max = 0; for (const c of e.children) if (getComputedStyle(c).position !== 'absolute') max = Math.max(max, c.getBoundingClientRect().bottom);
    const abs = [...e.children].filter(c => getComputedStyle(c).position === 'absolute' && !c.classList.contains('ram') && !c.classList.contains('pata')).map(c => c.getBoundingClientRect().top);
    return { i, over: Math.round(max - Math.min(lim, ...abs)) };
  }).filter(x => x.over > 0));
  if (zle.length) { chyby++; console.log('PRETEČENIE', f, JSON.stringify(zle)); }
  const out = path.join(koren, f); fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
}
await browser.close();
console.log(`Hotovo: ${vystupy.length} PDF, strán s pretečením: ${chyby}`);
if (chyby) process.exitCode = 1;
