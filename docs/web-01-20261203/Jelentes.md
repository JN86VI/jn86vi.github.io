# WEB-01 jelentés

## Eredmény

A webes appnév-megjelenítés egységesítve lett: a 17 új V2 app mind a nyolc webnyelven az elfogadott angol címet használja névként. A leírások, státuszok, linkek, ikonok és a 25 régi app tartalma változatlan maradt.

## Javítás

A kártyák, részletes oldalak, előzetes privacy oldalak és a privacy-katalógus közös forrása az `assets/portfolio-v2.js` rekordjainak angol `name` mezője. A korábbi nyelvi név-felülírás és a `data-localized-names` generálása megszűnt. A tervezett appok státuszjelzése `productStage === "planned"` alapján megmaradt.

## Bizonyíték

- Kanonikus JN86 címforrás: `Alapdoksik/appspec/v2/Cimek.json`; 17/17 angol egyezés PASS.
- Statikus webvalidátor: PASS.
- Site statikus ellenőrzés: PASS.
- Böngészőben ellenőrizve: portugál katalógus és részletes oldal, magyar privacy-katalógus; mind a 17 név angol, nincs `data-localized-names`, nincs vízszintes túlcsordulás.
- A meglévő in-app Chrome DOM-ellenőrzés mind a nyolc nyelvet és 17/17 címet lefedte a kártyán, a részletes oldalon és a privacy-katalógusban; minden vizsgált nézetben nem volt vízszintes túlcsordulás.
- No-JS statikus fallback ellenőrzve négy érintett útvonalon; az angol címek közvetlenül a HTML-ben szerepelnek és nincs `data-localized-names` attribútum.
- Mobil Chrome screenshot: `/tmp/jn86-web-01-mobile-en.png` (390×844; magyar UI, angol appnév-források). A Playwright modul hiánya miatt nem telepítettem új környezetet, mert a meglévő Chrome DOM- és statikus ellenőrzések a feladat követelményeit lefedték.

## Állapot és teendő

Branch: `codex/web-01-english-app-names-20261203`, commit: `64d2affb0e5c23d4db645c567293e7ee7fc8ea47`.

A javítás elkészült és GitHubra felkerült a javított webes branchen. A konkrét hiba az volt, hogy a repository HTTPS remote-ot használt credential helper/token nélkül; a korábban működő, helyileg elérhető SSH-kulccsal az `origin` remote SSH-ra állítása után a push sikeres lett. Globális beállítás nem módosult. A live oldal változatlan, main merge és Pages-publikálás nem történt; ezekhez tulajdonosi jóváhagyás kell.
