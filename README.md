# Vražda na Vdovinom štíte

Hotová vražedná večera na doma, v slovenčine. Silvester 1927, horský hotel odrezaný snehom, 6 až 8 hráčov od 16 rokov, 2,5 hodiny, 3 kolá. **Hostiteľ hrá tiež.**

> Pozor: všetko, čo prezrádza príbeh, je v priečinku `SPOILERS/`. Ak chcete hrať, neotvárajte ho na čítanie.

## Chcem hrať (nič netreba inštalovať)

1. Otvorte `tlac/sprievodca-hostitela.pdf`. Nič neprezrádza a vysvetľuje celý večer aj tlač.
2. Vytlačte bezpečné súbory z `tlac/`: pozvánky, menovky, štítky na obálky, hlasovacie lístky.
3. Súbory zo `SPOILERS/tlac/` **pošlite do tlačiarne bez čítania**, najlepšie poproste niekoho, kto nehrá:
   - `brozury-na-tlac/` – brožúry postáv, obojstranne, otáčať po kratšej strane, preložiť
   - `brozury-do-mobilu/` – to isté na poslanie hosťom
   - `indicie.pdf` – karty indícií, každé kolo má krycí list
   - `riesenie.pdf` – prvá strana je bezpečná, otvoriť až po hlasovaní

Všetko je na A4 a pripravené na čiernobielu tlač.

## Chcem meniť texty

Treba Node.js 20 alebo novší.

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
npm test
```

```bash
npm run build
```

- `npm test` (treba aj `pdftotext` z balíka poppler-utils) overí príbeh: žiadne rozpory, práve jeden možný vrah, zostavy 6, 7 a 8 hráčov. Overí aj to, že bezpečné súbory neobsahujú tajné texty. Výpis nič neprezrádza.
- `npm run build` vyrobí všetky PDF a ohlási chybu, ak niekde text pretečie zo strany.
- Texty sú v `SPOILERS/obsah/`, fakty príbehu v `SPOILERS/facts.json`.
- Záznamy testovacích hier sú v `SPOILERS/testovacie-hry/`.

Písma v `assets/fonts` majú licenciu SIL Open Font License.
