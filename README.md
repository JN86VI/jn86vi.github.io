# JN86VI website

Static GitHub Pages website for JN86VI, with 42 app presentations in eight
languages: English, Hungarian, German, Spanish, French, Brazilian Portuguese,
Polish and Italian.

Public copy follows the owner’s production release record and the public Google
Play listing. Ott e!, Unit Converter, Age & Date Toolkit and Mini Games are available on
[Google Play](https://play.google.com/store/apps/dev?id=8533847169571511478).
Fraction Calculator and Material Calculator are in closed testing.
The other 36 apps are in the works.

Public production checks were recorded for [Ott e!](https://play.google.com/store/apps/details?id=hu.jn86.otte)
on 2026-11-02, [Unit Converter](docs/JN86_Web_UC_Nyilvanos_Megjelenes_20261110_01a1c500.md)
on 2026-11-10 and [Age & Date Toolkit](docs/JN86_ADT_WEB_01_Zarojelentes_20261127.md)
on 2026-11-27, and [Mini Games](https://play.google.com/store/apps/details?id=hu.jn86.minigames) on 2026-12-11.

`assets/portfolio-v2.js` contains names, statuses and all eight translations.
Cards, detail pages, the home showcase, all four home counters and the Contact
page's released-app Play links use this same data. The current counters are
42 portfolio apps = 4 released + 2 coming soon + 36 in the works. The homepage
showcase puts Fraction Calculator before Material Calculator. The homepage also links to
the JN86VI developer page on Google Play.
The ADT detail page uses the seven approved English Play images in
`assets/screenshots/age-date-toolkit/` with captions and alternatives in all
eight website languages. The portfolio record defines the gallery order and
translations. Each image opens at full size.
Each app description has complete copy for every supported language.
`assets/app-detail.js` updates every detail page with the selected language.
`scripts/build-details.py` generates the static pages from one shared template,
including useful English HTML for search engines and visitors without JavaScript.
Existing Unit Converter, Ott e! and Dialer URLs remain valid.

Each app uses its own approved icon from JN86 `Assets/Icons` or the approved `Assets/production` store artwork. The source-to-web
mapping, SHA-256 hashes and copy actions are in `assets/icon-inventory.json`.
Icons are copied without redrawing or regenerating the canonical assets.

Public lifecycle: `creating` (In the works) → `soon` (Coming soon) → `released`
(Available). Coming soon follows the owner's availability decisions, including
Material Calculator. The home showcase includes only `soon`. The
`released.html` page lists Unit Converter, Ott e!, Age & Date Toolkit and Mini Games. A
localized empty state is used when there are no released apps. The full
portfolio retains every app with its own current status.

## Public app descriptions

Before a confirmed Google Play production launch, use the app name, icon,
current status and a short user-facing summary in all eight languages. Give a
familiar use case or describe what the player is trying to do, so the reader
can picture the app in a sentence or two. Apply this rule to cards, detail pages, metadata,
downloadable data, artwork, repository documentation and tests. Keep detailed
plans, workflows, algorithms, limits and planned purchase conditions private.
Review the meaning of each translation, including brief sentences that could
still disclose a product rule or promise an unconfirmed feature.
Keep the information people need to join a test or understand a privacy policy.

Confirm production availability against the owner’s release record **and**
the public listing viewed without tester access. Tests of any kind, approval,
pre-registration or a store URL alone do not establish production release.
If records conflict, use the short description and report the discrepancy.
The testing register is independent of the public status.

After confirmation, set `status` to `released` and supply the verified
`playUrl` using the [official listing URL format](https://developer.android.com/distribute/marketing-tools/linking-to-google-play).
A short summary can remain after launch. Write any longer marketing copy
separately, from features available to users in production. Review each
translation. Do not stage future copy in public sources, PRs or fixtures.

After changing app copy, regenerate pages with `python3 scripts/build-details.py`.
Serve the root directory with a static HTTP server. There is no bundler or
external application dependency. Run `tests/validate-site.cjs` using Node with
Playwright available; set `BASE_URL` to the preview or live URL and optionally
`BROWSER_PATH` to an installed Chrome/Chromium executable. `STATIC_ONLY=1`
runs data, source and local-link checks without a browser. `OUTPUT_DIR` can
save the browser validation report and screenshots outside the repository.

`assets/portfolio-v2.js` holds the shared summaries. A pre-release translation
has only `summary`. An optional overview and feature list can be added after launch.
`assets/app-details.json` holds optional expanded sections for released apps.
The generator rejects detail records for other apps, unexpected marketing fields
and marketing material in records reserved for privacy. It generates English
HTML and the matching JavaScript data. A status change alone adds no detail.
Ott e!'s optional `safety` entry supplies its screen/device damage warning
in all eight languages. Released detail pages hide the testing notice.
The production Play CTA uses the existing shared component on the app detail,
full portfolio and released catalog pages. The home showcase remains Coming
soon only and links to the released catalog. The two existing app help pages
reflect their public availability in all eight languages.
`assets/app-pages.json` and its generated data supply the general privacy
content and the localized closed-testing availability notice.
`privacy/unit-converter.html`, `privacy/fraction-calculator.html` and
`privacy/ott-e.html` are separately maintained legal sources, excluded from
the planned-app generator. They share `assets/privacy.css` for their section
cards and top contents navigation. Each contents link reuses its section's
translated heading and points to a stable section ID. Preserve app-specific
legal text and external provider links when changing this presentation.
Fraction Calculator's approved 18+ audience and absence of age collection
are stated in its dedicated audience section; its package ID is quiet metadata.
`assets/privacy-age-date-toolkit.json` is the independent eight-language legal
source for `privacy/age-date-toolkit.html`. The generator embeds both complete
English HTML and all translations in that page, using the shared privacy CSS,
language selector and mobile menu. Regenerate it with
`python3 scripts/build-details.py --app age-date-toolkit`; `--check` verifies
source/output parity. ADT portfolio status and app-detail copy are separate
and do not supply this privacy policy.

Material Calculator and Mini Games also have dedicated eight-language legal
sources under `assets/privacy-*.json`. Keep the approved disclosures about
data, permissions, providers, retention and purchases when editing marketing.
The other privacy pages use the existing general or preliminary template.

The Unit Converter holiday notice on the homepage and app detail shares
`assets/uc-holiday.js` and `assets/uc-holiday.css`. Both notices display the approved Play
window in the selected language and disappear from `2027-01-05T00:00:00Z`,
including on open or resumed pages. They start hidden in the HTML and display
the offer without a numeric price or discount percentage. The homepage
notice links to Unit Converter details.
Run `tests/validate-web-20261121.cjs` against the local server or `BASE_URL` for
eight-language responsive checks, UTC cutoff simulation, JavaScript-disabled
views and Mini Games policy navigation.

## Android closed testing

`testing.html` is the permanent testing page. The generator builds an English
HTML page and adds the route to the shared navigation and sitemap. Localized
instructions live in `assets/testing-copy.json`. App names, artwork and
summaries come from the portfolio. Public app availability and public store
links continue to use the portfolio's own fields.

Maintain test availability in `assets/testing-apps.json`. Each entry has these
fields:

| Field | Value |
| --- | --- |
| `appId` | An existing portfolio ID, used once in this register. |
| `active` | `true` after the owner confirms the Google Group can access the active closed test. Set it to `false` when the test ends or access is paused. |
| `optInUrl` | The verified web opt-in link copied from the approved track in Play Console. The accepted format is `https://play.google.com/apps/testing/<package>`. Use `null` while awaiting the link. |
| `installUrl` | Optional verified Google Play installation link for the same app, in the `https://play.google.com/store/apps/details?id=<package>` format. Use `null` until verified. |

After an owner-confirmed change to test access, update the register and run
the generator and its `--check` option. A missing or invalid opt-in URL suppresses
the app card. A missing or invalid installation URL suppresses its installation
button. The owner verifies access with an eligible tester. Run
`tests/validate-testing.cjs` to check the published instructions and links.

The privacy catalog links to all 42 dedicated pages. Inventory, checkpoints
and the Hungarian closeout report are under `docs/w7-portfolio/`.
The validator checks full content localization on every app/privacy route,
in addition to portfolio, icons, navigation, links and lifecycle behavior.

Run `tests/validate-detail-content.cjs` for the public copy and expanded
sections. It checks localized rendering, keyboard operation and the absence
of detailed markup or data requests on pre-release app pages.
`REPORT_DIR` optionally saves per-app reports outside the website.
Historical receipts refer to their original publication dates.

The 17 planned additions retain their approved English display names in every language. Their individual privacy URLs use the optional `preliminary` mode in `assets/app-pages.json`. Each page states its purpose, planning status, contact and publication date in all eight languages. Replace that notice at the same URL after verifying the actual app before release.

The generator also builds the English catalog cards, privacy links and home counters. Run `python3 tests/validate-web-42.py` for catalog, publication-policy, icon, sitemap and negative checks. The [handoff and route list](docs/web-42-20261130/Jelentes.md) records the publication checks.

`tests/validate-web-42.cjs` checks the served pages in Chrome, including the
English pages with scripting disabled. Set `BASE_URL` to the preview or Pages
root. An optional `BASELINE_URL` for a matching publication compares legacy
route content against that same version. Set `OUTPUT_DIR` to a directory outside the site to retain screenshots.
