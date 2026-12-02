# Odziv raziskave na neodvisni pregled, različica 5

**English abstract.** The research's response to the independent review of candidate `c2a880f`. Only
[Codex](codex/README.md) reviewed this version. The owner first chose Codex and Gemini, then one review,
because there was no Gemini quota. Codex recommended changes. It found no P1 issue and judged seven of the
eight version 4 corrections to hold; N7 held only in part. It made nine new findings, five P2 and four P3.

Each finding was checked before anything was changed, against:
- the captured texts (the ZZZS report in MMC, the GZS position, the Masten interview);
- the campaign rows and their rules;
- the tests, where the finding concerned a tool.

All nine held, and so did the remaining part of v4 N7. The corrections are in ten commits, `8711f6a` to
`f4e11e3`.

No hypothesis verdict changed. H5 stays partly supported; its strengthening is now limited to the matches
the comparison actually found. The most consequential corrections:
- the scanner no longer drops a formatted phone number written next to hexadecimal letters;
- the ZZZS estimate of a 98 million long-term care shortfall and its short-term cover reach the campaign
  rows, the report and the summary;
- the party programmes contain two of the five groups missing from the coalition agreement, not "most of
  the rest", and the NSi cap is a floor;
- one supporters' claim (4za.si, health workers) is now contradicted under rule 4.

## Presoja popravkov v4

Codex je sedem popravkov v4 presodil kot držeče. N7 je držal le delno; odziv je v tabeli spodaj.

## Odziv po ugotovitvah

| ugotovitev | presoja | kaj je narejeno | commit |
| --- | --- | --- | --- |
| v4 N7 (preostanek) — razlog za odstop od pravila 4 ni izkazan | drži: zajeta stran »javne mreže« ne omeji na javne zavode in »zasebnikov« ne na izvajalce zunaj mreže; tudi za zaposlene v javnih zavodih prepoved ni veljala za koncesionarje | vrstica 4za.si je »v nasprotju«; branje v4 je umaknjeno; števila v `supporters-material.md`, `campaign-claims.md`, poročilu in statusu popravljena, povzetek kampanje ponovno izračunan | `83cee2d` |
| N1 (P2) — gradivo o DO ni preneseno | drži: `news-rtv-801829-dolgotrajna-oskrba` navaja 98 mio EUR za pet ukrepov in kratkoročno kritje s presežkom | tri vrstice o skupnem izpadu »okoli 100 mio« ostanejo »deloma« po pravilu 3, razlog »take ocene ni« je odstranjen; vrstica, ki 100 mio pripiše le prispevku upokojencev, dobi opombo, da skupna ocena tega ne podpre; A in B navajata pripisano kratkoročno kritje, neznanka je omejena na zadostnost in čas po porabi presežka | `7cfdce9` |
| N2 (P2) — sinteza H5 poveča ujemanje | drži | »dve od petih manjkajočih skupin in podrobnejši parametri več zajetih ukrepov«; kapica NSi kot spodnja meja; izvor je sklep iz ujemanj, ne izpričana zgodovina; ujemanje ne izključuje sistemske reforme; obe tabeli v `coalition-agreement.md` usklajeni (normiranci »izrecno, splošno«, znižana osnova »smer«) | `5c7dc61` |
| N3 (P2) — sklep o nenavedenem financiranju | drži, preverjeno v zajetih besedilih GZS in Siol | GZS navaja davke iz dodatne rasti in boljšo strukturo izdatkov ter zahteva načrt financiranja; Masten bi izravnal z višjo stopnjo za druge dobrine; nobeden ne predstavi ovrednotenega načrta za celoten zakon; velikost virov ni preverjena | `2469ded` |
| N4 (P2) — neobstoj ocene IMF | drži | »iskanje po imf.org in bsi.si do 2. 12. 2026 ni našlo javne ocene; ali obstaja nejavna, ni znano«; dodan je sklic na odprto vprašanje, na kateri dokument se opira ministrova navedba 0,85 % BDP | `009f6ab` |
| N5 (P2) — filter skrije oblikovano številko | drži, reproducirano | `inHexId` zahteva, da je sam zadetek šestnajstiški; test z oblikovano številko ob »Fax« dodan; skener na 139 javnih virih da isti en zadetek kot prej | `8711f6a` |
| N6 (P3) — popolnost zapisov o referendumu | drži | ostane »edini z zabeleženo fazo v izboru«; sklep, da to ni posledica manjkajočih zapisov, je umaknjen | `d34ffcb` |
| N7 (P3) — DDV na energente v povzetku A | drži | »an option for the Government to lower VAT on energy temporarily« | `3dd0f8a` |
| N8 (P3) — napaka pripisana napačnemu amandmaju | drži | imenovan je amandma o znižani osnovi za samozaposlene in kmete (145.a ZPIZ-2) | `a41f7b0` |
| N9 (P3) — angleški status študije | drži | štirje krogi, četrti in peti le Codex, 304 viri | `f4e11e3` |

## Števila po popravkih

`analysis/campaign-claims-summary.mjs` (podprto/deloma/v nasprotju/ni obravnavano):
- strani zagovornikov: 81/60/1/42, 184 vrstic;
- strani nasprotnikov in klepeti: nespremenjeni (N1 je spremenil le opombe, ne presoj).

Števila ne merijo poštenosti nobene strani.

## Preverjanje

- `node --test "tools/*.test.mjs"`: 27 testov uspe;
- `check-pin.mjs`: pin nespremenjen;
- `capture-source.mjs --verify`: 304 vrstic, 0 težav;
- `personal-data-scan.mjs`: 139 javnih virov, 1 zadetek (znani stavek iz ZPIZ-2);
- `tools/manifest.mjs`: 63 členov preverjenih ob sliki;
- `campaign-claims-summary.mjs` in `intervention-laws.mjs` ponovno zagnana (28 izbranih predlogov, 23 sprejetih).

## Česa ta odziv ne naredi

- Zadostnost presežka v blagajni za DO in vir po njegovi porabi ostajata odprta do finančnega načrta ZZZS
  za 2027 in sklepa vlade po 150. členu ZDOsk-1.
- Na kateri dokument IMF se opira ministrova navedba 0,85 % BDP, lahko pove le Ministrstvo za finance.
- Popolnost referendumskih zapisov v odprtih podatkih DZ ni preverjena z neodvisnim popisom.
- Druge vrstice kampanje niso bile ponovno pregledane zunaj tistih, ki jih ugotovitve zadevajo.
- Drugega pregleda (Gemini) za to različico ni.
