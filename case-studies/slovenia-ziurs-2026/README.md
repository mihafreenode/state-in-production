# Država ni development branch

**Slovenija, ZIURS 2026.** Prva študija primera projekta [State in Production](../../README.md).

> **Stanje: prva različica rezultatov, pred neodvisnim pregledom.** Popis sprememb, analiza
> odvisnosti, javnofinančne ocene, študija kapice, pregled hipotez, poročilo, povzetek in esej so
> objavljeni kot različica 1. Niso pravno mnenje in še niso pregledani od pravnika, ekonomista ali
> zunanjih pregledovalcev (Codex, Gemini). Neodvisni pregled je pripravljen:
> [`docs/reviews/ziurs-research-v1/`](../../docs/reviews/ziurs-research-v1/README.md).

## Za kaj gre

Državni zbor je 11. maja 2026 sprejel Zakon o interventnih ukrepih za razvoj Slovenije
(ZIURS). En zakon spreminja deset drugih: dohodnino, socialne prispevke, pokojnine,
dolgotrajno oskrbo, delovna razmerja, DDV in zdravstvo, ob tem pa začasno posega še v
gostinstvo in cene energentov. O zakonu je razpisan referendum.

Večina razprave se vrti okoli vprašanja, ali so posamezni ukrepi dobri ali slabi. Ta
raziskava sprašuje še nekaj drugega:

> Kako naj zrela demokratična država spreminja zapleten družbeni sistem, ki mora med
> spremembami ves čas delovati?

## Kaj raziskujemo

- **Kaj zakon dejansko spreminja.** Popoln popis sprememb, člen za členom, tudi tistih,
  o katerih se ni govorilo.
- **Ali ukrepi sodijo skupaj.** Kateri so med seboj res odvisni in kateri bi lahko bili
  samostojni zakoni.
- **Kaj je bilo nujno.** Kateri deli zahtevajo interventno obravnavo in kateri ne.
- **Kaj pomeni način sprejemanja,** ne glede na vsebino: za kakovost presoje, za volivca,
  ki odloča o celoti, in za ravnanje prihodnjih vlad.
- **Kaj se lahko država nauči od inženirjev,** ki spreminjajo sisteme, ki se ne smejo
  ustaviti, in kje se ta primerjava poruši.

Raziskava preverja deset izhodiščnih hipotez. Obravnava jih kot trditve, ki jih je treba
preveriti in po potrebi ovreči, ter išče najmočnejše argumente obeh strani. Ne predpisuje
politične odločitve. Celotna naloga je shranjena dobesedno:
[raziskovalna naloga](prompts/2026-11-30-initial-research-prompt.md).

## Kaj je na voljo danes

