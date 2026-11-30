# A JN86 weboldal 42 alkalmazásos katalógusa

**2026. november 30.** A katalógus 17 tervezett alkalmazással bővült. Mindegyiknek saját ikonja, nyolcnyelvű bemutatója és stabil című előzetes adatvédelmi oldala van. A teljes készletben 3 alkalmazás megjelent, 3 hamarosan érkezik, 36 készül. A fejlesztési sorrend és a kiadási dátumok későbbi döntések.

## Ellenőrzési eredmény

| Tétel | Eredmény |
| --- | --- |
| Helyi weboldal | PASS. 42 külön katalógusrekord, 42 bemutató, 42 adatvédelmi oldal, 42 külön ikon. |
| Korábbi 25 app | PASS. Az eredeti 25 teljes rekord egyezik. A két oldal mind a nyolc nyelvén azonos a megjelenő tartalom, a hivatkozások és az oldal leíró adatai. Összesen 97 védett fájl bájtra egyezik, köztük a régi HTML-ek, ikonok, képernyőképek és jogi források. |
| Új címek és ikonok | A 17 ikon SHA-256 lenyomata megegyezik az elfogadott forrással. A 136 név egyezik a címjegyzékkel. Az angol és magyar címeket a tulajdonos hagyta jóvá, a többi hat nyelv a jegyzék előkészített alakját használja. |
| Webes Git commit és push | PASS, a lenti commiton. |
| Webes főág és GitHub Pages | PASS, sikeresen telepítve. |
| Tényleges élő visszaellenőrzés | PASS. |
| Nyitott feltételek | A végleges adatvédelmi tájékoztatók az egyes alkalmazások tényleges működése alapján készülnek a kiadásuk előtt. |

