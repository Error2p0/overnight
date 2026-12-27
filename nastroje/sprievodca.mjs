// Sprievodca hostiteľa. Bez spoilerov – hostiteľ hrá tiež.
export const poznamky = {};
const zoz = (a) => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const citaj = (t) => `<div class="karta" style="font-size:13pt;line-height:1.42">${t.split('\n\n').map(x => `<p>${x}</p>`).join('')}</div>`;
export function sprievodca({ hotel, linka, postavy, uvod }) {
  const povinne = postavy.filter(p => !p.nepovinna), nep = postavy.filter(p => p.nepovinna);
  const S = (t) => `<div class="a4"><div class="in">${t}</div></div>`;
  return `
<div class="a4"><div class="ram"></div><div class="obal" style="padding:0 28mm">${hotel(130)}<h1 style="font-size:36pt;margin-top:12mm">Vražda na Vdovinom štíte</h1><p class="rola">Silvester 1927. Hotel odrezaný snehom. Jeden mŕtvy riaditeľ.</p>${linka}<p style="font-size:14pt">Sprievodca hostiteľa</p><p>6 až 8 hráčov od 16 rokov, 2,5 hodiny</p><div class="stop" style="margin-top:12mm">Tento sprievodca nič neprezrádza. Pokojne hrajte s ostatnými.</div></div></div>
${S(`<h1>Čo vás čaká</h1>${linka}
<p>Vy a vaši hostia ste uväznení v horskom hoteli. Riaditeľa niekto zabil a vrah sedí pri stole. Každý hráč má vlastnú brožúru s tajomstvom, cieľmi a úlohami. Počas troch kôl odhaľujete indície, vypytujete sa a na konci hlasujete.</p>
<h3>Koľko vás bude</h3><p>Počítajte aj seba, hostiteľ hrá tiež.</p><table class="mriezka"><tr><th>Hráčov</th><th>Postavy</th></tr>
<tr><td>8</td><td>všetky</td></tr><tr><td>7</td><td>vynechajte jednu z postáv ${nep.map(p => p.meno).join(' alebo ')}</td></tr><tr><td>6</td><td>vynechajte obe</td></tr></table>
<p style="margin-top:2mm">Týchto šesť musí hrať vždy: ${povinne.map(p => p.meno).join(', ')}.</p>
<p>Za chýbajúcu postavu prečítate v 1. kole kartu z obálky „Neprítomní hostia“, na karte je meno postavy. Ak niekto odriekne na poslednú chvíľu, dajte jeho povinnú postavu hráčovi, ktorý mal nepovinnú. Pre menej než šesť hráčov hra nie je.</p>
<h3>Kto dostane ktorú postavu</h3><p>Postavu môže hrať ktokoľvek bez ohľadu na pohlavie, mená pokojne upravte. Nesmelým hosťom dajte Juraja alebo Floriána, výrečným Kláru, Margitu alebo Oskara. Nikto pritom nevie, kto je vrah, ani vy.</p>
<h3>Obsah a vek</h3><p>Hra je od 16 rokov. Spomína sa v nej smrť blízkeho, dlhy, rozvod, podvod a alkohol. Nič sa neopisuje krvavo. Ak niekto z hostí nedávno niekoho stratil, povedzte mu to vopred.</p>
<h3>Čo si pripraviť</h3>${zoz(['vytlačené súbory (ďalšia strana), nožnice, lepidlo','15 obálok C5: 3 na indície, 1 na riešenie, 1 na neprítomných, 1 na nápovedy, 1 na hlasovanie, 8 na brožúry','ceruzku pre každého','misku, do ktorej hostia odložia hodinky a telefóny, a kuchynskú minútku na meranie času','jedlo, pri ktorom nemusíte stáť v kuchyni'])}`)}
${S(`<h1>Tlač bez prezradenia</h1>${linka}
<p>Hráte tiež, preto si nepokazte prekvapenie. Súbory v priečinku <b>SPOILERS/tlac</b> neotvárajte na čítanie, len ich pošlite do tlačiarne. Najlepšie je poprosiť niekoho, kto nehrá, aby vytlačil, rozstrihal a naplnil obálky podľa ďalšej strany. Ak nikoho takého nemáte, robte to sami a texty nečítajte, stačia vám nadpisy.</p>
<table class="mriezka"><tr><th style="width:62mm">Súbor</th><th>Čo s ním</th></tr>
<tr><td>tlac/pozvanky.pdf</td><td>Jednostranne. Rozstrihnite, doplňte miesto, dátum a čas, kedy podávate polievku. Ideálne ich pošlite 2 týždne vopred, stačí aj pár dní.</td></tr>
<tr><td>tlac/menovky.pdf</td><td>Tvrdší papier, vystrihnúť a preložiť.</td></tr>
<tr><td>tlac/stitky-na-obalky.pdf</td><td>Vystrihnúť, nalepiť na obálky.</td></tr>
<tr><td>tlac/hlasovacie-listky.pdf</td><td>Jeden lístok pre každého.</td></tr>
<tr><td>SPOILERS/tlac/brozury-na-tlac (8 súborov)</td><td><b>Obojstranne, na šírku, otáčať po kratšej strane.</b> Skladanie je na ďalšej strane. Každú brožúru vložte do obálky s menom.</td></tr>
<tr><td>SPOILERS/tlac/brozury-do-mobilu</td><td>Namiesto tlače môžete každému poslať jeho súbor, no až na začiatku hry. Povedzte im, že strany 4 až 6 sa čítajú až v jednotlivých kolách. Telefón si nechajú v režime v lietadle.</td></tr>
<tr><td>SPOILERS/tlac/indicie.pdf</td><td>Jednostranne. Pred každým kolom je titulný list, ktorý povie, čo patrí do ktorej obálky. Na konci sú karty do obálok „Neprítomní hostia“ a „Nápovedy“.</td></tr>
<tr><td>SPOILERS/tlac/riesenie.pdf</td><td>Jednostranne, 4 strany. Prvá strana je bezpečná. Zalepte do obálky „Riešenie“.</td></tr></table>
<p style="margin-top:3mm">Všetko je pripravené na čiernobielu tlač na papier A4. Pri tlači zvoľte skutočnú veľkosť (100 %). Pri 8 hráčoch je to asi 55 listov.</p>
<h3>Nemáte obojstrannú tlač?</h3><p>Vytlačte z brožúry strany 1 a 3, papiere vráťte do tlačiarne tak, aby sa tlačilo na čistú stranu, a vytlačte strany 2 a 4. Skúste to najprv na jednej brožúre. Alebo pošlite hosťom verziu do mobilu.</p>
<h3>Atmosféra</h3><p>Sviečky, stará lampa, šálky a poháre po starých rodičoch. Pustite tichú hudbu dvadsiatych rokov, džez alebo valčíky. Na stôl dajte konfety a papierové čiapky, veď je Silvester.</p>
<h3>Jednoduché menu</h3><p>Kapustnica alebo vývar pred začiatkom hry, studená misa a chlebíčky počas hry, koláč po hlasovaní. Prípitok aj bez alkoholu.</p>`)}
${S(`<h1>Deň vopred</h1>${linka}<p>Túto stranu dajte tomu, kto vám pomáha a nehrá. Bez pomocníka ju prejdite sami.</p>
<h3>Skladanie brožúry</h3><ol><li>Každá brožúra sú dva listy potlačené z oboch strán. Prvý list má na jednej strane meno postavy.</li><li>Druhý list položte na stôl tak, aby boli hore čísla strán 6 a 3.</li><li>Naň položte prvý list menom postavy hore. Text je tým zakrytý.</li><li>Oba listy naraz preložte dozadu, aby meno zostalo vonku. Strany idú po sebe od 1 do 8.</li></ol>
<h3>Čo patrí do ktorej obálky</h3><table class="mriezka"><tr><th style="width:52mm">Obálka</th><th>Obsah</th></tr>
<tr><td>Brožúra, pre každého hráča jedna</td><td>brožúra postavy a ceruzka. Menovka patrí na stôl. Čo patrí postavám, ktoré nehrajú, odložte.</td></tr><tr><td>Indície, 1. až 3. kolo</td><td>karty, ktoré idú v súbore za titulným listom kola. V 3. kole je navrchu text na čítanie.</td></tr><tr><td>Neprítomní hostia</td><td>dve karty, pri 8 hráčoch zostane obálka zatvorená</td></tr><tr><td>Nápovedy</td><td>tri karty, zoradené od prvej</td></tr><tr><td>Hlasovacie lístky</td><td>jeden pre každého</td></tr><tr><td>Riešenie</td><td>štyri strany, zalepiť</td></tr></table>
<h3>Skontrolujte</h3>${zoz(['Na každej obálke je štítok a je v nej to, čo má byť.','Obálky, ktoré budete otvárať, máte zoradené pri sebe: 1. kolo, Neprítomní, 2. kolo, 3. kolo, Nápovedy, Hlasovanie, Riešenie.','Každý hráč vie, koho hrá a kedy má prísť.','Minútka funguje a tento sprievodca leží pri vašom mieste.'])}`)}
${S(`<h1>Priebeh večera</h1>${linka}
<table class="mriezka"><tr><th style="width:20mm">Od začiatku</th><th style="width:16mm">Trvá</th><th>Čo sa deje</th></tr>
<tr><td>pred hrou</td><td>30 až 45 min</td><td><b>Polievka a rozhovor.</b> Kým sa všetci zídu. Do dĺžky hry sa to neráta. Ostatné jedlo dajte na stôl, môže sa jesť počas celej hry.</td></tr>
<tr><td>0:00</td><td>20 min</td><td><b>Začiatok.</b> Hostia odložia hodinky a telefóny, nájdu si menovku a predstavia sa podľa pozvánky. Prečítate Príchod.</td></tr>
<tr><td>0:20</td><td>15 min</td><td><b>Čo sa stalo.</b> Prečítate Večer a Polnoc, vysvetlíte pravidlá. Rozdáte brožúry a každý si potichu prečíta strany 2 („Kto ste“) a 3 („Váš večer“).</td></tr>
<tr><td>0:35</td><td>30 min</td><td><b>1. kolo.</b> Zoznámenie, prvé indície.</td></tr>
<tr><td>1:05</td><td>30 min</td><td><b>2. kolo.</b> Nové nálezy, tajné rozhovory.</td></tr>
<tr><td>1:35</td><td>5 min</td><td>Prestávka.</td></tr>
<tr><td>1:40</td><td>30 min</td><td><b>3. kolo.</b> Posledné svedectvá.</td></tr>
<tr><td>2:10</td><td>10 min</td><td><b>Hlasovanie.</b> Každý vyplní lístok potichu a potom ho odôvodní jednou vetou.</td></tr>
<tr><td>2:20</td><td>10 min</td><td><b>Riešenie.</b> Otvoríte obálku a druhú stranu prečítate nahlas. Na tretej je postup, ako sa na to dalo prísť, na štvrtej tajomstvá ostatných. Potom spočítate body.</td></tr></table>
<h3>Ako prebieha jedno kolo</h3><ol><li>Prečítate text na začiatok kola a otvoríte obálku s indíciami. Položte ich doprostred stola. V 1. kole prečítajte aj kartu z obálky „Neprítomní hostia“, ak niekto chýba.</li><li>Každý si potichu prečíta v brožúre svoju stranu na toto kolo (3 minúty).</li><li>Postupne každý urobí, čo má pri slove <b>Urobte</b>. Začína hráč po vašej ľavici (asi 10 minút).</li><li>Nasleduje voľný rozhovor (asi 12 minút, zapnite minútku). Pýtajte sa, dohadujte sa, choďte bokom vo dvojiciach.</li><li>Päť minút pred koncom zavolajte všetkých k stolu. Každý jednou vetou povie, koho podozrieva.</li></ol>
<h3>Pravidlá, ktoré prečítajte nahlas</h3>${zoz(['Vrah je presne jeden, konal sám a vie o tom.','O vražde a o tom, čo s ňou súvisí, smie klamať len vrah.','Ostatní nesmú klamať o tom, kde boli a čo videli. Môžu však povedať: „O tom nebudem hovoriť.“','V 3. kole musí každý okrem vraha na priamu otázku, kde bol, odpovedať pravdivo.','Ciele a tajomstvá, ktoré s vraždou nesúvisia, si chráňte, ako chcete. Môžete mlčať, uhýbať aj zavádzať.','Brožúry sa neukazujú. Hovorte vlastnými slovami.','Kto si nie je istý, čo jeho postava vie, povie: „Na to si nespomínam.“'])}`)}
${S(`<h1>Texty na čítanie</h1>${linka}<h3>Príchod (na začiatku)</h3>${citaj(uvod.prichod)}<h3>Večer (pred rozdaním brožúr)</h3>${citaj(uvod.vecer)}<h3>Polnoc (hneď potom)</h3>${citaj(uvod.polnoc)}`)}
${S(`<h1>Začiatky kôl</h1>${linka}<h3>1. kolo</h3>${citaj(uvod.kolo1)}<h3>2. kolo</h3>${citaj(uvod.kolo2)}<h3>3. kolo</h3><p>Text je v obálke „Indície, 3. kolo“, aby vám nič neprezradil vopred. Otvorte ju až na začiatku kola a text prečítajte nahlas ako prvý.</p>
<h3>Hlasovanie</h3>${citaj('Dosť bolo rečí. Každý teraz napíše, kto zabil Kornela Hradného a prečo. Nikomu lístok neukazujte.')}`)}
${S(`<h1>Body a pomoc</h1>${linka}
<h3>Body</h3>${zoz(['Správny vrah: 3 body. Správny dôvod: 1 bod navyše. Správne vysvetlené, ako a kedy sa to stalo: 1 bod navyše.','Vrahovi sa hlasovací lístok nepočíta. Má len body za svoje ciele.','Každý si pripočíta body za splnené osobné ciele z brožúry.','Najlepší herecký výkon: 1 bod, vyberie stôl.'])}
<table class="mriezka"><tr><th>Meno</th><th style="width:26mm">Vrah a dôvod</th><th style="width:26mm">Ciele</th><th style="width:26mm">Herec</th><th style="width:26mm">Spolu</th></tr>${postavy.map(p => `<tr><td>${p.meno}</td><td></td><td></td><td></td><td></td></tr>`).join('')}</table>
<h3>Keď to viazne</h3>${zoz(['<b>Ticho pri stole:</b> vyzvite dvojice, nech sa idú päť minút rozprávať vedľa.','<b>Všetci podozrievajú jedného:</b> spýtajte sa, čo dokazuje opak.','<b>Hráči nevedia, čo s indíciou:</b> nech ju niekto prečíta nahlas a každý povie, čo z nej vyplýva preňho.','<b>Niekto povedal, čo nemal:</b> nevadí. Povie, že si to musel popliesť, a hrá sa ďalej.','<b>V 3. kole sa ťažko hľadá súvislosť:</b> otvorte obálku „Nápovedy“ a prečítajte prvú kartu. Ďalšiu až o päť minút, ak treba.'])}
<h3>Keď nestíhate</h3><p>Skráťte voľný rozhovor v 1. kole, nie v treťom.</p>`)}`;
}
