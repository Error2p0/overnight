// SPOILERY. Indície: html na tlač, alt = slovný opis kresby pre textovú verziu.
const W=(s)=>`<div class="stroj">${s}</div>`;
export const stopy = [
{ id:'C1', kolo:1, titul:'Náčrt kancelárie', styl:'papier',
  alt:'Pôdorys kancelárie na poschodí. Dvoje dvere: jedny na hlavné schodisko, druhé na zadné schodisko. Pri okne trezor (zamknutý). Uprostred písací stôl. Telo leží medzi stolom a krbom, v krbe ešte tlie papier. Pri tele leží bronzová soška kamzíka. Na stenách sú len obrazy, nijaké hodiny.',
  html:`<svg viewBox="0 0 420 250" class="kresba">
  <rect x="20" y="15" width="380" height="215" fill="none" stroke="#000" stroke-width="5"/>
  <g fill="#fff" stroke="#fff" stroke-width="7"><line x1="60" y1="230" x2="105" y2="230"/><line x1="20" y1="160" x2="20" y2="200"/><line x1="180" y1="15" x2="250" y2="15"/></g>
  <g fill="none" stroke="#000"><path d="M60 230 v-45 a45 45 0 0 1 45 45"/><path d="M20 160 h40 a40 40 0 0 1 -40 40"/><path d="M180 12h70M180 18h70" stroke-width="1.5"/></g>
  <rect x="265" y="22" width="48" height="36" fill="#ddd" stroke="#000" stroke-width="1.6"/><circle cx="289" cy="40" r="7" fill="#fff" stroke="#000"/>
  <rect x="150" y="75" width="105" height="48" fill="#eee" stroke="#000" stroke-width="1.6"/><rect x="185" y="83" width="34" height="24" fill="#fff" stroke="#000"/><circle cx="202" cy="60" r="11" fill="#fff" stroke="#000"/>
  <path d="M400 95h-26v75h26" fill="#bbb" stroke="#000" stroke-width="1.6"/><path d="M382 150q-6-14 3-24q0 9 6 12q4 8-2 12z" fill="#fff" stroke="#000"/>
  <g transform="translate(300 150) rotate(-18)" fill="#fff" stroke="#000" stroke-width="2"><circle cx="-46" cy="0" r="10"/><path d="M-36-11h44l38-5v9l-38 5 38 6v9l-40-3h-42z"/><path d="M-20-11l14-20M-22 11l-16 18"/></g>
  <path d="M232 178l6-16 5 6 14 0 4-7 3 9-4 14h-3l-1-9h-14l-3 9h-4z" fill="#000"/>
  <g font-family="Josefin Sans" font-size="11"><text x="112" y="222">k hlavnému schodisku</text><text x="66" y="172">k zadnému</text><text x="66" y="185">schodisku</text><text x="196" y="31">okno</text><text x="318" y="38">trezor</text><text x="318" y="51">(zamknutý)</text><text x="156" y="137">písací stôl</text><text x="340" y="88">krb, tlie</text><text x="346" y="186">papier</text><text x="215" y="198">soška kamzíka</text><text x="282" y="206">telo</text><text x="34" y="40">na stenách len</text><text x="34" y="53">obrazy, žiadne</text><text x="34" y="66">hodiny</text></g></svg>
  <p>Kancelária je na poschodí. Riaditeľ leží medzi stolom a krbom. Niekto ho udrel zozadu bronzovou soškou kamzíka, ktorá stála na stole. Nič iné nie je rozbité, len jeho vreckové hodinky. Do kancelárie sa dá prísť hlavným aj zadným schodiskom.</p>` },
{ id:'C2', kolo:1, titul:'Vreckové hodinky', styl:'papier',
  alt:'Kresba vreckových hodiniek s prasknutým sklom. Ručičky stoja na 11:05.',
  html:`<svg viewBox="0 0 220 235" class="kresba hod"><circle cx="110" cy="22" r="14" fill="none" stroke="#000" stroke-width="4"/><rect x="102" y="34" width="16" height="14" fill="#000"/><circle cx="110" cy="138" r="90" fill="#fff" stroke="#000" stroke-width="6"/><circle cx="110" cy="138" r="80" fill="none" stroke="#000"/>
  ${Array.from({length:60},(_,i)=>{const a=i*Math.PI/30,r=i%5?75:70;return `<line x1="${(110+79*Math.sin(a)).toFixed(1)}" y1="${(138-79*Math.cos(a)).toFixed(1)}" x2="${(110+r*Math.sin(a)).toFixed(1)}" y2="${(138-r*Math.cos(a)).toFixed(1)}" stroke="#000" stroke-width="${i%5?1:2.5}"/>`}).join('')}
  ${Array.from({length:12},(_,i)=>{const a=(i+1)*Math.PI/6;return `<text x="${(110+58*Math.sin(a)).toFixed(1)}" y="${(144-58*Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="16" font-family="EB Garamond">${i+1}</text>`}).join('')}
  <line x1="110" y1="138" x2="${(110+38*Math.sin((11+5/60)*Math.PI/6)).toFixed(1)}" y2="${(138-38*Math.cos((11+5/60)*Math.PI/6)).toFixed(1)}" stroke="#000" stroke-width="6" stroke-linecap="round"/><line x1="110" y1="138" x2="${(110+64*Math.sin(Math.PI/6)).toFixed(1)}" y2="${(138-64*Math.cos(Math.PI/6)).toFixed(1)}" stroke="#000" stroke-width="3.5" stroke-linecap="round"/><circle cx="110" cy="138" r="5"/>
  <path d="M160 92l-22 14 6 12-24 8M138 106l-12-22M144 118l22 14" fill="none" stroke="#000" stroke-width="1.2"/></svg>
  <p>Hodinky sa rozbili pri páde a zastali o <b>23:05</b>.</p><p>Kornel na ne nedal dopustiť. Každé poludnie si ich nastavoval podľa signálu zo železničnej stanice a chválil sa, že idú presnejšie než Praha.</p>` },
{ id:'C3', kolo:1, titul:'Dohoda o kúpe', styl:'uradny',
  html:W(`<h4>DOHODA O KÚPE HOTELA</h4><p>uzavretá 14. novembra 1927 medzi</p><p>predávajúcim: <b>Kornel Hradný</b><br>kupujúcou: <b>Margita Kardošová</b></p><p>1. Kupujúca zložila zálohu <b>200 000 Kč</b> do úschovy u notára. Predávajúci ju dostane pri podpise kúpnej zmluvy.</p><p>2. Kupujúca zaplatí zvyšok ceny do <b>polnoci 31. decembra 1927</b>.</p><p>3. Ak termín nedodrží, dohoda zaniká a záloha pripadne predávajúcemu.</p>`)+`<p class="ruka">Predĺžiť? Nie! K. H.</p>` },
{ id:'C4', kolo:1, titul:'Program večera', styl:'ozdobny',
  html:`<h4 class="deco">Silvester 1927</h4><p class="stred">Vážení hostia, hodinky odovzdajte pri vchode.<br>Všetky hodiny v dome riadia jedny hlavné hodiny v suteréne.</p><table class="program"><tr><td>19:30</td><td>Slávnostná večera</td></tr><tr><td>21:30</td><td>Tanec, hrá hotelová kapela</td></tr><tr><td>23:00</td><td>Tombola, žrebuje JUDr. Oskar Blaho, ceny odovzdáva pani Klára Hradná</td></tr><tr><td>23:30</td><td>Vystúpenie: Lola Perlová a kapela</td></tr><tr><td>23:50</td><td>Nástup na prípitok</td></tr><tr><td>00:00</td><td>Prípitok a ohňostroj</td></tr></table><p class="ruka">Ohňostroj zrušený, víchrica. F. Z.</p>` },

{ id:'C5', kolo:2, titul:'Obhorený list', styl:'papier spaleny',
  html:W(`<p>. . . horská úverová ban . . .</p><p>. . . s poľutovaním oznamu . . .<br>. . . . . . . . . . . . . . . .<br>. . . . . . . . . . . . . . . .<br>. . . . . . . . . . . . . . . .</p><p>. . . . . . s úctou . . .</p>`)+`<p>Zvyšok listu z krbu v kancelárii. Papier ešte tlel, keď telo našli. Viac sa už prečítať nedá.</p>` },
{ id:'C6', kolo:2, titul:'List bez podpisu', styl:'papier',
  html:`<p class="ruka velka">Matej je mŕtvy a Vy budete pripíjať šampanským.<br>Do Nového roka to priznáte pred všetkými.<br>Inak Vám pravdu pripomeniem ja.</p><p>List ležal v zásuvke riaditeľovho stola. Poštová pečiatka je z 23. decembra.</p>` },
{ id:'C7', kolo:2, titul:'Stolový kalendár', styl:'papier',
  html:`<div class="kalendar"><h4>31. december, sobota</h4><p class="ruka">T. L. – 12 000! Do piatka, alebo súd.<br>M. K. – nepredlžovať.<br>F. Z. – od januára končí. Dnes akýsi nesvoj.<br>K. – vie už o rozvode? Čudne sa na mňa díva.<br>O. B. – vypísať faktúry za rok.<br>J. S. – ten list je od neho?<br>L. P. – dať všetko do poriadku.<br>I. D. – vrátiť zápisník? Nie.</p></div><p>Riaditeľova posledná strana v kalendári. Vedľa neho stála prázdna šálka od kávy.</p>` },
{ id:'C14', kolo:2, titul:'Perla', styl:'papier',
  alt:'Kresba jednej perly s kúskom roztrhnutej nitky.',
  html:`<svg viewBox="0 0 200 90" class="kresba" style="width:80mm;margin:6mm auto"><path d="M10 62q30-34 62-16" fill="none" stroke="#000" stroke-width="1.4"/><path d="M128 48q16 14 34 4l8 6m-8-6l6-8" fill="none" stroke="#000" stroke-width="1.4"/><circle cx="100" cy="46" r="29" fill="#eee" stroke="#000" stroke-width="2"/><circle cx="91" cy="37" r="8" fill="#fff"/><path d="M78 60a29 29 0 0 0 44 0" fill="none" stroke="#777"/></svg><p>Ležala na prahu kancelárie. Na podlahe na chodbe sa našli ešte dve.</p>` },

{ id:'C10', kolo:3, titul:'Lístok z kuchyne', styl:'papier uzky',
  html:W(`<h4>KUCHYŇA · objednávka</h4><p>1 × čierna káva, bez cukru<br>Kam: <b>kancelária, p. riaditeľ</b><br>Doručené: <b>23:20</b> <small>(podľa hodín v kuchyni)</small></p>`)+`<p class="ruka">Ďakujem. Kornel H.</p><p>Pri doručení sa vždy podpisuje ten, kto si objednal.</p>` },
{ id:'C9', kolo:3, titul:'Program rozhlasu', styl:'noviny',
  html:`<h4 class="noviny">ROZHLAS · sobota 31. decembra</h4><table class="program"><tr><td>20:00</td><td>Veselý silvestrovský večer</td></tr><tr><td>21:30</td><td>Tanečná hudba z Prahy</td></tr><tr><td>22:15</td><td>Prehľad roka, správy</td></tr><tr><td>22:30</td><td>Dychová hudba</td></tr><tr><td>23:00</td><td>A. Dvořák: Humoreska, potom husľové skladby</td></tr><tr><td>23:30</td><td>Operetné melódie</td></tr><tr><td>00:00</td><td>Zvony a novoročný pozdrav</td></tr></table><p>Vystrihnuté zo včerajších novín.</p>` },
{ id:'C13', kolo:3, titul:'Výpoveď kuchárky Apolónie', styl:'papier',
  html:`<p class="uvodzovky">„Od pol dvanástej mi v kuchyni vysedávali muzikanti, huslista si porezal prst na pohári. Slečna Lola vraj musela spievať bez hudby. Obväzovala som ho, a preto som až o 23:45 niesla Jurovi Sivoňovi čaj do zamestnaneckej izby. Sedel pri rádiu, ruky mal červené a pod topánkami mláku, akoby práve prišiel zvonka. Ako dlho tam bol, neviem. Bol zamyslený, na nič sa ma nespýtal.“</p><p class="podpis">Apolónia, kuchárka</p>` }
];
export const uvod = {
  prichod:`Vitajte v horskom hoteli Vdovin štít. Je sobota 31. decembra 1927. Vonku zúri víchrica, cesta do údolia je zaviata a najbližší vlak pôjde až zajtra. Pri vchode ste podľa hotelového zvyku odovzdali hodinky do striebornej misy. Riaditeľ Kornel Hradný ju zamkol do trezora a zasmial sa: „Dnes platí len čas môjho hotela!“ Vlastné zlaté hodinky si však nechal, tie nedá z ruky nikdy.`,
  vecer:`Po večeri, okolo deviatej, na chvíľu zablikali svetlá. Víchrica, povedali si všetci a tancovalo sa ďalej. O desiatej odišiel riaditeľ do svojej kancelárie na poschodí, vraj ešte musí dokončiť papiere. O jedenástej bola v salóne tombola, o pol dvanástej spievala Lola Perlová.`,
  polnoc:`Hodiny v salóne odbili polnoc. Pripili ste si, objímali ste sa, len riaditeľ neprišiel. O päť minút išli po neho recepčný Florián a doktor Lipták. Našli ho v kancelárii. Bol mŕtvy a nebola to nehoda.\n\nTelefón nefunguje. Polícia príde najskôr ráno. A vrah je medzi vami.`,
  kolo1:`Hodiny v salóne ukazujú 00:10. Všetci sedíte pri jednom stole. Otvorte si brožúru na strane „1. kolo“.`,
  kolo2:`Hodiny v salóne ukazujú 00:20. Doktor a Florián sa vrátili do kancelárie a prezreli ju dôkladnejšie. Na stôl položili, čo našli.`,
  kolo3:`Hodiny v salóne ukazujú 00:30. Víchrica zrazu utíchla a mraky sa roztrhli. Pozriete sa z okna. Hlboko v doline práve v tejto chvíli vyletel prvý ohňostroj. Potom druhý, tretí, celé údolie svieti. A zdola počuť zvony zo všetkých kostolov naraz.\n\nPozriete na hodiny v salóne a potom na rozbité hodinky na stole. Koľko vlastne ukazovali hodiny v hoteli, keď sa Kornelovi rozbili tie jeho?\n\nZa dverami medzitým čaká personál. Priniesol papiere a chce niečo povedať.`
};
export const napovedy = [
  ['Prvá nápoveda','Kornelove hodinky šli presne podľa stanice. V doline oslavujú polnoc teraz. Ktoré hodiny teda nešli dobre a o koľko?'],
  ['Druhá nápoveda','Keď sa Kornelove hodinky rozbili o 23:05, hodiny v hoteli ukazovali 23:35. Otázka na 23:05 je preto zbytočná. Spýtajte sa každého, kde bol o 23:35 a kto ho tam videl.'],
  ['Tretia nápoveda','O 23:35 nemali svedka len traja. Jeden z nich však počul niečo, čo si nemohol vymyslieť: porovnajte jeho slová s Programom rozhlasu. Druhý bol hore už skôr, no kroky na zadnom schodisku prišli zdola a zbehli zase dolu.']
];
export const vypovede = {
  lola:{ titul:'Výpoveď Loly Perlovej', text:`„Od začiatku tomboly až do prípitku som bola v salóne. Najprv som spievala medzi ťahmi, od 23:30 do 23:50 som mala veľké vystúpenie. Videl ma celý salón. Kornel mi dlhoval gážu, ale o život by som ho nepripravila.“`, pozn:'Hostia zo salóna jej slová potvrdzujú. Lola nie je vrah. Išla si ľahnúť a do hry už nezasiahne.' },
  drobna:{ titul:'Výpoveď Ireny Drobnej', text:`„Počas tomboly som vyvolávala fotografie v tmavej komore. Potom som od 23:30 do 23:50 sedela v prvom rade a počúvala Lolu Perlovú. Predtým, o 22:30, som na chodbe videla pani Kláru s kufrom.“`, pozn:'Hostia pri vedľajšom stole potvrdzujú, že od 23:30 sedela v prvom rade. Irena nie je vrah. Išla si ľahnúť a do hry už nezasiahne.' }
};
export const riesenie = {
  vrah:'JUDr. Oskar Blaho, notár',
  nahlas:[
   `Celý večer ste sa pýtali, kde kto bol o 23:05. Lenže to bola nesprávna otázka.`,
   `Kornelove hodinky šli presne. Nešli presne hodiny hotela. O deviatej, keď zablikali svetlá, ich Florián posunul o pol hodiny dopredu. Chcel, aby kúpna dohoda prepadla skôr. Preto v doline oslavovali polnoc, až keď hotel ukazoval 00:30. A preto sa doktorovi zdalo telo priveľmi teplé.`,
   `Keď Kornelove hodinky zastali o 23:05, hodiny v hoteli ukazovali 23:35. O 23:20 ešte podpisoval objednávku kávy.`,
   `Kto teda nemá svedka o 23:35? Margita, Florián a doktor stáli spolu na recepcii. Lola spievala a Irena ju počúvala z prvého radu. Zostávajú traja: Klára, Juraj a notár.`,
   `Juraj tvrdil, že o pol dvanástej hrali v rozhlase Humoresku. V programe však o pol dvanástej stojí niečo iné. Humoreska sa vysielala o jedenástej, teda presne vtedy, keď hodiny hotela ukazovali pol dvanástej. To si nemohol vymyslieť ani vyčítať z novín. Juraj pri prijímači naozaj sedel.`,
   `Klára čakala v knižnici na poschodí. Vrah však prišiel zdola: po zadnom schodisku niekto vyšiel hore a zbehol dolu, až keď doktor odišiel z recepcie. Vtedy už bol doktor v knižnici a Klára s ním. Jej perly sa roztrhli skôr, keď počúvala hádku pri dverách.`,
   `Notár tvrdil, že sedel vzadu v salóne a počúval Lolu. V plnej sále to nikto nemohol ani potvrdiť, ani vyvrátiť. Klamať o tom, kde bol, však smie len vrah. A kto z troch bez svedka klame, to už vieme: nie Juraj, nie Klára. Ak navyše spomenul kapelu, prezradil sa sám. Kapela vôbec nehrala, muzikanti sedeli od pol dvanástej v kuchyni.`,
   `Kornela Hradného zabil jeho priateľ a notár Oskar Blaho. Strážil zálohu 200 000 korún a prehral ju na burze. Kornel dostal z banky list, že na účte nič nie je, a po polnoci chcel vidieť peniaze. Blaho ho udrel a list hodil do krbu. O posunutých hodinách nič netušil. Falošné alibi dostal darom, a preto sa ho tak ochotne držal.`,
   `Ráno polícia otvorila trezor. V striebornej mise tikali hodinky všetkých hostí. Každé ukazovali o pol hodiny menej než hodiny na stene.` ],
  kroky:[
   ['Hotelové hodiny idú o 30 minút dopredu.','Ohňostroj o 00:30, Program rozhlasu a Jurajova Humoreska, teplota tela, Floriánovo tajomstvo.'],
   ['Vražda sa stala o 23:35 hotelového času.','Hodinky obete idú podľa stanice, v kancelárii hotelové hodiny nie sú. Lístok z kuchyne o 23:20 to potvrdzuje.'],
   ['O 23:35 nemajú svedka len traja.','Margita + Florián + doktor na recepcii, Lola + Irena + salón. Bez svedka sú Klára, Juraj a Oskar Blaho.'],
   ['Juraj hovorí pravdu.','O pol dvanástej hotelového času počul Humoresku. Kto by si alibi vymyslel podľa novín, povedal by operetné melódie.'],
   ['Klára nebola na schodisku.','Florián počul, že niekto zbehol dolu zadným schodiskom, až keď doktor odišiel hore. Doktor vtedy sedel s Klárou v knižnici.'],
   ['Oskar Blaho v salóne nebol.','Nikto ho tam nevidel. Ak spomenul kapelu, prezradil sa. Podľa kuchárky sedeli muzikanti od 23:30 v kuchyni. Inak ostal posledný z troch bez svedka.'],
   ['Mal dôvod.','Dohoda o kúpe: pri podpise mal Kornel dostať zálohu z úschovy. Margita vie, že úschovu zariadil notár. Obhorený list poslala banka a s poľutovaním v ňom niečo oznamuje. Kto iný by pálil správu o peniazoch než ten, kto ich mal strážiť?'] ]
};
