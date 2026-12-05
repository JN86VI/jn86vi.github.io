# A 42 alkalmazásos webkatalógus munkamenete

A feladat a JN86_Weboldal_17_Uj_App_Codex_Feladat_20261130.md. A modellválasztásra a vele együtt végrehajtásra átadott Codex_AMV_Kisero-y.md (6. változat) ad felhatalmazást. Mindkét melléklet a tulajdonos Letöltések könyvtárában található. A sebesség minden szakaszban Standard. Az induló kör futási rekordja GPT-6.2 Astra / max beállítást igazolt. A modellválasztás költségére nincs feladatszintű mérés.

## Munkaterv és mérlegelés a végrehajtás előtt

| Szakasz | Követelmény, forrás és ellenőrzés | Induló döntés és érdemi jelöltek | Állapot |
| --- | --- | --- | --- |
| WEB0 | 2–3. fejezet. Távoli főág, 25 régi rekord és élő látvány, 17 cím-, csomag-, útvonal- és ikonazonosság. | Adott induló Astra 6.2 / max. | Kész. |
| WEB1 | 3–4. fejezet. Az elfogadott funkciók nyolc fordítása, jóváhagyott képek, azonos részletező sablon, valódi angol HTML, első app böngészőpróbája. | Astra 6.2 / max megtartása. A két kockázatosabb termék és a 15 további app esetében a rövid és részletes leírásnak, a termékállapotnak és a részben eltérő nyolc nyelvi címnek egyszerre kell egyezniük. A Sol 6.2 / high jól ellenőrizhetné a sablont. Az 5.6 Terra / high forráskivonatot készíthetne, de a termékspecifikus korlátozások elcsúszását a szerkezeti próbák nem érzékelik. A most már ismert források újbóli átadása is időt igényelne. | Kész. |
| WEB2 | 5. fejezet. Új előzetes mód, stabil elérés, lokalizált cím, dátum és rendeltetés, régi jogi tartalom megőrzése. | Jelöltek az elkészült WEB1 függvényében: Astra 6.2 / max a szemantikai vizsgálat folytatására, Sol 6.2 / high a behatárolt rendererhez, Terra 6.1 / medium a látványhoz. | Kész. |
| WEB3 | 6. és 8. fejezet. Főoldal, gyűjtők, sitemap, leltár, forrásparitás, szándékosan hibás adatok és minden útvonal böngészőben. | Sol 6.2 / high a több forrású tesztmércéhez, Terra 6.1 / medium a képi részhez, Astra 6.2 / max ha a régi és az új tesztek elvárásai nem választhatók szét. | Kész. |
| WEB4 | 9–10. fejezet. Ellenőrzött változások, tiszta távoli főág, webes PR, Pages-telepítés és élő ellenőrzés a végső jelentéshez. | Sol 6.2 / medium vagy 6.1 Sol / high a Git- és HTTP-próbához. Az előző szakasz alkalmas modellje megtartható, ha a nyitott kérdés csak a telepítés és ugyanaz a böngészőpróba. | Kész. |

A helyi natív modellkatalógus 2026-11-30-i állapota a beszélgetés folytatását beállító eszköz sémájából származik. A gpt-6.2-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6.1-sol, gpt-6-astra, gpt-6-sol, gpt-5.6-sol és gpt-5.6-terra low, medium, high, xhigh, max és ultra erősséget támogat. A gpt-6-luna és gpt-5.6-luna low, medium, high, xhigh és max szinten érhető el. A kísérő az ultra szintet kizárja. A kötött másolás és leltár programból ellenőrizhető, önmagában nem igényel külön Luna-kört. A modell-összevetések feladatspecifikus becslések.

## WEB0

A webes helyi main, origin/main és a közvetlen távoli main egyaránt `d0e0790bd3e7cac66abb83dbcf6f2168a3424b7a`. Az elkülönített ág `codex/web-42-20261130`. Az appforrás `079a69d0c5684843c3eab0d2d1314b34a032c4f9`, a jóváhagyott grafikák lezárása `1c4891751485ed87088cf2cfe40a8a5793d210ca`. A közvetlenül olvasott apprepo-main `37db1378eec55c18c1dea4d40ba9a2dfe1092b26`.

A helyi védelmi jegyzék 213 eredeti fájl SHA-256 lenyomatát és a 25 korábbi teljes rekordot tartalmazza. A nyilvános öt mintalap tíz Chrome-nézete sikeres, 25 appból három megjelent, három hamarosan érkezik, 19 készül. A 17 foglalatlan útvonalhoz a munkamenet privát source-inventory.json jegyzéke kapcsolja a csomagot, a specifikációt, a két URL-t, nyolc címet, a színt és az A4-gyel bájtra egyező ikon lenyomatát. A nagyméretű bizonyítékok a szokásos helyi .local/web-42-20261130 könyvtárban találhatók.

## WEB1

17 új rekord, 136 nyelvi változat, 17 bájtra egyező ikon és 17 önálló angol alapoldal készült. A generátor 42 appoldalt olvasott vissza egyezően. A 25 régi katalógusrekord egyezik az alappal. Az első új app magyar mobiloldalán a valódi ikon, a két státusz, a cím és a lenyitható részletek működtek a régi Étkezéstervező mellett. A két helyi képmintát visszanéztük.

WEB2-re a GPT-6.2 Astra / max megmarad. A közzétett jogi jelentést a statikus HTML és a kétszer is nyelvet alkalmazó régi gyűjtőoldal együtt határozza meg. A 25 régi oldal közül hat kész vagy külön kezelt forrásra, a többi közös jogi szövegre támaszkodik. Az új rövid mód helyes határát most a nyolc fordítással és az első alkalmazásoldalakkal együtt lehet ellenőrizni. A kisebb Sol / high kötött sablonhoz alkalmas, a vizuális Terra / medium elsősorban a későbbi képi mintához.

