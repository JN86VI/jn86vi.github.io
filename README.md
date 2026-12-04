# JN86VI website

Static GitHub Pages website for JN86VI, with 42 app presentations in eight
languages: English, Hungarian, German, Spanish, French, Brazilian Portuguese,
Polish and Italian.

Content authority: the current JN86 App Portfolio and Roadmap, Design Guide
and each app’s canonical Functional Specification in the separate JN86 repo.
Ott e!, Unit Converter and Age & Date Toolkit are Available. Fraction
Calculator, Material Calculator and Mini Games are Coming soon. The other
36 apps are In the works.
Ott e!'s public production listing was verified without a tester account on
2026-11-02: [Ott e! on Google Play](https://play.google.com/store/apps/details?id=hu.jn86.otte).
Its closed test has ended according to the owner's publication update.
Unit Converter's public listing was verified without cookies or a signed-in
account on 2026-11-10: [Unit Converter on Google Play](https://play.google.com/store/apps/details?id=hu.jn86.unitconverter).
Age & Date Toolkit 0.8.1 (17) launched on 2026-11-27, as confirmed by the
owner. Its public listing was checked without a tester account on that date.
[Age & Date Toolkit on Google Play](https://play.google.com/store/apps/details?id=hu.jn86.agedatetoolkit).
Fraction Calculator remains in closed testing and has no public Play link.
No release date is promised for the remaining apps.
The separate product-stage field distinguishes the six implemented apps from
the other 36 planned apps. The site hides it for released apps. Mini Games uses
a localized review notice while Google Play reviews its closed test release.
Material Calculator uses the Coming soon status and the In development
stage with no public Play link.

`assets/portfolio-v2.js` contains names, statuses and all eight translations.
Cards, detail pages, the home showcase, all four home counters and the Contact
page's released-app Play links use this same data. The current counters are
42 portfolio apps = 3 released + 3 coming soon + 36 in the works. The homepage
showcase puts FC, MC and Mini Games in that order. The homepage also links to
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
`released.html` page lists Unit Converter, Ott e! and Age & Date Toolkit. A
localized empty state is used when there are no released apps. The full
portfolio retains every app with its own current status.

To publish an app after its actual public production launch, set its status to
`released` and set the optional `playUrl` to its verified public Google Play
listing. Regenerate the pages. That same data activates the released catalog,
the Available badge, detail-page availability and Play links. A released app
without a URL is listed without a Play button. Creating/Coming soon apps do
not expose a Play button, even if a URL is supplied.

Verify the listing without a tester account before adding it. Use the
[official store-listing URL format](https://developer.android.com/distribute/marketing-tools/linking-to-google-play).
Do not derive a URL from a package name, use opt-in/internal-test URLs, or
mark an app released from asset/build/test readiness alone. URL syntax checks
reject non-Play origins, testing paths, credentials and redirects; they do
not establish public production availability. Keep `playUrl: null` when no
verified public URL is available.

After changing app copy, regenerate pages with `python3 scripts/build-details.py`.
Serve the root directory with a static HTTP server. There is no bundler or
external application dependency. Run `tests/validate-site.cjs` using Node with
Playwright available; set `BASE_URL` to the preview or live URL and optionally
`BROWSER_PATH` to an installed Chrome/Chromium executable. `STATIC_ONLY=1`
runs data, source and local-link checks without a browser. `OUTPUT_DIR` can
save the browser validation report and screenshots outside the repository.

`assets/app-details.json` supplies detailed, app-specific function explanations
in all eight languages. The generated `app-details-data.js`, scoped
`app-details.js` and `app-details.css` render the descriptions with native
expandable sections. The generator requires all 42 descriptions. Planned
pages identify their planned availability; descriptions must be checked
against actual implementations before launch.
Ott e!'s optional `safety` entry supplies its screen/device damage warning
in all eight languages. Released detail pages hide the testing notice.
The production Play CTA uses the existing shared component on the app detail,
full portfolio and released catalog pages. The home showcase remains Coming
soon only and links to the released catalog. Both released apps' help pages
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

`assets/privacy-material-calculator.json` uses the same dedicated renderer for
MC's approved V1 privacy policy, including local presets/settings, Android
backup, AdMob, UMP, Play Billing and external services. It identifies the final
`hu.jn86.materialcalculator` package. The owner's 2026-11-11 decision makes the
approved V1 behavior the policy authority; preview readiness is recorded in the
Android implementation report, not the public policy. Reconcile actual M2-B
differences through targeted policy updates before release. Regenerate with
`python3 scripts/build-details.py --app material-calculator`.
ADT's generated page remains unchanged.

The 2026-11-13 MC update follows the approved UI-39–44 / MC-FUNC-02 supplement:
manual project saving, material totals, shopping lists, PDF and complete backup.
`assets/privacy-material-calculator.json` also covers these data flows while
preserving Ads, UMP, Billing and external-service disclosures. Match the final
Android implementation and Play Data Safety declaration before app release.

`assets/privacy-mini-games.json` uses the same dedicated renderer for the approved
first-version Mini Games policy. It covers local saves and statistics, Android
backup and device transfer, AdMob, UMP, Play Billing and external support. It
also describes the on-device banner diagnostics in version 1.0.0. The Coming
soon entry links to the dedicated policy for `hu.jn86.minigames`.

The Unit Converter holiday notice on the homepage and app detail shares
`assets/uc-holiday.js` and `assets/uc-holiday.css`. Both notices display the approved Play
window in the selected language and disappear from `2027-01-05T00:00:00Z`,
including on open or resumed pages. They start hidden in the HTML and display
the offer without a numeric price or discount percentage. The homepage
notice links to Unit Converter details.
Run `tests/validate-web-20261121.cjs` against the local server or `BASE_URL` for
eight-language responsive checks, UTC cutoff simulation, JavaScript-disabled
views and Mini Games policy navigation. The November 13 UC/MC test pins
that publication's scope. Replay it against the corresponding historical
tree to check that deployment.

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

For Mini Games use the original Alpha track after the group change has been
approved. Set the confirmed links and `active` in the register, then run
`python3 scripts/build-details.py` and `python3 scripts/build-details.py --check`.
A missing or invalid opt-in URL suppresses the app card. A missing or invalid
installation URL suppresses the installation button. These checks cover URL
format. The owner verifies the track and links with an eligible tester before
activation, and approves publication. Test the preview with
`tests/validate-testing.cjs` using the browser environment described above.

The privacy catalog links to all 42 dedicated pages. Inventory, checkpoints
and the Hungarian closeout report are under `docs/w7-portfolio/`.
The validator checks full content localization on every app/privacy route,
in addition to portfolio, icons, navigation, links and lifecycle behavior.

The 2026-10-12 description coverage, source pins, per-app checkpoints and
validation evidence are under `docs/details-restoration-20261012/`. Run
`tests/validate-detail-content.cjs` for all 42 descriptions in eight languages
at three widths. It also checks native section keyboard behavior, localization
without changing expanded state and the current public function anchors.
The October file hashes in that evidence directory describe the original
restoration. `REPORT_DIR` optionally saves per-app reports.

The 17 planned additions use localized names from the source title register. Their individual privacy URLs use the optional `preliminary` mode in `assets/app-pages.json`. Each page states its purpose, planning status, contact and publication date in all eight languages. Replace that notice at the same URL after verifying the actual app before release.

The generator also builds the English catalog cards, privacy links and home counters. Run `python3 tests/validate-web-42.py` for the pinned legacy content, new-name and icon checks, sitemap and negative controls. The [handoff and route list](docs/web-42-20261130/Jelentes.md) records the publication checks.

`tests/validate-web-42.cjs` checks the served pages in Chrome, including the
English pages with scripting disabled. Set `BASE_URL` to the preview or Pages
root. An optional `BASELINE_URL` pointing to the original website additionally
compares visible text, metadata, links and images in 400 legacy route/language
combinations. Set `OUTPUT_DIR` to a directory outside the site to retain screenshots.
