# Posledný zhasne

Kartová hra v slovenčine: súperiaci duchovia plašia hostí zo starého hotela. 2 až 4 hráči, 20 minút, 54 kariet, pravidlá na 2 stranách.

## Chcem hrať

1. Vytlačte `pdf/karty.pdf` na A4 v skutočnej veľkosti (100 %). Strany 1–6 sú lícne strany kariet. Zadné strany sú nepovinné: strana 7 (hostia) sa tlačí 2-krát, strana 8 (strach) 4-krát.
2. Karty vystrihnite podľa čiar (63 × 88 mm). Najlepšie sa hrá, keď ich vložíte do obalov na karty spolu s hocijakou starou kartou.
3. Prečítajte si `pdf/pravidla.pdf`.

## Chcem hru upravovať

Treba `g++` (C++20), `make`, Node.js 20+ a `pdfinfo` (balík poppler-utils, len pre testy).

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

Kontrola vyváženia (10 000 partií, asi 1 až 2 minúty). Vypíše každý cieľ s PASS alebo FAIL:

```bash
make build/balance && build/balance 2000 12
```

- `sim/ghosts.hpp` – pravidlá hry a nastavenia, `sim/engine.hpp` – roboti (náhodný, chamtivý, plánujúci) a štatistiky
- `sim/designs.hpp` – dva zamietnuté návrhy, porovnanie spustí `make build/compare && build/compare 500`
- `cards.json` – mená a hodnoty kariet, test stráži, že sa zhodujú so simulátorom
- `tools/art.mjs`, `tools/rules.mjs`, `tools/build.mjs` – kresby, pravidlá a výroba PDF
- `tools/table.py`, `tools/check_table.py` – stôl pre skúšobné hry a nezávislá kontrola pravidiel
- `log/balance.md` – každý krok vyvažovania

## Známa slabina

Hosť, pri ktorom má niekto istý náskok, môže v rade ostať dlho, lebo súperom sa neoplatí dokončiť ho. V simulácii čaká pri 2 hráčoch asi 16 % hostí šesť kôl a viac, pri 3 a 4 hráčoch 2 až 4 %. Štyri skúšané zmeny pravidiel to neskrátili (pozri `log/balance.md`).

Písma v `assets/fonts` majú licenciu SIL Open Font License.
