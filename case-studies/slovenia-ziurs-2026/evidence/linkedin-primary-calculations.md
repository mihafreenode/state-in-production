# Dodatna preverba LinkedIn navedb: mejna plača in rast izdatkov

LI-B07 je številčno podprta kot **pogojni mejni primer**: od dodatnih 100 EUR
stroška delodajalca ostane zaposlenemu približno 32,84 EUR neto. LI-B14 ima
združljivo primarno primerjavo: nominalni izdatki sektorja država so med letoma
2019 in 2025 zrasli za približno 64,97 %. Članek ne določi izrecno te osnovnice;
izračun zato ne ugotavlja avtorjevega namena. Noben rezultat ne potrjuje svetovnega
ranga obdavčitve ali neučinkovitosti države.

## Atomski register

| ID | Vrsta | Trditev oziroma izid | Vir in natančni lokator; omejitev |
|---|---|---|---|
| LP01 | verified fact | SPOT navaja 17,10 % prispevkov delodajalca in 23,10 % delavca ter ločen mesečni OZP. | `spot-employment-social-insurance-20261205`, HTML tabela pod »Stopnje in zneski prispevkov delodajalca in delavca so«, vrstica SKUPAJ; vrstica OZP navaja 39,36 EUR. Uradna razlaga, ne samostojna revizija vseh zakonskih stopenj in izjem. |
| LP02 | legal interpretation | Obvezni prispevki delojemalca zmanjšajo osnovo za dohodnino od delovnega razmerja. | `pisrs-zdoh2-npb-282819572`, ZDoh-2, 41. člen, prvi odstavek; JSON `data.besedilo`, zapis id358726477. Preverjeno v zajetem besedilu PISRS; neuradno prečiščeno besedilo je informativni pripomoček. |
| LP03 | legal interpretation | Najvišja mejna dohodninska stopnja v zajetem 122. členu je 50 %. | Isti vir, 122. člen, prvi odstavek, zadnja vrstica tabele, zapis id358727330. Izračun ne uporablja osnovnih nominalnih pragov te tabele kot letnih usklajenih pragov 2026; predpostavi, da je celoten prirastek že v najvišjem razredu. |
| LP04 | model result | Dodatni strošek 100 EUR daje približno 32,84 EUR dodatnega neta in 67,16 EUR dodatnih dajatev. | LP01–LP03 in `analysis/linkedin-primary-calculations.mjs`, izhod `marginal`. Nespremenjene olajšave in fiksni OZP, običajne proporcionalne stopnje, brez oprostitev/kapice ali prehoda razreda. Ne gre za povprečno obdavčitev celotne plače. |
| LP05 | empirical finding | Eurostat objavlja izdatke 21.084,0 mio EUR za 2019 in 34.782,7 mio EUR za 2025. | `eurostat-gov10a-main-si-expenditure-2019-2025`, JSON dimensions: freq=A, geo=SI, sector=S13, na_item=TE, unit=MIO_EUR; time 2019/2025, indeksirani vrednosti 0/6. Zajem ima posodobitev 21. oktobra 2026. Nominalni celotni sektor država, ne zgolj državni proračun. |
| LP06 | own analytical conclusion | Iz teh dveh opazovanj sledi rast 64,9720 % v šestletnem razmiku. | LP05; skript, izhod `expenditure.growthPercent`. Podpira trditev »več kot 60 %« ob tej izbiri obdobja in mere; članek osnovnice ne določi. Ne meri realne rasti, kakovosti storitev ali neracionalnosti. |

## Račun in pogoji

Če je dodatni strošek delodajalca C, delodajalčeva prispevna stopnja e,
delojemalčeva d in mejna dohodninska stopnja t, je dodatni neto:

```text
C / (1 + e) × (1 − d) × (1 − t)
```

Prispevki delodajalca so nad bruto plačo. Prispevki delojemalca najprej zmanjšajo
bruto prirastek in dohodninsko osnovo; dohodnina se obračuna od preostanka.
Nespremenjeni mesečni OZP se pri razliki izniči. To ne pomeni, da ga zaposleni
ne plačuje. Prikaz je zvezni mejni izračun; obračunsko zaokroževanje posameznih
postavk lahko spremeni cent na dejanski plačilni listi.

Za izdatke skript uporabi `(izdatek2025 / izdatek2019 − 1) × 100`.
Začetni in končni podatek pripadata isti zajeti seriji. Nominalna rast vključuje
spremembe cen, obsega in sestave dejavnosti; brez nadaljnje razčlenitve ne pove,
koliko je posledica posameznega dejavnika.

## Ponovljivost in obseg zapiranja

```text
node analysis/linkedin-primary-calculations.mjs
```

Skript bere neposredno iz treh hash-preverjenih zajemov, brez omrežja. Prispevni
stopnji prebere iz vrstice SKUPAJ, najvišjo stopnjo iz tabele zakona in izdatke
prek dimenzij JSON. Ne vsebuje celotnih zasebnih izvornih tabel. Datoteke lahko
bere iz `sources/local/` ali `sources/files/`, če se spremeni pravna razvrstitev.
Izhod ostane v `data/local/`. Preveri strukturo virov, bilančno enakost mejnega
računa ter pričakovani zaokroženi izid. Dva zagona sta dala enake bajte;
Node v24.19.0 je zabeležen v skupnem registru orodij.

Za [LI-B07 in LI-B14](linkedin-trebusak-bandelj.md) se zapreta računski možnosti,
ne vse interpretacije. Mednarodni rang potrebuje primerljiv profil in zbirko;
avtorjevo konkretno obdobje izdatkov ostane nenavedeno. Ta pregled ne ocenjuje
učinkov prihodnje zakonodaje, sprememb vedenja, vzročnosti ali učinkovitosti porabe.

## English abstract

A primary-source conditional calculation leaves EUR 32.84 net from an additional
EUR 100 of employer cost when the whole increment falls in the 50% income-tax
bracket, proportional contribution rates apply, and allowances and fixed OZP do
not change. This supports an approximately 33/100 marginal example, not an average
wage burden or international ranking. Eurostat's captured nominal general-government
expenditure series rises 64.97% from 2019 to 2025. That is a compatible interpretation
of growth exceeding 60% over six years; the article does not specify those endpoints.
No inference about spending efficiency or authorial intent follows.