| | stanje |
| --- | --- |
| [Esej (osnutek)](article/essay.md) | Država ni development branch: kaj nas programsko inženirstvo lahko nauči o kakovosti zakonodaje |
| [Povzetek raziskave](report/executive-summary.md) | dve do tri strani za bralca brez strokovnega predznanja |
| [Raziskovalno poročilo, različica 1](report/report.md) | celotna sinteza po poglavjih naloge |
| [Kritični pregled](report/critical-review.md) | neodvisni pregled sinteze z vidika ekonomista, ustavnega pravnika in arhitekta sistemov, s pristranskostmi iz 19. poglavja naloge in odzivom |
| [Pregled hipotez](report/hypothesis-review.md) | prvi sintezni rezultat: za vsako od H1–H10 dokazi za in proti ter preostala negotovost |
| [Alternativna arhitektura](report/alternative-architecture.md) | enajst manjših zakonov namesto enega: ločeni pravni sklopi, izvzete vsebine posebej, skupna fiskalna presoja za skupne blagajne, ozek interventni zakon le za začasne ukrepe |
| Sklepi raziskave | v nastajanju |
| Poročilo, povzetek, članek | še ni |
| [Popis sprejetega besedila po členih](evidence/README.md) | 63 členov: kaj vsak določa, katero določbo spreminja in od kdaj velja |
| [Primerjava predloga in sprejetega besedila](evidence/bill-vs-adopted.md) | predlog je imel 59 členov, sprejeti zakon 63; popisanih je 19 vsebinskih sprememb med postopkom |
| [Od predloga do zakona: kdo je kaj spremenil in zakaj](evidence/amendment-tracing.md) | 18 vsebinskih sprememb, izsledenih v preiskavi, izvira iz amandmajev, 16 od PS NSi, SLS, FOKUS; katere pripombe Zakonodajno-pravne službe so bile upoštevane in katere ne |
| [Pripombe Vlade](evidence/government-objections.md) | Vlada je predlogu nasprotovala; večina ugovorov ni upoštevana, štiri spremembe gredo v smeri ugovora brez sklica nanj; mogoča napaka v osnovi za samozaposlene in kmete (145.a člen ZPIZ-2); navedba Uradnega lista v zakonu je pravilna, v mnenju Vlade ne |
| [Ocene javnofinančnih učinkov](evidence/fiscal-estimates.md) | predlagatelji okoli 572 mio EUR letno, Fiskalni svet 1.195 mio EUR za 2027 (1,48 % BDP); razliko večinoma pojasnita polna pokojnina ob delu, ki je predlagatelji niso ocenili, in razvojna kapica; povratni učinki rasti po oceni Fiskalnega sveta pokrijejo okoli polovice v desetih letih |
| [Ustavno sodišče o referendumu](evidence/constitutional-court.md) | 7 : 1 za dopustnost referenduma: davčni deli ZIURS so izvzeti, deli o pokojninah, dolgotrajni oskrbi, delu in zdravstvu ne; delitev na dva zakona bi bila po oceni sodišča »nomotehnično relativno enostavno opravilo« |
| [Razvojna kapica: koga zajame prag](evidence/cap-study.md) | oktobra 2025 je nad 7.500 EUR bruto zaslužilo 1,34–1,37 % zaposlenih; pri inženirjih in razvijalcih je prag med 90. in 99. percentilom, pri zdravnikih nad mediano, pri direktorjih in kontrolorjih zračnega prometa pod mediano; pokojninske pravice so že omejene z najvišjo pokojninsko osnovo |
| [Popis sprememb](evidence/change-manifest.md) | vseh 63 členov: prejšnja in nova ureditev, namen, učinek, prizadeti, odvisnosti, zahtevnost izvedbe, povratnost; referendum je prehitel več fiksnih rokov |
| [Inženirska načela in ZIURS (osnutek)](evidence/engineering-principles.md) | majhne in ločene spremembe, nujne spremembe, postopno uvajanje, umik, opazljivost: pomen, moč dokazov, analogija, meje analogije in kaj kaže ZIURS |
| [Stališča interesnih skupin](evidence/stakeholder-positions.md) | 20 dokumentov, stališča po ukrepih: sindikati nasprotujejo večini ukrepov in postopku, podpora je ožja in vezana na posamezne ukrepe |
| [Odvisnosti med ukrepi](evidence/dependencies.md) | 63 členov tvori 12 sklopov s pravnimi odvisnostmi; med sklopi le skupne blagajne in cilji; graf odvisnosti |
| [Razvojna izhodišča (UMAR)](evidence/development-baseline.md) | ključni strukturni izzivi po Poročilu o razvoju 2026 in kje so ukrepi ZIURS v smeri UMAR-jevih priporočil in kje ne |
| [ZIURS in koalicijska pogodba](evidence/coalition-agreement.md) | kapica, normiranci, najem, dolgotrajna oskrba, zdravstvo in hkratno prejemanje pokojnine in plače (kot usmeritev) so v pogodbi; DDV, prenehanje pogodbe po samem zakonu in drugi ukrepi v njej niso najdeni |
| [Porazdelitev učinkov](evidence/distribution.md) | nižji DDV na hrano: v evrih več za premožnejše, glede na porabo več za revnejše |
| [Časovnica postopka](evidence/timeline.md) | od vložitve do sprejetja 31 dni, od splošne razprave do sprejetja 12; Državni svet veta ni sprejel (14 : 21); Ustavno sodišče je odpravilo sklep o nedopustnosti referenduma; referendum 6. 12. 2026 |
| [Pripombe ZZZS in Sveta ZPIZ](evidence/participants-objections.md) | upoštevana sta dva predloga ZZZS (ustavitev pokojnine ob daljši bolniški, podatki ZPIZ delodajalcu); ZZZS je po amandmaju o dolgotrajni oskrbi opozoril na izpad, ki ga ocenjuje na 74 milijonov evrov letno; vsi trije ukrepi, ki jim je nasprotoval Svet ZPIZ, so v zakonu |
| [Amandmaji v odboru, strojno](evidence/amendment-provenance.md) | 92 amandmajev, vloženih 6. in 7. maja 2026 |
| [Strukturna celovitost besedila](evidence/structural-integrity.md) | strojno preverjeni notranji sklici; ena potrjena redakcijska napaka (sklic v 41. členu) |
| [Zbrani viri](sources/README.md) | 127 virov, med njimi celoten zakonodajni spis Državnega zbora |

Popis pove, kaj v zakonu piše. O učinkih še ne pove ničesar.

## Preverite sami

Vsak vir je shranjen z naslovom, časom pridobitve in zgoščeno vrednostjo, vsaka trditev
ima navedeno mesto v viru, vsaka številka nastane s skriptom.
[Kako preveriti in ponoviti raziskavo](../../docs/reproducibility.md).

Raziskavo izvajajo AI agenti po navodilih človeka; kaj to pomeni za zanesljivost, je
opisano v [metodi](../../docs/methodology.md). Navodila za delo v tej študiji so v
[AGENTS.md](AGENTS.md).

## English summary

*Država ni development branch* ("The state is not a development branch") studies
Slovenia's Act on Intervention Measures for the Development of Slovenia (ZIURS), adopted
on 11 May 2026: one act amending ten others, now subject to a referendum. Beyond whether
its measures are good or bad, the study asks how a state should change a complex system
that must keep running: what the act really changes, whether its parts belong together,
what was genuinely urgent, and what the manner of its adoption means for scrutiny, for
voters and for future governments. Ten starting hypotheses are tested, not assumed.

**Status: in progress.** Sources are collected (107, including the complete parliamentary
file) and the adopted text is indexed article by article. There are no findings, report
or article yet.
