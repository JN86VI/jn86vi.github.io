# A 42 alkalmazásos webkatalógus munkamenete

A feladat a JN86_Weboldal_17_Uj_App_Codex_Feladat_20261130.md. A modellválasztásra a vele együtt végrehajtásra átadott Codex_AMV_Kisero-y.md (6. változat) ad felhatalmazást. Mindkét melléklet a tulajdonos Letöltések könyvtárában található. A sebesség minden szakaszban Standard. Az induló kör futási rekordja GPT-6.2 Astra / max beállítást igazolt. A modellválasztás költségére nincs feladatszintű mérés.

## Munkaterv és mérlegelés a végrehajtás előtt

| Szakasz | Követelmény, forrás és ellenőrzés | Induló döntés és érdemi jelöltek | Állapot |
| --- | --- | --- | --- |
| WEB0 | 2–3. fejezet. Távoli főág, 25 régi rekord és élő látvány, 17 cím-, csomag-, útvonal- és ikonazonosság. | Adott induló Astra 6.2 / max. | Kész. |
| WEB1 | 3–4. fejezet. Az elfogadott funkciók nyolc fordítása, jóváhagyott képek, azonos részletező sablon, valódi angol HTML, első app böngészőpróbája. | Astra 6.2 / max megtartása. A két kockázatosabb termék és a 15 további app esetében a rövid és részletes leírásnak, a termékállapotnak és a részben eltérő nyolc nyelvi címnek egyszerre kell egyezniük. A Sol 6.2 / high jól ellenőrizhetné a sablont. Az 5.6 Terra / high forráskivonatot készíthetne, de a termékspecifikus korlátozások elcsúszását a szerkezeti próbák nem érzékelik. A most már ismert források újbóli átadása is időt igényelne. | Folyamatban. |
| WEB2 | 5. fejezet. Új előzetes mód, stabil elérés, lokalizált cím, dátum és rendeltetés, régi jogi tartalom megőrzése. | Jelöltek az elkészült WEB1 függvényében: Astra 6.2 / max a szemantikai vizsgálat folytatására, Sol 6.2 / high a behatárolt rendererhez, Terra 6.1 / medium a látványhoz. | Hátravan. |
| WEB3 | 6. és 8. fejezet. Főoldal, gyűjtők, sitemap, leltár, forrásparitás, szándékosan hibás adatok és minden útvonal böngészőben. | Sol 6.2 / high a több forrású tesztmércéhez, Terra 6.1 / medium a képi részhez, Astra 6.2 / max ha a régi és az új tesztek elvárásai nem választhatók szét. | Hátravan. |
| WEB4 | 9–10. fejezet. Ellenőrzött változások, tiszta távoli főág, webes PR, Pages-telepítés és élő ellenőrzés a végső jelentéshez. | Sol 6.2 / medium vagy 6.1 Sol / high a Git- és HTTP-próbához. Az előző szakasz alkalmas modellje megtartható, ha a nyitott kérdés csak a telepítés és ugyanaz a böngészőpróba. | Hátravan. |

A helyi natív modellkatalógus 2026-11-30-i állapota a beszélgetés folytatását beállító eszköz sémájából származik. A gpt-6.2-astra, gpt-6.2-sol, gpt-6.1-terra, gpt-6.1-sol, gpt-6-astra, gpt-6-sol, gpt-5.6-sol és gpt-5.6-terra low, medium, high, xhigh, max és ultra erősséget támogat. A gpt-6-luna és gpt-5.6-luna low, medium, high, xhigh és max szinten érhető el. A kísérő az ultra szintet kizárja. A kötött másolás és leltár programból ellenőrizhető, önmagában nem igényel külön Luna-kört. A modell-összevetések feladatspecifikus becslések.

## WEB0

A webes helyi main, origin/main és a közvetlen távoli main egyaránt `d0e0790bd3e7cac66abb83dbcf6f2168a3424b7a`. Az elkülönített ág `codex/web-42-20261130`. Az appforrás `079a69d0c5684843c3eab0d2d1314b34a032c4f9`, a jóváhagyott grafikák lezárása `1c4891751485ed87088cf2cfe40a8a5793d210ca`. A közvetlenül olvasott apprepo-main `37db1378eec55c18c1dea4d40ba9a2dfe1092b26`.

A helyi védelmi jegyzék 213 eredeti fájl SHA-256 lenyomatát és a 25 korábbi teljes rekordot tartalmazza. A nyilvános öt mintalap tíz Chrome-nézete sikeres, 25 appból három megjelent, három hamarosan érkezik, 19 készül. A 17 foglalatlan útvonalhoz a munkamenet privát source-inventory.json jegyzéke kapcsolja a csomagot, a specifikációt, a két URL-t, nyolc címet, a színt és az A4-gyel bájtra egyező ikon lenyomatát. A nagyméretű bizonyítékok a szokásos helyi .local/web-42-20261130 könyvtárban találhatók.

## WEB1

17 új rekord, 136 nyelvi változat, 17 bájtra egyező ikon és 17 önálló angol alapoldal készült. A generátor 42 appoldalt olvasott vissza egyezően. A 25 régi katalógusrekord egyezik az alappal. Az első új app magyar mobiloldalán a valódi ikon, a két státusz, a cím és a lenyitható részletek működtek a régi Étkezéstervező mellett. A két helyi képmintát visszanéztük.

WEB2-re a GPT-6.2 Astra / max megmarad. A közzétett jogi jelentést a statikus HTML és a kétszer is nyelvet alkalmazó régi gyűjtőoldal együtt határozza meg. A 25 régi oldal közül hat kész vagy külön kezelt forrásra, a többi közös jogi szövegre támaszkodik. Az új rövid mód helyes határát most a nyolc fordítással és az első alkalmazásoldalakkal együtt lehet ellenőrizni. A kisebb Sol / high kötött sablonhoz alkalmas, a vizuális Terra / medium elsősorban a későbbi képi mintához.

EXACT_CONTINUATION_POINT = WEB2, a 17 előzetes adatvédelmi lap és a nyolcnyelvű adatvédelmi gyűjtőoldal bekötése.
