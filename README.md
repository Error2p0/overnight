# Jasná faktúra (invoice-reader)

Čítačka elektronických faktúr Peppol BIS Billing 3.0 (UBL XML) po slovensky. Beží celá v prehliadači, žiadne údaje z faktúr neodchádzajú na internet.

## Ako to otvoriť

**Bez inštalácie:** otvorte súbor `dist/index.html` v prehliadači. Kliknite na „Pozrieť ukážku“ alebo vložte súbory z `tests/official/` a `tests/own/`.

**Zo zdrojov** (Node 20+):

    npm install
    npm start          # zostaví stránku a otvorí ju na http://localhost:4180

## Čo vie

- Jedna faktúra alebo dobropis: čitateľné zobrazenie, tlač a uloženie do PDF, uloženie príloh.
- Viac súborov: zoznam, súhrn DPH, Excel (hárky Faktúry, Položky, Rozpis DPH, Súhrn DPH, Kontrola) a CSV.
- Kontrola podľa pravidiel EN 16931 a Peppol, chyby vysvetlené po slovensky aj s číslom pravidla.
- Vlastné upozornenia: IBAN, tvar IČ DPH, neobvyklá sadzba, splatnosť pred vyhotovením, dvojitá faktúra, zmiešané vydané a prijaté faktúry.

## Testy

    npx playwright install chromium   # ak ešte nemáte prehliadač pre testy
    npm run fetch-rules               # stiahne oficiálne pravidlá na porovnanie (nie sú v repozitári)
    npm test

Bez `fetch-rules` sa dve porovnania s oficiálnymi pravidlami preskočia a test to povie. Test tlače potrebuje `pdfinfo` a `pdftotext` (balík poppler-utils).

Súbory v `tests/official/` sú nezmenené ukážky z verejného repozitára OpenPEPPOL/peppol-bis-invoice-3. Súbory v `tests/own/` sú vymyslené.

## Čo nevie

- Slovenské národné pravidlá Peppol (SK-R-001 až 007) kontroluje. Nekontroluje pravidlá pre dodávateľov z DK, NO, SE, IT, GR, IS a NL ani pre faktúry medzi dvoma nemeckými firmami.
- Dane IGIC, IPSI a taliansku prenesenú daň kontroluje len čiastočne. Pri týchto faktúrach na to aplikácia upozorní.
- Poradie údajov kontroluje podľa zoznamu Peppol, nie podľa celej schémy XSD.
- Číta len UBL. Formát CII (ZUGFeRD, Factur-X) odmietne so zrozumiteľnou správou.
- Neprepočítava cudzie meny na eurá a nevyrába súbor pre kontrolný výkaz.
- Neoveruje firmy ani IČ DPH v registroch, na to by potrebovala internet.
- Ceny v cenníku sú návrh, platby nie sú zapojené.
