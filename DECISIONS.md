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
