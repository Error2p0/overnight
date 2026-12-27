# Rozhodnutia

1. **Vlastná kontrola namiesto schematronu v prehliadači.** Oficiálne pravidlá sú veľké, pomalé a po anglicky. Napísali sme vlastné a oficiálne používame ako skúšku správnosti.
2. **Oficiálne pravidlá nie sú v repozitári**, sťahuje ich `npm run fetch-rules`. Ukážkové faktúry v ňom sú.
3. **Sumy sa počítajú presne** (celé čísla, nie desatinné čísla počítača). Zobrazujeme sumy zo súboru, nikdy ich potichu neopravujeme.
4. **Odchýlka jedného centu.** Oficiálne pravidlá ju miestami dovolia. My ju ukážeme ako vec na kontrolu.
5. **DTD (DOCTYPE) odmietame**, cez ne sa dá súbor zneužiť. Faktúry UBL ho nepoužívajú.
6. **Texty z faktúry sú údaje.** Nikdy sa nevykonajú ako HTML ani ako vzorec v Exceli.
7. **Prísnejší než schematron:** opakovaný jednoduchý údaj (napríklad dve čísla faktúry) hlásime ako chybu, lebo ho zakazuje schéma UBL.

## Pohľad prísneho účtovníka: čo sme našli a opravili

- „Faktúra je v poriadku“ sľubovalo priveľa. Teraz: „Kontrola nenašla žiadnu chybu“ a čo si treba overiť.
- Rada „neúčtujte“ pri každej chybe bola priprísna. Teraz rozlišujeme chyby v sumách a formálne chyby.
- Položky v exporte nedali základ DPH, ak mala faktúra zľavu alebo dopravu za celok. Pribudli samostatné riadky.
- V exporte chýbalo zaokrúhlenie a DPH v účtovnej mene.
- Dvojitá faktúra sa v súhrne DPH rátala dvakrát. Teraz raz.
- Vydané a prijaté faktúry sa sčítali bez upozornenia. Teraz upozorníme.
- Pri prenesení daňovej povinnosti a tovare z EÚ pripomenieme, že daň počíta odberateľ.
- Tlač na A4 použila rozloženie pre mobil. Opravené a kryté testom.

## Druhá kontrola: nezávislý „účtovník“, ktorý videl len obrazovky, súbory XML a exporty

Sumy na obrazovkách a v tlačenej faktúre sedeli s XML na cent. Našiel však vážnu chybu, ktorú sme si spôsobili sami pri prvej kontrole:

- **Súhrn DPH potichu vynechal faktúry s rovnakým číslom, aj keď mali iné sumy.** Teraz je kópiou len doklad s rovnakým číslom, dátumom aj všetkými sumami. Všetko, čo v súhrne nie je, vymenujeme na obrazovke aj v Exceli.
- Faktúry, v ktorých nesedia sumy alebo daň, do súhrnu nevstupujú.
- Rozpis DPH dostal dátum dodania, pôvodnú faktúru a odberateľa. Faktúry dostali IČO odberateľa, BIC, obdobie, stredisko, podmienky, poznámku a sumu na úhradu so znamienkom.
- Dobropis už netvrdí, že dodávateľ peniaze vráti. Môžu sa aj započítať.
- Pribudli upozornenia na odpočítanú zálohu, iný variabilný symbol a overenie účtu.
- Pri chýbajúcej objednávke píšeme, že ju vyžaduje Peppol, nie zákon o DPH.

Neurobili sme: prepočet cudzích mien na eurá, dátum prijatia (v XML nie je) a súbor pre kontrolný výkaz.

Tretia kontrola: iný nezávislý „účtovník“ porovnal vlastným skriptom 2 151 vyplnených buniek exportov so súbormi XML. Rozdiel nenašiel žiadny. Podľa jeho pripomienok pribudli upozornenia medzi súbormi (dva dobropisy k jednej faktúre, variabilný symbol inej faktúry), číslo objednávky u dodávateľa a jasnejšie názvy stĺpcov.
