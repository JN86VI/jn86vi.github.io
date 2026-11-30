# A JN86 weboldal 42 alkalmazásos katalógusa

**2026. november 30.** A katalógus 17 tervezett alkalmazással bővült. Mindegyiknek saját ikonja, nyolcnyelvű bemutatója és stabil című előzetes adatvédelmi oldala van. A teljes készletben 3 alkalmazás megjelent, 3 hamarosan érkezik, 36 készül. A fejlesztési sorrend és a kiadási dátumok későbbi döntések.

## Ellenőrzési eredmény

| Tétel | Eredmény |
| --- | --- |
| Helyi weboldal | PASS. 42 külön katalógusrekord, 42 bemutató, 42 adatvédelmi oldal, 42 külön ikon. |
| Korábbi 25 app | PASS. Az eredeti 25 teljes rekord egyezik. A két oldal mind a nyolc nyelvén azonos a megjelenő tartalom, a hivatkozások és az oldal leíró adatai. Összesen 97 védett fájl bájtra egyezik, köztük a régi HTML-ek, ikonok, képernyőképek és jogi források. |
| Új címek és ikonok | A 17 ikon SHA-256 lenyomata megegyezik az elfogadott forrással. A 136 név egyezik a címjegyzékkel. Az angol és magyar címeket a tulajdonos hagyta jóvá, a többi hat nyelv a jegyzék előkészített alakját használja. |
| Webes Git commit és push | A fejlesztői ágon, az átadás előtt. |
| Webes főág és GitHub Pages | Közzétételre vár. |
| Tényleges élő visszaellenőrzés | A közzététel után következik. |
| Nyitott feltételek | A végleges adatvédelmi tájékoztatók az egyes alkalmazások tényleges működése alapján készülnek a kiadásuk előtt. |

A webes fejlesztői ágat még nem adtuk át. A főági egyesítés és a közzétett oldalak visszamérése következik.

Az éles ellenőrzés a telepítés után végezhető el.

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
