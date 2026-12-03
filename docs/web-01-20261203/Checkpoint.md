# WEB-01 checkpoint

Status: COMPLETED — javítás elkészült és a meglévő statikus, Chrome DOM- és no-JS ellenőrzésekkel igazolva.

Feladat: `JN86_WEB01_Angol_Appnevek_Codex_20261203.md`
Kísérő: `Codex_AMV_Kisero-y.md` v6

## Kiindulás

- Web repository: `/home/meszaros/Asztal/JN86/Web_Sync_site`
- Base/main SHA: `43403dd0ccd9700b7d37c15c060b775397ba9daa`
- Remote: `https://github.com/JN86VI/jn86vi.github.io.git`
- Munkafa: `codex/web-01-english-app-names-20261203`
- A webes main és `origin/main` a felméréskor egyezett és tiszta volt.
- JN86 főrepo: a főmunkafa meglévő felhasználói állapota erősen szennyezett; nem módosult.
- A 17 cím kanonikus ellenőrzése: `Alapdoksik/appspec/v2/Cimek.json`, `titles["en-US"]`; 17/17 egyezés PASS.

## Elvégzett módosítás

- `assets/site.js`: az appnév minden nyelven az angol `app.name`.
- `assets/app-detail.js`: a részletes oldal h1-je és kapcsolódó futásidejű címe mindig `app.name`.
- `assets/privacy-catalog.js`: megszűnt a lokalizált névattribútum felülírása.
- `scripts/build-details.py`: a privacy-katalógus csak az angol `app.name`-et generálja; a tervezési JS-verziójelzés `productStage`-hez kötött.
- A generált oldalak frissítve a meglévő generátorral; a 25 régi app tartalma és a fordított leírások nem lettek átírva.
- `tests/validate-web-42.py`, `tests/validate-web-42.cjs`, `tests/validate-site.cjs`: az új elfogadási szabályt ellenőrzik, a státuszvédelmet `productStage` alapján megtartva.

## Ellenőrzések

- `python3 scripts/build-details.py` — PASS, 42 részletes oldal és 46 kapcsolódó fájl generálva.
- `python3 tests/validate-web-42.py` — PASS; 42 app, 136 preliminary nyelvi ellenőrzés, 17 negatív kontroll.
- `STATIC_ONLY=1 node tests/validate-site.cjs` — PASS: 42 ikon, 336 teljes fordítás, státuszok, Play URI-védelem, sablonok, JS-szintaxis, 2239 helyi link.
- A meglévő in-app Chrome DOM-ellenőrzéssel mind a nyolc nyelv × 17 cím ellenőrizve: 136/136 PASS a kártyákon, a Warehouse Robot részletes oldalon és a privacy-katalógusban; `data-localized-names` darabszám 0; minden vizsgált nézetben nincs vízszintes túlcsordulás.
- No-JS statikus fallback: `apps.html`, `apps/warehouse-robot.html`, `privacy.html`, `privacy/warehouse-robot.html` PASS; az angol címek közvetlenül a HTML-ben vannak, lokalizált név nincs.
- Mobil Chrome screenshot: `/tmp/jn86-web-01-mobile-en.png` (390×844; a meglévő böngészőnyelv miatt magyar UI-val, angol appnév-forrásokkal).
- A preview nem publikált; GitHub Pages és main merge nem történt.

## Következő lépés

EXACT_CONTINUATION_POINT: W01-D / lokális commit elkészült (`5f59932`), a push GitHub HTTPS-hitelesítés hiánya miatt nem sikerült; hitelesített push után tulajdonosi ellenőrzés, majd külön jóváhagyással PR/merge és Pages-publikálás.
