// Pravidlá na 2 strany A4.
export const pravidla = {
css: `
.str{width:210mm;height:297mm;padding:13mm 14mm 10mm;position:relative;overflow:hidden;break-after:page;font:400 11.3pt/1.3 'Alegreya Sans';color:#1b1f3b;background:#fff}
.str h1{font:800 45pt/.9 'Grenze Gotisch'}.str h2{font:600 19pt/1 'Grenze Gotisch';margin:4.2mm 0 1.4mm;color:#6b2f3e}
.str p{margin-bottom:1.6mm}.str ol,.str ul{margin:0 0 1.6mm 5.4mm}.str li{margin-bottom:.9mm}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm}.box{background:#f4efe1;border-left:1.6mm solid #ffd45e;padding:2.4mm 3mm;margin:1.6mm 0 2mm}
.mini{zoom:.58}.str table{border-collapse:collapse;width:100%;margin-bottom:1.6mm}.str td,.str th{border-bottom:.3mm solid #1b1f3b;padding:.8mm 1.4mm;text-align:left}.str th{font-weight:700}
.legenda{display:flex;gap:4mm;align-items:center}.legenda ol{margin-left:5mm;font-size:10.4pt}
`,
html: ({ data, guestCard, scareCard, ghost }) => `
<section class="str"><div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:.8mm solid #1b1f3b;padding-bottom:2.4mm"><div><h1>${data.title}</h1><p style="margin:1.4mm 0 0;font-size:12.6pt">Strašidelná kartová hra pre 2 až 4 duchov, 20 minút, od 9 rokov</p></div><svg viewBox="0 0 170 100" style="width:44mm">${ghost(45, 52, .85, { mood: 'sly' })}${ghost(122, 50, .95, { mood: 'boo' })}</svg></div>
<p style="margin-top:3mm">Starý hotel má priveľa duchov a primálo pokoja. Každý z vás straší tých istých hostí. Hosť utečie, keď má strachu dosť, a pripadne duchovi, ktorý ho vystrašil najviac. <b>Vyhráva duch s najviac bodmi.</b></p>
<div class="cols"><div>
<h2>Karty</h2><div class="legenda"><div class="mini">${guestCard(3)}</div><ol><li><b>Odvaha:</b> koľko strachu treba, aby utiekol</li><li><b>Body</b> pre toho, kto hosťa získa</li><li><b>Bojí sa:</b> karta tohto druhu mu naženie o 1 strach viac</li><li><b>Rodina:</b> umelci, boháči alebo vedci</li></ol></div>
<p style="margin-top:2mm">V balíčku je 18 hostí a 36 kariet strachu. Strach má 4 druhy (reťaze, prievan, tieň, kvílenie) a silu 1, 2 alebo 3.</p>
<h2>Príprava</h2><ol><li>Rozdeľte hostí na 9 večerných (2 a 3 body) a 9 polnočných (4 až 6 bodov). Každú kôpku zamiešajte.</li><li>Vezmite toľko hostí, koľko ukazuje tabuľka. Ostatných odložte do škatule bez pozretia. Polnočných položte lícom dole a večerných na nich.</li><li>Odkryte prvých hostí do radu na stred stola.</li><li>Zamiešajte karty strachu a každému rozdajte 4. Zvyšok je ťahací balíček.</li><li>Začína ten, kto sa naposledy niečoho zľakol. Hrá sa v smere hodinových ručičiek.</li></ol>
<h2>Rady od starého ducha</h2><ul><li>Prvá karta pri hosťovi je pozvánka pre ostatných. Pripravte si, čím ho dokončíte.</li><li>Jednotka a po nej trojka v tom istom ťahu vie prekvapiť.</li><li>Sledujte, ktorá rodina vám chýba do trojice, a aj to, čo chýba súperom.</li><li>Keď vidíte, že hosťa nezískate, nechajte si pri ňom aspoň jednu silnú kartu. Vráti sa vám.</li></ul></div><div>
<h2>Koľko hostí?</h2><table><tr><th>Hráči</th><th>Večerní</th><th>Polnoční</th><th>V rade</th></tr><tr><td>2</td><td>6</td><td>6</td><td>3</td></tr><tr><td>3</td><td>8</td><td>7</td><td>3</td></tr><tr><td>4</td><td>9</td><td>9</td><td>4</td></tr></table>
<h2>Váš ťah</h2><p>Urobte <b>jednu</b> z dvoch vecí:</p>
<div class="box"><b>A. Potiahnite si 2 karty.</b> Na ruke môžete mať najviac 7 kariet. Ak máte 6, potiahnete si len jednu. Ak máte 7, ťahať nesmiete.</div>
<div class="box"><b>B. Zahrajte 1 kartu strachu</b> k jednému hosťovi v rade. Položte ju na <b>svoju stranu</b> hosťa, aby bolo jasné, čí strach to je. Potom platí účinok karty.</div>
<table><tr><th style="width:18mm">Sila</th><th>Účinok</th></tr><tr><td><b>1</b></td><td>Môžete hneď zahrať <b>ešte jednu</b> kartu, k tomu istému alebo k inému hosťovi. Ak je to zase jednotka, tretiu kartu už nehráte.</td></tr><tr><td><b>2</b></td><td><b>Potiahnite si 1 kartu.</b> Ak hosť práve utiekol, najprv to vyhodnoťte.</td></tr><tr><td><b>3</b></td><td>Žiadny účinok. Trojka je jednoducho silná.</td></tr></table>
<p>Karty položené k hosťovi tam zostávajú, kým neutečie.</p>
<p><b>Došiel ťahací balíček?</b> Zamiešajte odhodené karty a ťahajte z nich. Ak nie sú ani tie, ťahať sa nedá a musíte hrať kartu. Kto nemôže ani hrať, ani ťahať, vynechá ťah.</p>
</div></div></section>
<section class="str" style="break-after:auto"><div class="cols"><div>
<h2 style="margin-top:0">Hosť uteká</h2><p>Po každej zahranej karte spočítajte strach pri hosťovi <b>od všetkých hráčov spolu</b>. Karta druhu, ktorého sa hosť bojí, má o 1 viac. Ak je súčet <b>rovnaký alebo vyšší</b> než jeho odvaha, hosť hneď uteká:</p>
<ol><li><b>Kto ho získa?</b> Hráč, ktorý má pri ňom najviac strachu. Hosťa si položí pred seba.</li><li><b>Remíza?</b> Ak je medzi najlepšími hráč, ktorý zahral poslednú kartu, získa ho on. Inak ten z nich, kto je po ňom prvý na ťahu.</li><li><b>Útecha.</b> Každý iný hráč, ktorý má pri hosťovi karty, si vezme späť na ruku svoju kartu s najvyšším číslom. (Kto má na ruke 7 kariet, nič si neberie.)</li><li>Všetky ostatné karty od hosťa odhoďte. Na jeho miesto odkryte nového hosťa.</li></ol>
<p>Pozor: poslednú kartu môžete zahrať aj tak, že hosťa získa súper. Niekedy sa to oplatí, inokedy nie.</p>
<h2>Koniec noci</h2><p>Keď hosť utečie a na jeho miesto už niet koho odkryť, <b>dohrajte kolo</b>. Končí sa po ťahu hráča, ktorý sedí napravo od začínajúceho, takže všetci mali rovnako veľa ťahov. Ak v rade nezostane nikto, hra sa skončí hneď.</p>
<p>Hostia, ktorí zostali v rade, sa už nikomu nepočítajú.</p>
</div><div>
<h2 style="margin-top:0">Body</h2><ul><li>Sčítajte body na svojich hosťoch.</li><li>Za každú <b>trojicu rôznych rodín</b> (umelec + boháč + vedec) pripočítajte <b>3 body</b>.</li></ul>
<div class="box"><b>Príklad.</b> Máte 3 umelcov, 2 boháčov a 2 vedcov. To sú dve celé trojice, teda 6 bodov navyše.</div>
<p>Pri rovnosti vyhráva ten, kto má viac hostí. Ak ani to nerozhodne, delíte sa o víťazstvo.</p>
<h2>Ako ležia karty</h2><svg viewBox="0 0 330 190" style="width:100%"><g font-family="Alegreya Sans" font-size="14" fill="#1b1f3b"><rect x="132" y="50" width="66" height="90" rx="7" fill="#f6d8e1" stroke="#1b1f3b" stroke-width="2"/><text x="165" y="92" text-anchor="middle" font-weight="700">hosť</text><text x="165" y="110" text-anchor="middle">odvaha 8</text>
<g fill="#cfe0ee" stroke="#1b1f3b" stroke-width="2"><rect x="126" y="146" width="30" height="40" rx="4"/><rect x="142" y="146" width="30" height="40" rx="4"/><rect x="158" y="4" width="30" height="40" rx="4"/><rect x="204" y="80" width="40" height="30" rx="4"/></g><g font-weight="700" font-size="17"><text x="131" y="164">1</text><text x="152" y="164">3</text><text x="168" y="30">2</text><text x="219" y="101">1</text></g>
<text x="182" y="172">Eva: strach 4</text><text x="194" y="28">Adam: strach 2</text><text x="250" y="100">Ivan: 1</text><text x="4" y="90">Spolu 7 z 8.</text><text x="4" y="108">Chýba jeden.</text></g></svg><p>Karty jedného hráča trochu prekryte, nech vidno čísla.</p>

</div></div>
<h2>Príklad ťahu</h2><div style="display:flex;gap:5mm;align-items:center"><div class="mini" style="display:flex;gap:3mm">${guestCard(5)}</div><div class="mini" style="display:flex;gap:3mm">${scareCard(0, 1)}${scareCard(2, 3)}</div><div style="flex:1;font-size:10.8pt"><p>V rade je <b>Operná diva</b>: odvaha 7, bojí sa reťazí.</p><p>Adam má pri nej tieň so silou 3. Spolu je tam teda strach 3.</p><p>Eva zahrá <b>reťaze 1</b>. Diva sa reťazí bojí, preto je to strach 2. Spolu 5, diva ešte ostáva.</p><p>Jednotka dovolí Eve hrať ešte raz. Pridá <b>tieň 3</b>. Spolu je to 8, a to je viac než 7. Diva uteká!</p><p>Eva má pri nej strach 5, Adam 3. Divu získa Eva. Adam si vezme späť svoj tieň 3. Evine karty idú na odhadzovaciu kôpku.</p></div></div>
<h2>Najčastejšie otázky</h2><div class="cols" style="font-size:10.8pt"><div><p><b>Môžem hrať k hosťovi, pri ktorom ešte nič nemám?</b> Áno, ku ktorémukoľvek v rade.</p><p><b>Musím po jednotke hrať druhú kartu?</b> Nie, môžete ťah ukončiť. Ťahať si namiesto nej však nesmiete.</p><p><b>Hosť utiekol po jednotke. Hrám ďalej?</b> Áno, aj k hosťovi, ktorého ste práve odkryli.</p></div><div><p><b>Vracia sa mi ako útecha karta s pôvodným číslom?</b> Áno, rozhoduje vytlačené číslo. Pri rovnakých si vyberte.</p><p><b>Môžem sa pozrieť do odhodených kariet?</b> Áno, ležia lícom hore.</p><p><b>Sú karty na ruke tajné?</b> Áno. Hovoriť o nich môžete čokoľvek, aj klamať. Ste predsa duchovia.</p></div></div>
</section>` };
