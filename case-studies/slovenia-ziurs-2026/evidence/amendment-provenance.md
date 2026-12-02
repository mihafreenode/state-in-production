# Od kod sprejeto besedilo: amandmaji v odboru

**English abstract.** A first, mechanical pass at amendment provenance. The committee's
overview of amendments (working material, 7 May 2026) is parsed into 92 entries, 80 of them with a
recognised proposer and filing date (92 is the number of recognised entries, not a confirmed count of
amendments filed), and each entry's quoted new wording is searched for verbatim in
the adopted text. Wording proposed by the PS NSi, SLS, FOKUS group is found in the
adopted text (14 of its 27 quoted passages); none of the wording quoted in opposition
amendments is. The overview records neither which amendments were adopted nor why they were
filed, so this shows where identical wording was proposed, not a decision trail and not a
rationale. Which amendments were adopted, and why, is traced later in `amendment-tracing.md`.

Stanje: 30. 11. 2026, dopolnjeno 2. 12. 2026. To je strojni prvi korak. Obrazložitve amandmajev so prebrane pozneje v
[`amendment-tracing.md`](amendment-tracing.md).

## Vir in postopek

»Pregled amandmajev«, delovno gradivo matičnega delovnega telesa z dne 7. 5. 2026
(`dz-15x-8537077bb6f4-2`, 31 strani, besedilna plast). `node tools/amendments-index.mjs`
ga razčleni v [`data/derived/ziurs-committee-amendments.csv`](../data/derived/ziurs-committee-amendments.csv):
člen predloga, zaporedna številka amandmaja, predlagatelj, datum vložitve ter koliko
navedenih odlomkov novega besedila (v narekovajih, vsaj 40 znakov) je dobesedno v
sprejetem besedilu.

## Opažanja

1. **Razčlenjenih je 92 vnosov.** Pri 80 sta prepoznana predlagatelj in datum; pri 12
   razčlenjevalnik predlagatelja ni prepoznal (seznam spodaj). Število 92 je zato
   število prepoznanih vnosov, ne potrjeno število vloženih amandmajev.

2. **Vsi datirani amandmaji so vloženi 6. ali 7. maja 2026** (53 in 27). Predlog zakona
   je bil vložen 10. aprila 2026, pregled nosi datum 7. maja, zakon je bil sprejet
   11. maja 2026.

3. **Po predlagateljih:**

   | predlagatelj | vnosov | navedenih odlomkov | od tega v sprejetem besedilu |
   | --- | --- | --- | --- |
   | PS NSi SLS FOKUS | 26 | 27 | 14 |
   | PS Svoboda | 16 | 0 | 0 |
   | PS Svoboda, PS SD, PS LV | 16 | 0 | 0 |
   | PS LV, PS Svoboda | 16 | 0 | 0 |
   | PS SD | 4 | 3 | 0 |
   | PS LV | 2 | 3 | 0 |
   | ni prepoznan | 12 | 4 | 1 |

   Vnosi brez navedenih odlomkov so amandmaji, ki člen črtajo ali navajajo manj kot 40
   znakov; pri njih ni česa iskati.

4. **Spremembe, pri katerih je predlagano besedilo dobesedno v sprejetem zakonu,** vse iz
   amandmajev PS NSi SLS FOKUS (člen predloga → sprejeti člen):
   tretji začasni ukrep v 1. členu; 2. člen (ZDoh-2, 48. člen); 20. člen (ZPIZ-2,
   116. člen); 22. člen (ZDOsk-1, 55. člen); 25. in 26. člen (črtanje besede »bela«);
   32. člen → 34. (ZZDej, 53.c člen); 35. → 38. člen (ZZVZZ, 87. člen); 53. → 57. člen
   (prehod pri DDV).

   Predlog zakona je vložila skupina poslank in poslancev s prvopodpisanim Janezom
   Ciglerjem Kraljem. Katerim poslanskim skupinam pripadajo predlagatelji, v zajetih
   virih še ni preverjeno.

**Dopolnjeno 30. 11. 2026.** Katere amandmaje je odbor sprejel, navaja njegovo poročilo;
izsledeno je v [`amendment-tracing.md`](amendment-tracing.md). Spodnja tabela ostaja
strojni prvi korak.

## Kaj to pomeni in česa ne

- **Dobesedno ujemanje ni dokaz izvora.** Pove, da je sprejeto besedilo enako
  predlaganemu. Pregled je delovno gradivo; polje »Odločitev« je prazno, zato iz njega ni
  razvidno, kateri amandmaji so bili sprejeti. To je v poročilu Skupnega odbora
  (`dz-15x-e49ceb539fc7-1`) in v zapisih glasovanj, ki še niso povezani s to tabelo.
- **»0 od n« ni dokaz, da amandma ni bil sprejet.** Pri amandmajih, ki nadomeščajo cel
  člen in imajo v besedilu vgnezdene narekovaje, razčlenjevalnik zajame le prvi del
  besedila; sprejeto besedilo se je lahko spremenilo tudi pozneje, na seji zbora.
  Primeri: amandmaji NSi SLS FOKUS k 19., 24., 39., 52. in 54. členu.
- **Obrazložitev v pregledu ni.** Zakaj je bil amandma vložen, je v vložitvenih
  dokumentih, ki so večinoma skenirani. Primerjava sprejetega besedila z navedenim
  namenom zato še ni narejena.
- **Amandmaji na seji zbora** (11. maja 2026) niso v tem pregledu.

## Neprepoznani vnosi

Amandmaji brez prepoznanega predlagatelja, po členu predloga in zaporedni številki:
1#1, 15#2, 21#2, 26#1, 27#1, 29#1, 33#1, 37#1, 43#1, 59#1 ter dva napačno razmejena vnosa
pri 43. členu. Treba jih je prebrati ročno.

## Naslednji korak

Opravljeno pozneje v [`amendment-tracing.md`](amendment-tracing.md); spodnji odstavek je zapis načrta ob
prvem prehodu.

Povezati vsako od 19 vsebinskih sprememb (18 iz prve primerjave in pozneje ugotovljeni 29. člen) ([`ziurs-changes-in-procedure.csv`](ziurs-changes-in-procedure.csv))
z amandmajem, odločitvijo odbora in obrazložitvijo, ter primerjati obrazložitev s
sprejetim besedilom. Tam je treba ločiti, kaj amandma trdi, kaj besedilo dokazuje in kaj
je naš sklep; to je delo za zapis preiskave po metodi semantic-core.
