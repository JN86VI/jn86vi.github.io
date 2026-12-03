# WEB-01 zárójelentés · 2026-12-03

A 17 új alkalmazás az elfogadott angol nevén jelenik meg mind a nyolc webnyelven. A név forrása az `assets/portfolio-v2.js` rekordjainak `name` mezője. A leírások és az adatvédelmi szövegek a kiválasztott nyelvet követik. A bázishoz képest megmaradt a 25 régi alkalmazás neve, a 42 ikon, a 84 egyedi oldal URL-je, a 3/3/36 státuszmegoszlás és a Play-linkek.

## Mért lefedettség

A korábbi Chrome-próba a katalógusokban 17 címet, a részletes oldalakon a Warehouse Robot Puzzle oldalt ellenőrizte nyolc nyelven. Az alábbi számok a mostani teljes Chrome-futásból származnak. Mindkét szélességen (390 és 1440 px) külön lefutott az angol, magyar, német, spanyol, francia, brazil portugál, lengyel és olasz változat.

| Felület | Egyedi app–nyelv párok | Eredmény szélességenként |
|---|---:|---|
| Appkártyák | 42 × 8 | 336/336 |
| Részletes appoldalak | 42 × 8 | 336/336 |
| Adatvédelmi katalógus | 42 × 8 | 336/336 |
| Egyedi előzetes adatvédelmi oldalak | 17 × 8 | 136/136 |

A részletes oldalakon egyezett a főcím, a dokumentumcím, az Open Graph-cím, mindkét leíró metaadat, az összefoglaló, az áttekintés és a fő, illetve kibontott funkcióleírás. A próba közvetlen megnyitást, nyelvváltást és újratöltést használt. A 42 részletes oldal angol statikus címe kikapcsolt JavaScripttel is egyezett. A vizsgált felületeken nem jelentkezett vízszintes túlcsordulás vagy JavaScript-kivétel.

A névlista forrása az új appokhoz a JN86 `Alapdoksik/appspec/v2/Cimek.json` fájljának `en-US` mezője. A régi rekordokat a verziózott alapállapot ellenőrzi. A `validate-web-42.py` és a `validate-site.cjs` statikus futása PASS (97 védett fájl, 17 meglévő negatív kontroll, 2239 helyi link). A böngészős futáshoz a telepített Chrome és a Node beépített eszközei szolgáltak. A Playwrightos CJS-futást ez a próba helyettesítette.

## JavaScript és gyorsítótár

A generátor a három érintett fájl SHA-256 lenyomatának első 12 jegyét teszi a `?v=` paraméterbe.

| JavaScript | Verzió |
|---|---|
| `site.js` | `36f4ce94edb1` |
| `app-detail.js` | `23a5d4935910` |
| `privacy-catalog.js` | `26f5e6013fe6` |

A friss HTML a korábbi hivatkozásoktól eltérő URL-t kér, így a régi JavaScript külön gyorsítótár-bejegyzésbe kerül. A Chrome engedélyezett gyorsítótárral és újratöltéssel ellenőrizte a hivatkozásokat. Mindhárom verziózott szkriptre HTTP 200 válasz érkezett. Az új URL-ek a friss HTML betöltésekor lépnek életbe.

Az előző ágállapothoz (`26fa6a9`) képest 90 HTML-fájl módosult. A három érintett szkript verzióparaméterét egységesítve a két változat tartalma fájlonként byte-ra egyezik. Ez indokolja a fixture-ben frissített 52 HTML-lenyomatot. Az ikonok és a többi védett fájl ellenőrzőösszege megmaradt. A generátor `--check` futása PASS.

## Tulajdonosi ellenőrzés

[Appkatalógus](http://127.0.0.1:8766/apps.html) · [Warehouse Robot Puzzle](http://127.0.0.1:8766/apps/warehouse-robot.html) · [Adatvédelmi oldal](http://127.0.0.1:8766/privacy/warehouse-robot.html)

A Chrome-ellenőrző szkript, a futási nyugta és a képernyőképek helye `/home/meszaros/Asztal/JN86/.local/web-01-20261203/`. A képek között magyar és brazil portugál mobilnézet, valamint magyar asztali adatvédelmi katalógus szerepel.

A `codex/web-01-english-app-names-20261203` feladatág a meglévő GitHub SSH-kapcsolatot használja. Az éles közzététel előfeltétele a tulajdonosi jóváhagyás.