## WEB2

A WEB1 forráscommitja `217b7eae39ae2aecbad999cc41195167ae91eee9`. Elkészült a 17 külön előzetes adatvédelmi lap. Chrome alatt mind a 136 alkalmazásnév, előzetes cím, rendeltetés, dátum és kapcsolat ellenőrzése sikerült. A gyűjtőoldal mind a nyolc nyelven 42 hivatkozást mutat, és angolra visszaváltva az angol szöveget állítja vissza. A korábbi 25 appoldal, 25 privacy oldal, valamint az ellenőrzött régi képek, összesen 80 fájl, bájtra egyeznek a kiinduló állapottal.

WEB3-ra az Astra 6.2 / max megmarad. A november 13-i teszt a Material Calculator egy korábbi státuszát és korábbi jogi állapotát védi. A november 21-i és az általános tesztben viszont vannak ma is érvényes ellenőrzések. Az eredeti és új nyelvi, jogi és képi adatokhoz külön hibás bemenetek kellenek. A két teszt eltérő időbeli mércéjét és az egymásra ható generált felületeket a jelenlegi forrásismerettel lehet megkülönböztetni. A Sol 6.2 / high megfelelő a kötött ellenőrzések futtatására, a Terra 6.1 / medium a látványvizsgálathoz; a betanításuk itt megismételné a két bázis összevetését.

## WEB3

A WEB2 forráscommitja `1ff18c884ba9090196d0dc5a2eae8fd68f08ec38`. A helyi ellenőrzés elkészült. Az angol HTML, a nyolcnyelvű katalógus és a főoldal 42 alkalmazást mutat. A generátor, a 17 ellenpróba, 97 fájl védelme és 400 korábbi oldal-nyelvi állapot pontos összevetése sikeres. A külön részletezőpróba 1008 nézetet ellenőrzött. A meglévő kiadási és kampánypróbák, a katalógus eleje és vége, a 17 új telefonos és asztali bemutató és a két privacy-minta is megfelelt. A teljes tesztfelület 69 közvetlen HTTP-válasza egyezett az ellenőrzött fájlokkal. [Kis nyugta](Nyugta.json)

A szakaszhoz két javítás tartozott. A stílus nagybetűvel rajzolja ki az adatvédelmi fejlécben az appnevet. A célzott teszt a láthatóságot és a mögöttes helyes névalakot ellenőrzi. A Chrome hálózati naplója a meglévő tervezett privacy lapokon és az eredeti weboldalon is visszaigazolta a hiányzó alapértelmezett böngészőikont. A közös megjelenítő és az új statikus oldalak a meglévő márkalogót kérik. A javítás után a teljes érintett böngészőpróba konzolhiba nélkül zárult.

WEB4-nél a Sol 6.2 / medium és a Sol 6.1 / high alkalmas volna a Git- és HTTP-mérésekre. A jelenlegi modell megtartása mellett szól, hogy a két tárolót már azonosítottuk, a teljes élő méréshez már kész és próbált parancsok tartoznak, és a hátralévő idő jelentős része a Pages telepítésére várás. A rövid végrehajtáshoz az átadás és a bizonyítékok újraolvasása nem ígér igazolható megtakarítást. GPT-6.2 Astra / max / Standard marad.

## WEB4

A katalógust a `c61628a61d028e1095c916ccc24f3fa7f3e201a0` fejlesztői commitból adtuk át. A tulajdonos közvetlen jóváhagyását követően a #8-as webes PR egyesült. A helyi webes main, az origin/main és a közvetlenül lekért távoli főág azonos volt a telepített `43403dd0ccd9700b7d37c15c060b775397ba9daa` committal. A GitHub Pages futása és a hozzá tartozó telepítés egyaránt sikeres. [PR #8](https://github.com/JN86VI/jn86vi.github.io/pull/8) · [Pages-futás](https://github.com/JN86VI/jn86vi.github.io/actions/runs/46487515541)

A főoldal 42 appot mutat. A 69 élő HTTP-válasz tartalma és típusa helyes, beleértve a 34 új oldalt és a 17 ikont. A magyar cím és a Mini Games nyelvi beállítása két tesztben az oldal betöltése közben még átmeneti értéket mutatott. A javított tesztek megvárják a betöltést. Egy élő JavaScript nélküli katalóguslekérés 503-as választ adott. Az ismételt teljes célzott próba a nyilvános webhelyen konzol- és HTTP-hiba nélkül végigfutott.

A végső helyi és nyilvános ellenőrzés 2280 nézetet, 72 állapotpróbát és mind a 336 kártya–bemutató–lista útvonalat lefedte. Az élő célzott próbában 272 bemutató- és 272 adatvédelmi nézet, 400 korábbi oldal-nyelvi állapot, 37 JavaScript nélküli útvonal és mind a 17 ikon egyezett. A közzétett katalógus, a 17 címpár és a mérési adatok a két átadási fájlban találhatók. [Zárójelentés](Jelentes.md) · [Gépi nyugta](Nyugta.json)

A munka a kijelölt GPT-6.2 Astra / max beállítással készült. A szakaszoknál feljegyeztük a kisebb beállítások mérlegelését. Modellváltás és natív modellátadás nem történt. A beállítások egymáshoz viszonyított kerethatékonysága ennél a feladatnál méretlen.

EXACT_CONTINUATION_POINT = STOP. A 42 alkalmazásos katalógus nyilvános és ellenőrzött. A végleges adatvédelmi tájékoztatók az egyes alkalmazások kiadása előtt készülnek el.