A katalógust a `c61628a61d028e1095c916ccc24f3fa7f3e201a0` commitból küldtük fel. A webes főág `43403dd0ccd9700b7d37c15c060b775397ba9daa` változatát a GitHub Pages sikeresen telepítette. [Webes PR](https://github.com/JN86VI/jn86vi.github.io/pull/8) · [GitHub Pages futás](https://github.com/JN86VI/jn86vi.github.io/actions/runs/46487515541) · [Telepítési nyugta](https://api.github.com/repos/JN86VI/jn86vi.github.io/deployments/8175051955)

A közzétett főoldal 42 / 3 / 3 / 36 értékét Chrome-ban és JavaScript nélkül is visszaolvastuk. A kiszolgált 17 bemutató, 17 előzetes tájékoztató, 17 jóváhagyott ikon, az oldaltérkép és a meglévő kiszolgálási ellenőrzőfájlok tartalma egyezett a webes forrással. Az általános élő teszt 2280 nézetet, 72 állapotpróbát és 336 oda-vissza navigációt ellenőrzött. Az élő böngészőpróba a 17 új app és privacy oldal mind a 136–136 nyelvi változatát két képernyőméreten, valamint a 25 korábbi app 400 oldal-nyelvi állapotát is végigjárta. A képek, tartalomtípusok, belső navigáció és konzol ellenőrzése sikeres. A mérés ideje (UTC) `2026-11-30T18:53:38+00:00`. [Főoldal](https://jn86vi.github.io/) · [Katalógus](https://jn86vi.github.io/apps.html) · [Adatvédelem](https://jn86vi.github.io/privacy.html) · [Oldaltérkép](https://jn86vi.github.io/sitemap.xml)

Az első élő próbában a teszt még betöltés közben olvasta ki két oldal tartalmát. A Chrome mindkét oldalon a választott nyelvet mutatta, amint befejezte a betöltést. A három érintett böngészőteszt ezt az eseményt várja meg. Egy további élő futásban az alkalmazáslista átmenetileg HTTP 503 választ adott. Az ismételt teljes mérésben a lista JavaScripttel és anélkül is betöltődött. A javított tesztek helyben és a nyilvános oldalon is végigfutottak.

## Az új alkalmazások webcímei

| Alkalmazás | Alkalmazásoldal | Előzetes adatvédelmi oldal |
| --- | --- | --- |
| Raktári robot – Logikai játék | [Bemutató](https://jn86vi.github.io/apps/warehouse-robot.html) | [Adatvédelem](https://jn86vi.github.io/privacy/warehouse-robot.html) |
| Bányamentő | [Bemutató](https://jn86vi.github.io/apps/rockfall-rescue.html) | [Adatvédelem](https://jn86vi.github.io/privacy/rockfall-rescue.html) |
| Partvédelem: Túlélés | [Bemutató](https://jn86vi.github.io/apps/beach-defense.html) | [Adatvédelem](https://jn86vi.github.io/privacy/beach-defense.html) |
| Csomagelkapó | [Bemutató](https://jn86vi.github.io/apps/package-catcher.html) | [Adatvédelem](https://jn86vi.github.io/privacy/package-catcher.html) |
| Téglatörő: Ütő és labda | [Bemutató](https://jn86vi.github.io/apps/paddle-vault.html) | [Adatvédelem](https://jn86vi.github.io/privacy/paddle-vault.html) |
| Tisztíts és koszolj! | [Bemutató](https://jn86vi.github.io/apps/clean-and-mess.html) | [Adatvédelem](https://jn86vi.github.io/privacy/clean-and-mess.html) |
| Neon kaleidoszkóp | [Bemutató](https://jn86vi.github.io/apps/neon-kaleidoscope.html) | [Adatvédelem](https://jn86vi.github.io/privacy/neon-kaleidoscope.html) |
| Fazekasműhely – Korongozás | [Bemutató](https://jn86vi.github.io/apps/pottery-wheel.html) | [Adatvédelem](https://jn86vi.github.io/privacy/pottery-wheel.html) |
| Területfoglaló | [Bemutató](https://jn86vi.github.io/apps/area-cut.html) | [Adatvédelem](https://jn86vi.github.io/privacy/area-cut.html) |
| Buboréklövő | [Bemutató](https://jn86vi.github.io/apps/bubble-arc.html) | [Adatvédelem](https://jn86vi.github.io/privacy/bubble-arc.html) |
| PDF – Biztonságos kitakarás | [Bemutató](https://jn86vi.github.io/apps/pdf-redactor.html) | [Adatvédelem](https://jn86vi.github.io/privacy/pdf-redactor.html) |
| Kerttervező és vetésforgó | [Bemutató](https://jn86vi.github.io/apps/garden-planner.html) | [Adatvédelem](https://jn86vi.github.io/privacy/garden-planner.html) |
| Kutyakiképzés és trükkök | [Bemutató](https://jn86vi.github.io/apps/dog-training.html) | [Adatvédelem](https://jn86vi.github.io/privacy/dog-training.html) |
| Egészségnapló | [Bemutató](https://jn86vi.github.io/apps/health-diary.html) | [Adatvédelem](https://jn86vi.github.io/privacy/health-diary.html) |
| Nyíllabirintus – Fejtörő | [Bemutató](https://jn86vi.github.io/apps/arrow-exit.html) | [Adatvédelem](https://jn86vi.github.io/privacy/arrow-exit.html) |
| Gyűrűforgató – Fejtörő | [Bemutató](https://jn86vi.github.io/apps/ring-unlock.html) | [Adatvédelem](https://jn86vi.github.io/privacy/ring-unlock.html) |
| Minijátékok 2 | [Bemutató](https://jn86vi.github.io/apps/mini-games-2.html) | [Adatvédelem](https://jn86vi.github.io/privacy/mini-games-2.html) |

## Mit ellenőriztünk?

- A közös teszt 2280 oldal-, nyelv- és méretkombinációt, 72 állapotváltást és 336 kártya → bemutató → lista útvonalat vizsgált. Az egyedi részletezők tesztje 1008 nézetben ellenőrizte a szöveget, a lenyitható részeket és a billentyűzetet.
- A teljes angol katalógus és mind a 34 új oldal olvasható JavaScript nélkül. A célzott böngészőpróba összesen 37 angol nézetet ellenőrzött. Asztali és mobilképen mind a 17 ikont és bemutatót, a katalógus elejét és végét, valamint az előzetes tájékoztatás mintáit is visszanéztük.
- A forrás és a generált kimenet egyezik. A sitemap megőrizte mind a 60 eredeti címet, és mind a 34 új címet pontosan egyszer tartalmazza. A teszt 17 szándékosan hibás változatot utasított el a megfelelő okkal. A kis gépi nyugta felsorolja a hibákat. [Nyugta](Nyugta.json)
- A működő UC-ajánlatot 6 időzóna- és útvonalkombinációban vizsgáltuk a lejárati határon. A november 13-i kiadásspecifikus próbát a saját, rögzített kiadási állapotán futtattuk, 144 nézetben és 20 időzítési sorozattal. A mai kiadott és hamarosan érkező appokat az aktuális mércéhez ellenőriztük.
- A böngésző egy korábbi tervezett privacy oldalon hiányzó alapértelmezett faviconra kért rá. A közös megjelenítő a meglévő JN86-logót használja, az új oldalak angol HTML-je is hivatkozik rá. A régi 25 app és privacy HTML-jének tartalmi lenyomata megmaradt. A névvizsgálat a címszöveget és láthatóságát méri, így a fejléc nagybetűs megjelenítését is kezeli.
- A teljes név-, csomag-, specifikáció-, ikon- és URL-megfeleltetés a tulajdonos helyi forrásleltárában van. A webes leltárban az eredeti ikonok útvonala és lenyomata ellenőrizhető. [Ikonleltár](../../assets/icon-inventory.json) · [Szakaszonkénti ellenőrzés](Checkpoint.md)
