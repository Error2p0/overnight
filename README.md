# Stopovačka – hľadanie pokladu pre deti

Webová stránka v slovenčine a angličtine, ktorá vyrobí hľadanie pokladu na mieru: stopy, plán ukrývania s odpoveďami, mapu, diplomy a pozvánky v jednom PDF. Pre deti od 4 do 10 rokov. Všetko sa deje v prehliadači, nič sa nikam neposiela.

## Vyskúšať (nič netreba inštalovať)

Otvorte súbor `dist/index.html` dvojklikom. Funguje aj bez internetu. Hotové ukážky PDF sú v `samples/`.

## Upravovať

Treba Node.js 20+. Testy používajú aj `pdfinfo`, `pdftotext` a `pdffonts` (balík poppler-utils).

```bash
npm install
```

```bash
npx playwright install chromium
```

```bash
npm run build
```

```bash
npm test
```

```bash
npm start
```

`npm start` stránku znova zostaví a pustí na http://localhost:8080.

- `src/places.js` – 30 skrýš a 180 hádaniek, `src/games.js` – skupinové hry, `src/i18n.js` – texty na kartách
- `src/hunt.js` – výber skrýš a stôp (bez prehliadača), `src/pages.js` a `src/layout.js` – sadzba strán, `src/art.js` – obrázky
- `web/` – úvodná stránka a formulár, `dist/index.html` – hotová stránka v jednom súbore
- `NEISTE-STOPY.md` – 20 stôp, ktorým veríme najmenej
- `tools/solver-pack.mjs`, `tools/score.py` – príprava a vyhodnotenie hier pre skúšobných riešiteľov

Platby nie sú zapojené, cenník je len návrh. Písma Andika a Baloo 2 majú licenciu SIL Open Font License.
