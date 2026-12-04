"""Generate all public app pages from the shared portfolio and one template."""
import html
import json
from functools import lru_cache
from hashlib import sha256
from datetime import date
from pathlib import Path
import xml.etree.ElementTree as ET
import re
from urllib.parse import urlsplit, parse_qs

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://jn86vi.github.io'
CACHE_VERSIONED_JS = ('site.js', 'portfolio-v2.js', 'app-detail.js', 'app-details.js',
                      'app-details-data.js', 'app-pages.js', 'app-pages-data.js', 'privacy-catalog.js')
LOCALES = ('en', 'hu', 'de', 'es', 'fr', 'pt-BR', 'pl', 'it')
TEST_GROUP = 'https://groups.google.com/g/jn86-android-closed-testing'
PLAY_PACKAGE = r'[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+'
DEDICATED_PRIVACY = {
    'age-date-toolkit': ('ADT', 'hu.jn86.agedatetoolkit'),
    'material-calculator': ('MC', 'hu.jn86.materialcalculator'),
    'mini-games': ('Mini Games', 'hu.jn86.minigames'),
}


def valid_store_url(value):
    if not isinstance(value, str) or value.strip() != value:
        return None
    try:
        url = urlsplit(value)
        query = parse_qs(url.query, keep_blank_values=True)
        package = query.get('id', [])
        if (url.scheme == 'https' and url.netloc == 'play.google.com'
                and url.path == '/store/apps/details' and not url.fragment
                and len(package) == 1
                and re.fullmatch(r'[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+', package[0])
                and set(query) <= {'id', 'hl', 'gl'}):
            return value
    except ValueError:
        pass
    return None


def play_url(app):
    return valid_store_url(app.get('playUrl')) if app['status'] == 'released' else None


def testing_nav_link(prefix, current=False):
    current_page = ' aria-current="page"' if current else ''
    return f'<a href="{prefix}testing.html" data-testing-nav{current_page}>Testing</a>'


def header(prefix='../', testing=False):
    options = ''.join(f'<option value="{value}">{label}</option>' for value, label in [
        ('en', 'English'), ('hu', 'Magyar'), ('de', 'Deutsch'), ('es', 'Español'),
        ('fr', 'Français'), ('pt-BR', 'Português (Brasil)'), ('pl', 'Polski'), ('it', 'Italiano')])
    nav = f'<a href="{prefix}apps.html" data-i18n="nav_apps">Apps</a>' + testing_nav_link(prefix, testing)
    nav += ''.join(f'<a href="{prefix}{path}.html" data-i18n="nav_{path}">{label}</a>' for path, label in [
        ('support', 'Support'), ('privacy', 'Privacy'), ('contact', 'Contact')])
    return f'''<header class="site-header"><div class="wrap nav-wrap">
  <a class="brand" href="{prefix}index.html" aria-label="JN86 home" data-i18n-aria="home_label"><img src="{prefix}assets/JN86_Logo_Lockup_White_Transparent.png" alt="JN86" class="brand-logo"></a>
  <nav class="nav" aria-label="Main navigation" data-i18n-aria="nav_label">{nav}</nav>
  <label class="language"><span class="sr-only" data-i18n="language">Language</span><select id="languageSelect" aria-label="Language" data-i18n-aria="language">{options}</select></label>
  <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav"><span></span><span></span><span></span></button>
</div><nav id="mobileNav" class="mobile-nav" aria-label="Mobile navigation" data-i18n-aria="mobile_nav_label">{nav}</nav></header>'''


def app_data():
    source = (ROOT / 'assets/portfolio-v2.js').read_text()
    return json.JSONDecoder().raw_decode(source.split('const portfolioApps = ', 1)[1])[0]


@lru_cache(maxsize=1)
def extended_data():
    return json.loads((ROOT / 'assets/app-pages.json').read_text())


@lru_cache(maxsize=1)
def detail_data():
    return json.loads((ROOT / 'assets/app-details.json').read_text())


def restored_sections(app):
    data = detail_data()
    entry = data['apps'].get(app['id'])
    if not entry:
        return ''
    labels = data['labels']['en']
    safety = entry.get('safety')
    safety_html = f'''<aside class="panel pet-safety" aria-labelledby="screen-safety-title">
<h2 id="screen-safety-title" data-screen-safety-title>{html.escape(safety['title']['en'])}</h2>
<p data-screen-safety-text>{html.escape(safety['text']['en'])}</p></aside>
''' if safety else ''
    sections = []
    for section in entry['sections']:
        items = []
        for item in section['items']:
            units = ('<p class="detail-units"><strong data-content-units-label>' +
                     html.escape(labels['units']) + '</strong> ' +
                     html.escape(', '.join(item['units'])) + '</p>') if item.get('units') else ''
            legacy_anchor = f'<span id="{html.escape(item["legacyAnchor"], quote=True)}" aria-hidden="true"></span>' if item.get('legacyAnchor') else ''
            items.append(f'''<article id="{item['id']}" data-content-item="{item['id']}">
{legacy_anchor}<h3 data-content-item-title>{html.escape(item['title']['en'])}</h3>
<p data-content-item-text>{html.escape(item['text']['en'])}</p>{units}</article>''')
        intro = f'<p data-content-intro>{html.escape(section["intro"]["en"])}</p>' if section.get('intro') else ''
        sections.append(f'''<details class="detail-section" data-content-section="{section['id']}" open>
<summary data-content-section-title>{html.escape(section['title']['en'])}</summary>
{intro}<div class="detail-items">{''.join(items)}</div></details>''')
    return f'''<section class="section"><div class="wrap app-content">
{safety_html}<h2 data-content-heading>{html.escape(labels['heading'])}</h2>{''.join(sections)}</div></section>'''


def holiday_card(app):
    if app['id'] != 'unit-converter':
        return ''
    if not play_url(app):
        raise ValueError('UC holiday notice requires its verified Play listing')
    return '<div class="wrap"><aside class="uc-holiday" id="uc-holiday" hidden data-uc-holiday="detail" aria-labelledby="uc-holiday-title"></aside></div>'


def dedicated_privacy_page(app):
    """Dedicated legal sources stay independent of portfolio lifecycle copy."""
    slug = app['id']
    short, package = DEDICATED_PRIVACY[slug]
    data = json.loads((ROOT / f'assets/privacy-{slug}.json').read_text())
    locales = ['en', 'hu', 'de', 'es', 'fr', 'pt-BR', 'pl', 'it']
    if data['locales'] != locales or set(data['copy']) != set(locales):
        raise ValueError(f'{short} privacy must contain all eight languages')
    required = {'title', 'status', 'updated', 'contentsTitle', 'appIdLabel', 'back', 'contact'}
    for section in data['sections']:
        required.update([section['title'], *section['paragraphs']])
    required.update(link['key'] for link in data['links'])
    for locale, copy in data['copy'].items():
        if set(copy) != required or any(not isinstance(value, str) or not value.strip() for value in copy.values()):
            raise ValueError(f'Incomplete {short} privacy translation: {locale}')
    ids = [section['id'] for section in data['sections']]
    if len(ids) != len(set(ids)) or any(not re.fullmatch(r'[a-z][a-z-]*', value) for value in ids):
        raise ValueError(f'Invalid {short} privacy section IDs')
    copy = data['copy']['en']
    def field(tag, key, attributes=''):
        return f'<{tag} data-p="{key}"{attributes}>{html.escape(copy[key])}</{tag}>'
    contents = '\n'.join('<li>' + field('a', section['title'], f' href="#{section["id"]}"') + '</li>' for section in data['sections'])
    cards = []
    for section in data['sections']:
        section_id = section['id']
        wide = ' policy-card--wide' if section['wide'] else ''
        body = field('h2', section['title'], f' id="{section_id}-title"')
        body += '\n' + '\n'.join(field('p', key) for key in section['paragraphs'])
        if section_id == 'rights':
            body += '\n' + field('p', 'contact') + '\n<p><a href="mailto:jn86apps@outlook.com">jn86apps@outlook.com</a></p>'
        if section_id == 'providers':
            body += '\n<ul>' + ''.join('<li>' + field('a', link['key'], f' href="{html.escape(link["href"], quote=True)}"') + '</li>' for link in data['links']) + '</ul>'
        cards.append(f'<section class="panel policy-card{wide}" id="{section_id}" aria-labelledby="{section_id}-title">\n{body}\n</section>')
    translations = json.dumps(data['copy'], ensure_ascii=False, indent=2).replace('<', '\\u003c')
    name = html.escape(app['name'])
    return f'''<!doctype html>
<!-- Generated by scripts/build-details.py from assets/privacy-{slug}.json. -->
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0B0F14"><meta name="robots" content="index,follow">
<meta name="description" content="{html.escape(copy['status'], quote=True)}">
<link rel="canonical" href="{SITE}/privacy/{slug}.html">
<title>{name} — {html.escape(copy['title'])} — JN86</title>
<link rel="icon" type="image/png" href="../assets/icons/{slug}.png">
<link rel="stylesheet" href="../assets/style.css?v=10">
<link rel="stylesheet" href="../assets/pages.css?v=3">
<link rel="stylesheet" href="../assets/privacy.css?v=1">
<style>.privacy-policy p {{ overflow-wrap: anywhere; }}</style>
</head><body>
{header()}
<main class="privacy-policy">
<section class="page-hero"><div class="wrap">
<img class="app-icon" src="../assets/icons/{slug}.png" width="70" height="70" alt="">
<p class="eyebrow">{name}</p>
{field('h1', 'title', ' id="policy-title"')}
{field('p', 'status', ' class="lead"')}
{field('p', 'updated')}
<p>JN86VI · <a href="mailto:jn86apps@outlook.com">jn86apps@outlook.com</a></p>
<p class="policy-meta">{field('span', 'appIdLabel')} {package}</p>
</div></section>
<div class="policy-content"><div class="wrap">
<nav class="panel policy-toc" aria-labelledby="contents-title">
{field('h2', 'contentsTitle', ' id="contents-title"')}
<ul class="policy-contents">{contents}</ul>
</nav>
<div class="policy-grid">{chr(10).join(cards)}</div>
<div class="hero-actions policy-actions">
{field('a', 'back', f' class="btn secondary" href="../apps/{slug}.html"')}
<a class="btn secondary" data-i18n="nav_privacy" href="../privacy.html">Privacy</a>
</div></div></div>
</main>
<footer><div class="wrap footer"><div><img src="../assets/JN86_Logo_Lockup_White_Transparent.png" alt="JN86" class="footer-logo"><p>Fast. Simple. Reliable.</p></div><p>© <span id="year"></span> JN86 · <span data-i18n="developer">Developer: JN86VI</span></p></div></footer>
<script>const T = {translations};</script>
<script src="../assets/site.js?v=8"></script>
<script>
(() => {{
  function renderPolicy(lang) {{
    const copy = T[lang];
    if (!copy) throw new Error(`Missing {short} privacy translation: ${{lang}}`);
    document.querySelectorAll('[data-p]').forEach(element => {{
      const value = copy[element.dataset.p];
      if (!value) throw new Error(`Missing {short} privacy field: ${{lang}}/${{element.dataset.p}}`);
      element.textContent = value;
    }});
    document.title = `{app["name"]} — ${{copy.title}} — JN86`;
    document.querySelector('meta[name="description"]').content = copy.status;
  }}
  document.addEventListener('jn86-language', event => renderPolicy(event.detail));
  renderPolicy(document.documentElement.lang);
}})();
</script>
<script src="../assets/mobile-menu.js?v=6"></script>
</body></html>
'''


def preliminary_privacy_page(app, entry, data):
    esc = html.escape
    labels = data['preliminaryLabels']['en']
    common = data['labels']['en']
    name = esc(app['name'])
    purpose = esc(entry['copy']['en']['purpose'])
    updated = date.fromisoformat(entry['updated'])
    display_date = f'{updated:%B} {updated.day}, {updated.year}'
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B0F14">
<meta name="description" content="{esc(labels['title'])} — {name}. {purpose}"><link rel="canonical" href="{SITE}/privacy/{app['id']}.html">
<title>{name} — {esc(labels['title'])} — JN86</title><link rel="icon" type="image/png" href="../assets/JN86_Logo_Lockup_White_Transparent.png"><link rel="stylesheet" href="../assets/style.css?v=10"><link rel="stylesheet" href="../assets/pages.css?v=3"></head>
<body data-policy-app="{app['id']}">{header()}
<main><section class="page-hero"><div class="wrap">
<p class="eyebrow" data-policy-name>{name}</p><h1 data-preliminary="title">{esc(labels['title'])}</h1>
<p class="lead" data-preliminary="status">{esc(labels['status'])}</p><p data-detail="purpose">{purpose}</p>
</div></section><section class="section"><div class="wrap">
<p data-preliminary="final">{esc(labels['final'])}</p>
<p><span data-preliminary="updated">{esc(labels['updated'])}</span> · <time datetime="{updated.isoformat()}">{display_date}</time></p>
<p><span data-i18n="developer">Developer: JN86VI</span> · <a href="mailto:jn86apps@outlook.com">jn86apps@outlook.com</a></p>
<div class="hero-actions"><a class="btn secondary" href="../apps/{app['id']}.html" data-detail-label="backDetails">{esc(common['backDetails'])}</a>
<a class="btn secondary" href="../privacy.html" data-i18n="nav_privacy">Privacy</a><a class="btn secondary" href="../contact.html" data-i18n="nav_contact">Contact</a></div>
</div></section></main><footer><div class="wrap footer"><p>© <span id="year"></span> JN86VI</p><p>Fast. Simple. Reliable.</p></div></footer>
<script src="../assets/site.js?v=20261130"></script><script src="../assets/portfolio-v2.js?v=20261130"></script>
<script src="../assets/app-pages-data.js?v=20261130"></script><script src="../assets/app-pages.js?v=20261130"></script>
<script src="../assets/mobile-menu.js?v=6"></script></body></html>
'''


def privacy_page(app):
    if app['id'] in DEDICATED_PRIVACY:
        return dedicated_privacy_page(app)
    data = extended_data()
    entry = data['apps'][app['id']]
    if entry.get('privacyMode') == 'preliminary':
        return preliminary_privacy_page(app, entry, data)
    text = entry['copy']['en']
    labels = data['labels']['en']
    sections = [('dataTitle', 'data'), ('permissionsTitle', 'permissions')]
    body = ''.join(f'<section class="section"><div class="wrap"><h2 data-detail-label="{title}">{html.escape(labels[title])}</h2><p data-detail="{key}">{html.escape(text[key])}</p></div></section>' for title, key in sections)
    for title, key in [('moneyTitle', entry['monetization']), ('externalTitle', 'external'), ('deletionTitle', 'deletion'), ('contactTitle', 'contact')]:
        body += f'<section class="section"><div class="wrap"><h2 data-detail-label="{title}">{html.escape(labels[title])}</h2><p data-policy-shared="{key}">{html.escape(labels[key])}</p></div></section>'
    name = html.escape(app['name'])
    return f'''<!doctype html>
<!-- Generated from the app-specific, eight-language content. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0B0F14"><meta name="description" content="Planned privacy information for {name} by JN86VI."><link rel="canonical" href="{SITE}/privacy/{app['id']}.html"><title>{name} — Privacy — JN86</title><link rel="stylesheet" href="../assets/style.css?v=10"><link rel="stylesheet" href="../assets/pages.css?v=3"></head>
<body data-policy-app="{app['id']}">{header()}<main><section class="page-hero"><div class="wrap"><p class="eyebrow">{name}</p><h1 data-detail-label="policyTitle">{html.escape(labels['policyTitle'])}</h1><p class="lead" data-policy-shared="policyNotice">{html.escape(labels['policyNotice'])}</p><p data-detail-label="updated">{html.escape(labels['updated'])}</p><p>JN86VI · <a href="mailto:jn86apps@outlook.com">jn86apps@outlook.com</a></p></div></section>{body}<section class="section alt"><div class="wrap"><a class="btn secondary" href="../apps/{app['id']}.html" data-detail-label="backDetails">{html.escape(labels['backDetails'])}</a><a class="btn secondary" href="../privacy.html" data-i18n="nav_privacy">Privacy</a></div></section></main>
<footer><div class="wrap footer"><p>© <span id="year"></span> JN86VI</p><p>Fast. Simple. Reliable.</p></div></footer><script src="../assets/site.js?v=8"></script><script src="../assets/portfolio-v2.js?v=5"></script><script src="../assets/app-pages-data.js?v=1"></script><script src="../assets/app-pages.js?v=1"></script><script src="../assets/mobile-menu.js?v=6"></script></body></html>
'''


def screenshot_gallery(app):
    gallery = app.get('gallery')
    if not gallery:
        return ''
    copy = gallery['copy']['en']
    figures = []
    for image, slide in zip(gallery['images'], copy['slides'], strict=True):
        url = '../' + html.escape(image, quote=True)
        alt = html.escape(slide['alt'], quote=True)
        caption = html.escape(slide['caption'])
        figures.append(f'''<figure>
      <a href="{url}"><img src="{url}" alt="{alt}" width="1080" height="1920" loading="lazy" decoding="async"></a>
      <figcaption>{caption}</figcaption>
    </figure>''')
    return f'''
  <section class="section" data-app-gallery aria-labelledby="app-gallery-title"><div class="wrap app-gallery">
    <h2 id="app-gallery-title">{html.escape(copy['title'])}</h2>
    <p class="lead">{html.escape(copy['note'])}</p>
    <div class="app-gallery-grid">{''.join(figures)}</div>
  </div></section>'''


def page(app):
    revision = {'mini-games': '?v=20261124-2', 'age-date-toolkit': '?v=20261127'}.get(app['id'], '?v=20261121')
    if extended_data()['apps'][app['id']].get('privacyMode') == 'preliminary':
        revision = '?v=20261130'
    detail_style = f'<link rel="stylesheet" href="../assets/app-details.css{revision}">'
    detail_scripts = ''
    if app['id'] in detail_data()['apps']:
        detail_scripts = '<script src="../assets/app-details-data.js"></script>\n<script src="../assets/app-details.js"></script>'
    if app['id'] == 'unit-converter':
        detail_style += '\n  <link rel="stylesheet" href="../assets/uc-holiday.css">'
        detail_scripts += '\n<script src="../assets/uc-holiday.js?v=20261121"></script>'
    esc = html.escape
    name = esc(app['name'])
    copy = app['copy']['en']
    description = esc(copy['summary'], quote=True)
    url = f"{SITE}/apps/{app['id']}.html"
    image = app['icon'] or 'assets/JN86_Logo_Lockup_White_Transparent.png'
    icon = f'<img class="detail-icon" src="../{app["icon"]}" width="150" height="150" alt="">' if app['icon'] else ''
    status = {'soon': 'Coming soon', 'creating': 'In the works', 'released': 'Available'}[app['status']]
    stage = 'Planned' if app['productStage'] == 'planned' else 'In development'
    hide_development = app.get('showDevelopmentStatus') is False
    if hide_development:
        status = stage = ''
    overview = ''
    if 'overview' in copy:
        features = ''.join(f'<li>{esc(text)}</li>' for text in copy['features'])
        overview = f'''<section class="section"><div class="wrap split">
    <div><h2 data-i18n="purpose_title">What it’s for</h2><p data-app-overview>{esc(copy['overview'])}</p></div>
    <div class="panel"><h3 data-i18n="features_title">Main features</h3><ul class="feature-list" data-app-features>{features}</ul></div>
  </div></section>'''
    availability = {'soon': 'Coming soon. This app is not yet available to download.',
                    'creating': 'This app is being created. The features described here are planned; it is not yet available to download.',
                    'released': 'This app has been publicly released.'}[app['status']]
    if app['status'] == 'soon' and extended_data()['apps'][app['id']].get('closedTesting'):
        availability = extended_data()['labels']['en']['soon']
    if hide_development:
        availability = ''
    url_to_play = play_url(app)
    play = f'<a class="btn primary play-link" href="{esc(url_to_play, quote=True)}" aria-label="View on Google Play: {name}">View on Google Play</a>' if url_to_play else ''
    related = f'<a class="btn secondary" href="../privacy/{app["id"]}.html" data-i18n="nav_privacy">Privacy</a>'
    if app['id'] in ['unit-converter', 'ott-e']:
        related += f'''<a class="btn secondary" href="../help/{app['id']}.html" data-i18n="app_help">App help</a>'''
    sections = ''.join(f'  {part}\n' for part in (overview, holiday_card(app), restored_sections(app)) if part)
    return f'''<!doctype html>
<!-- Generated by scripts/build-details.py from assets/portfolio-v2.js. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0B0F14">
  <meta name="robots" content="index,follow">
  <meta name="description" content="{description}">
  <link rel="canonical" href="{url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{name} — App details — JN86">
  <meta property="og:description" content="{description}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}/{image}">
  <meta name="twitter:card" content="summary_large_image">
  <title>{name} — App details — JN86</title>
  <link rel="icon" type="image/png" href="../assets/JN86_Logo_Lockup_White_Transparent.png">
  <link rel="stylesheet" href="../assets/style.css?v=10">
  <link rel="stylesheet" href="../assets/pages.css?v=3">
  {detail_style}
</head>
<body data-app="{app['id']}">
{header()}
<main>
  <section class="detail-hero"><div class="wrap detail-grid{' without-icon' if not icon else ''}">{icon}<div>
    <p class="eyebrow" data-i18n="detail_title">App details</p>
    <h1>{name}</h1>
    <p class="lead" data-app-summary>{esc(copy['summary'])}</p>
    <div class="detail-meta"><span class="badge {app['status']}" data-app-status{' hidden' if hide_development else ''}>{status}</span><span class="badge neutral" data-app-stage{' hidden' if app['status'] == 'released' or hide_development else ''}>{stage}</span><span class="badge neutral">Android</span></div>
  </div></div></section>
{sections}  <section class="section alt"><div class="wrap">
    <h2 data-i18n="availability_title"{' hidden' if hide_development else ''}>Availability</h2>
    <p class="lead" data-app-availability{' hidden' if hide_development else ''}>{availability}</p>
    <div class="hero-actions"><a class="btn secondary" href="../apps.html" data-i18n="back_apps">← Back to apps</a>{related}<span data-app-play>{play}</span></div>
  </div></section>{screenshot_gallery(app)}
</main>
<footer><div class="wrap footer"><div><img src="../assets/JN86_Logo_Lockup_White_Transparent.png" alt="JN86" class="footer-logo"><p>Fast. Simple. Reliable.</p></div><p>© <span id="year"></span> JN86 · <span data-i18n="developer">Developer: JN86VI</span></p></div></footer>
<script src="../assets/site.js"></script>
<script src="../assets/portfolio-v2.js{revision}"></script>
<script src="../assets/mobile-menu.js?v=6"></script>
<script src="../assets/app-pages-data.js{revision}"></script>
<script src="../assets/app-detail.js"></script>
{detail_scripts}
</body>
</html>
'''


def catalog_card(app):
    esc = html.escape
    name = esc(app['name'])
    image = f'<img class="app-icon" src="{app["icon"]}" width="70" height="70" alt="">' if app['icon'] else ''
    status = app['status']
    label = {'released': 'Available', 'soon': 'Coming soon', 'creating': 'In the works'}[status]
    stage_name = 'Planned' if app['productStage'] == 'planned' else 'In development'
    stage = f'<span class="badge neutral" data-app-stage>{stage_name}</span>' if status != 'released' else ''
    featured = ' featured' if status == 'soon' else ''
    url = play_url(app)
    play = f'<a class="btn secondary play-link" href="{esc(url, quote=True)}" aria-label="View on Google Play: {name}">View on Google Play</a>' if url else ''
    return f'''<article class="app-card{featured}" data-app="{app['id']}">{image}<span class="badge {status}">{label}</span>{stage}<h2>{name}</h2><p>{esc(app['copy']['en']['summary'])}</p><a class="more" href="apps/{app['id']}.html" aria-label="Details: {name}">Details →</a>{play}</article>'''


def released_page(apps):
    cards = [catalog_card(app) for app in apps if app['status'] == 'released']
    return f'''<!doctype html>
<!-- Generated by scripts/build-details.py from the shared portfolio data. -->
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0B0F14"><meta name="robots" content="index,follow">
  <meta name="description" content="JN86 apps that have been publicly released.">
  <link rel="canonical" href="{SITE}/released.html">
  <meta property="og:type" content="website"><meta property="og:title" content="Available apps — JN86">
  <meta property="og:description" content="JN86 apps that have been publicly released.">
  <meta property="og:url" content="{SITE}/released.html"><meta property="og:image" content="{SITE}/assets/JN86_Logo_Lockup_White_Transparent.png">
  <meta name="twitter:card" content="summary_large_image"><title>Available apps — JN86</title>
  <link rel="icon" type="image/png" href="assets/JN86_Logo_Lockup_White_Transparent.png">
  <link rel="stylesheet" href="assets/style.css?v=10"><link rel="stylesheet" href="assets/pages.css?v=3">
</head>
<body data-catalog="released">
{header('')}
<main>
  <section class="page-hero"><div class="wrap"><p class="eyebrow">JN86</p><h1 data-i18n="released_apps">Available apps</h1><p class="lead" data-i18n="released_intro">JN86 apps that have been publicly released.</p></div></section>
  <section class="section apps-section"><div class="wrap">
    <div id="releasedEmpty" class="panel"{' hidden' if cards else ''} aria-live="polite"><p class="lead" data-i18n="released_empty">No JN86 apps have been publicly released yet.</p><a class="btn secondary" href="apps.html" data-i18n="browse_apps">Browse apps</a></div>
    <div id="appGrid" class="app-grid" data-status="released"{'' if cards else ' hidden'}>{''.join(cards)}</div>
  </div></section>
</main>
<footer><div class="wrap footer"><div><img src="assets/JN86_Logo_Lockup_White_Transparent.png" alt="JN86" class="footer-logo"><p>Fast. Simple. Reliable.</p></div><p>© <span id="year"></span> JN86 · <span data-i18n="developer">Developer: JN86VI</span></p></div></footer>
<script src="assets/site.js?v=8"></script><script src="assets/portfolio-v2.js?v=20261127"></script><script src="assets/mobile-menu.js?v=6"></script>
</body>
</html>
'''


def catalog_region(filename, region, content):
    source = (ROOT / filename).read_text()
    start, end = f'<!-- {region}:start -->', f'<!-- {region}:end -->'
    if source.count(start) != 1 or source.count(end) != 1:
        raise ValueError(f'Missing or duplicate {region} markers in {filename}')
    prefix, rest = source.split(start)
    _, suffix = rest.split(end)
    return prefix + start + '\n' + content + '\n' + end + suffix


def active_tests(apps, registry):
    by_id = {app['id']: app for app in apps}
    seen = set()
    for row in registry:
        app_id = row['appId']
        if app_id not in by_id or app_id in seen:
            raise ValueError(f'Unknown or duplicate app in testing registry: {app_id}')
        if type(row['active']) is not bool:
            raise ValueError(f'Testing registry active must be a boolean: {app_id}')
        seen.add(app_id)
        if not row['active']:
            continue
        opt_in = row.get('optInUrl')
        # Match only the Google Play web opt-in route. The owner verifies the track and access.
        match = (re.fullmatch(rf'https://play\.google\.com/apps/testing/({PLAY_PACKAGE})/?', opt_in)
                 if isinstance(opt_in, str) else None)
        if not match:
            continue
        install = row.get('installUrl')
        # Reuse the store URL policy, then verify both URLs refer to the same Play app.
        verified_install = valid_store_url(install) if isinstance(install, str) and not re.search(r'[\s\x00-\x1f\x7f]', install) else None
        if verified_install and parse_qs(urlsplit(verified_install).query)['id'] != [match[1]]:
            verified_install = None
        yield by_id[app_id], opt_in, verified_install


def testing_page(apps, registry, copy):
    esc = html.escape
    labels = copy['en']
    title = esc(labels['title']) + ' — JN86'
    description = esc(labels['description'])
    logo = 'assets/JN86_Logo_Lockup_White_Transparent.png'
    canonical = f'{SITE}/testing.html'

    def label(key):
        return f'data-testing-text="{key}">{esc(labels[key])}'

    def card_link(key, url, style, name):
        aria = esc(f'{labels[key]}: {name}')
        return f'<a class="{style}" href="{esc(url)}" aria-label="{aria}" {label(key)}</a>'

    cards = []
    for app, opt_in, install in active_tests(apps, registry):
        app_id, name = esc(app['id']), esc(app['name'])
        icon = esc(app['icon'])
        details = card_link('details', f'apps/{app_id}.html', 'more', app['name'])
        join = card_link('join', opt_in, 'btn primary', app['name'])
        install_button = card_link('install', install, 'btn secondary', app['name']) if install else ''
        cards.append(f'''<article class="app-card testing-card" data-testing-app="{app_id}">
        <img class="app-icon" src="{icon}" width="70" height="70" alt="">
        <h3>{name}</h3><p data-testing-summary>{esc(app['copy']['en']['summary'])}</p>
        {details}<div class="testing-actions">{join}{install_button}</div>
      </article>''')
    if cards:
        listing = '<div class="app-grid">\n      ' + '\n      '.join(cards) + '\n    </div>'
    else:
        listing = f'<div class="panel testing-empty"><p {label("empty")}</p></div>'
    copy_json = json.dumps(copy, ensure_ascii=False).replace('<', '\\u003c')
    return f'''<!doctype html>
<!-- Generated by scripts/build-details.py from the testing registry and copy. -->
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0B0F14"><meta name="robots" content="index,follow">
  <title>{title}</title><meta name="description" content="{description}">
  <link rel="canonical" href="{canonical}"><link rel="icon" type="image/png" href="{logo}">
  <meta property="og:type" content="website"><meta property="og:title" content="{title}">
  <meta property="og:description" content="{description}"><meta property="og:url" content="{canonical}">
  <meta property="og:image" content="{SITE}/{logo}"><meta property="og:image:alt" content="JN86">
  <meta name="twitter:card" content="summary"><meta name="twitter:title" content="{title}">
  <meta name="twitter:description" content="{description}"><meta name="twitter:image" content="{SITE}/{logo}">
  <link rel="stylesheet" href="assets/style.css?v=10"><link rel="stylesheet" href="assets/pages.css?v=3">
  <link rel="stylesheet" href="assets/testing.css?v=2">
  <noscript><style>
    .site-header .language, .site-header .menu-toggle {{ display: none; }}
    @media (max-width: 920px) {{
      .site-header {{ position: static; }}
      .site-header .mobile-nav {{ display: flex; position: static; flex-wrap: wrap; box-shadow: none; }}
    }}
  </style></noscript>
</head>
<body>
{header('', testing=True)}
<main data-testing-page>
  <section class="page-hero testing-hero"><div class="wrap">
    <h1 {label("title")}</h1>
    <p class="lead" {label("intro")}</p>
    <p class="testing-purpose" {label("purpose")}</p>
  </div></section>
  <section class="testing-section" aria-labelledby="testing-steps"><div class="wrap">
    <h2 id="testing-steps" {label("steps")}</h2>
    <ol class="testing-steps">
      <li><h3 {label("group")}</h3>
        <p {label("groupApproval")}</p><p {label("account")}</p>
        <a class="btn primary" href="{TEST_GROUP}" {label("groupAction")}</a>
        <p class="testing-group-notice">
          <strong {label("groupNoticeTitle")}</strong> <span {label("groupNotice")}</span>
        </p>
      </li>
      <li><h3 {label("choose")}</h3><p {label("chooseText")}</p></li>
      <li><h3 {label("use")}</h3><p {label("useText")}</p></li>
    </ol>
    <p class="testing-note" {label("browser")}</p>
  </div></section>
  <section class="section alt testing-section" aria-labelledby="testing-apps"><div class="wrap">
    <h2 id="testing-apps" {label("apps")}</h2>
    {listing}
  </div></section>
  <section class="testing-section testing-contact" aria-labelledby="testing-contact"><div class="wrap">
    <h2 id="testing-contact" {label("contact")}</h2>
    <p><span {label("contactText")}</span><br>
      <a class="text-link" href="mailto:jn86apps@outlook.com">jn86apps@outlook.com</a>
    </p>
    <p {label("privacyText")}</p>
    <a class="btn secondary" href="privacy.html" {label("privacy")}</a>
  </div></section>
</main>
<footer><div class="wrap footer"><div><img src="{logo}" alt="JN86" class="footer-logo"><p>Fast. Simple. Reliable.</p></div><p>© <span id="year"></span> JN86 · <span data-i18n="developer">Developer: JN86VI</span></p></div></footer>
<script type="application/json" id="testingCopy">{copy_json}</script>
<script src="assets/site.js?v=8"></script><script src="assets/portfolio-v2.js?v=20261127"></script><script src="assets/mobile-menu.js?v=7"></script><script src="assets/testing.js?v=1"></script>
</body>
</html>
'''


def add_testing_navigation(source, prefix):
    def update(match):
        nav = match[0]
        if 'data-testing-nav' in nav:
            return nav
        apps_link = re.search(r'<a\b[^>]*href="[^"]*(?:apps\.html|#apps)"[^>]*>.*?</a>', nav, re.DOTALL)
        position = apps_link.end() if apps_link else nav.index('>') + 1
        return nav[:position] + testing_nav_link(prefix) + nav[position:]

    source = re.sub(r'<nav\b[^>]*class="(?:nav|mobile-nav)"[^>]*>.*?</nav>', update, source, flags=re.DOTALL)
    source = re.sub(r'(src="(?:\.\./)?assets/mobile-menu\.js)\?v=\d+"', r'\1?v=7"', source)
    return re.sub(r'(href="(?:\.\./)?assets/style\.css)\?v=\d+"', r'\1?v=12"', source)


def privacy_catalog(apps, labels):
    esc = html.escape
    cards = []
    for app in apps:
        cards.append(f'<div class="panel"><h3>{esc(app["name"])}</h3><a class="btn secondary" href="privacy/{app["id"]}.html" data-privacy="openPolicy">{esc(labels["openPolicy"])}</a></div>')
    intro = f'<p data-privacy="catalogIntro">{esc(labels["catalogIntro"])}</p></div></div>'
    return catalog_region('privacy.html', 'privacy-catalog', intro + '<div class="app-grid">\n' + '\n'.join(cards) + '\n</div>')


def version_public_scripts(pages):
    versions = {}
    for name in CACHE_VERSIONED_JS:
        path = ROOT / 'assets' / name
        content = pages[path].encode('utf-8') if path in pages else path.read_bytes()
        versions[name] = sha256(content).hexdigest()[:12]
    filenames = '|'.join(map(re.escape, versions))
    pattern = re.compile(r'(<script\s+src="(?:\.\./)?assets/(' + filenames + r'))(?:\?v=[^"\s]+)?(?=")')
    html_paths = {path for path in pages if path.suffix == '.html'}
    for folder in ('', 'apps', 'privacy', 'help'):
        html_paths.update((ROOT / folder).glob('*.html'))
    for path in sorted(html_paths):
        source = pages[path] if path in pages else path.read_text()
        prefix = '' if path.parent == ROOT else '../'
        versioned = add_testing_navigation(source, prefix)
        versioned = pattern.sub(lambda match: f'{match[1]}?v={versions[match[2]]}', versioned)
        if versioned != source:
            pages[path] = versioned


def validate_public_copy(apps, details, pages):
    """Check publishable source records before writing any HTML or JS."""
    if set(details) != {'apps', 'labels', 'locales'} or set(pages) != {'apps', 'labels', 'locales', 'preliminaryLabels'}:
        raise ValueError('Unexpected public content collection')
    ids = {app['id'] for app in apps}
    released = {app['id'] for app in apps if app['status'] == 'released'}
    if set(details['apps']) - released:
        raise ValueError('Detailed descriptions require a public production release')
    if set(pages['apps']) != ids or tuple(details['locales']) != LOCALES or tuple(pages['locales']) != LOCALES:
        raise ValueError('Incomplete portfolio or language coverage')
    short_fields = {'id', 'name', 'names', 'icon', 'status', 'productStage', 'copy', 'playUrl', 'showDevelopmentStatus'}
    policy_fields = {'planned', 'closedTesting', 'privacyMode', 'updated', 'monetization', 'copy'}
    for app in apps:
        slug = app['id']
        public = slug in released
        if not public and set(app) - short_fields:
            raise ValueError(f'Unexpected pre-release portfolio field: {slug}')
        if set(app['copy']) != set(LOCALES):
            raise ValueError(f'Missing portfolio language: {slug}')
        expanded = public and 'overview' in app['copy']['en']
        for lang, copy in app['copy'].items():
            fields = {'summary', 'overview', 'features'} if expanded else {'summary'}
            if set(copy) != fields or not isinstance(copy['summary'], str) or not copy['summary'].strip():
                raise ValueError(f'Unexpected marketing copy: {slug}/{lang}')
            if not public and (len(copy['summary'].splitlines()) != 1 or re.search(r'<[!/?a-zA-Z]', copy['summary'])):
                raise ValueError(f'Pre-release summary must be plain prose: {slug}/{lang}')
            if expanded and (not isinstance(copy['overview'], str) or not copy['overview'].strip() or
                             not isinstance(copy['features'], list) or not copy['features'] or
                             not all(isinstance(v, str) and v.strip() for v in copy['features'])):
                raise ValueError(f'Incomplete overview: {slug}/{lang}')
        policy = pages['apps'][slug]
        if set(policy) - policy_fields:
            raise ValueError(f'Unexpected policy field: {slug}')
        if slug in DEDICATED_PRIVACY or slug in ('unit-converter', 'ott-e', 'fraction-calculator'):
            if 'copy' in policy:
                raise ValueError(f'Use the dedicated privacy source: {slug}')
            continue
        preliminary = policy.get('privacyMode') == 'preliminary'
        fields = {'purpose'} if preliminary else {'data', 'permissions'}
        if set(policy['copy']) != set(LOCALES):
            raise ValueError(f'Missing privacy language: {slug}')
        for lang, copy in policy['copy'].items():
            if set(copy) != fields or not all(isinstance(v, str) and v.strip() for v in copy.values()):
                raise ValueError(f'Unexpected privacy copy: {slug}/{lang}')
            if preliminary and not public and copy['purpose'] != app['copy'][lang]['summary']:
                raise ValueError(f'Preliminary purpose must match the public summary: {slug}/{lang}')


def outputs():
    apps = app_data()
    validate_public_copy(apps, detail_data(), extended_data())
    pages = {ROOT / f"apps/{app['id']}.html": page(app) for app in apps}
    data = extended_data()
    pages[ROOT / 'privacy.html'] = privacy_catalog(apps, data['labels']['en'])
    pages[ROOT / 'apps.html'] = catalog_region('apps.html', 'app-cards', '\n'.join(map(catalog_card, apps)))
    counts = {status: sum(app['status'] == status for app in apps) for status in ('soon', 'released', 'creating')}
    counts['all'] = len(apps)
    index = ROOT / 'index.html'
    pages[index] = re.sub(r'(data-app-count="(\w+)">)\d+(?=<)', lambda m: m[1] + str(counts[m[2]]), index.read_text())
    pages[ROOT / 'assets/app-pages-data.js'] = '// Generated from app-pages.json.\nconst appPages = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'
    pages[ROOT / 'assets/app-details-data.js'] = '// Generated from app-details.json.\nconst appDetails = ' + json.dumps(detail_data(), ensure_ascii=False, indent=2) + ';\n'
    for app in apps:
        # These privacy policies are maintained separately from the planned-app template.
        if app['id'] in data['apps'] and app['id'] not in ['unit-converter', 'ott-e', 'fraction-calculator']:
            pages[ROOT / f"privacy/{app['id']}.html"] = privacy_page(app)
    pages[ROOT / 'released.html'] = released_page(apps)
    registry = json.loads((ROOT / 'assets/testing-apps.json').read_text())
    testing_copy = json.loads((ROOT / 'assets/testing-copy.json').read_text())
    pages[ROOT / 'testing.html'] = testing_page(apps, registry, testing_copy)
    namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9'
    ET.register_namespace('', namespace)
    sitemap = ET.fromstring((ROOT / 'sitemap.xml').read_text())
    existing = {el.text for el in sitemap.findall(f'{{{namespace}}}url/{{{namespace}}}loc')}
    for url in [f'{SITE}/released.html', f'{SITE}/testing.html', *[f"{SITE}/apps/{app['id']}.html" for app in apps], *[f"{SITE}/privacy/{app['id']}.html" for app in apps if app['id'] in data['apps']]]:
        if url not in existing:
            entry = ET.SubElement(sitemap, f'{{{namespace}}}url')
            ET.SubElement(entry, f'{{{namespace}}}loc').text = url
    ET.indent(sitemap, space='  ')
    pages[ROOT / 'sitemap.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(sitemap, encoding='unicode') + '\n'
    version_public_scripts(pages)
    return pages


if __name__ == '__main__':
    import sys
    generated = outputs()
    if '--app' in sys.argv:
        app_id = sys.argv[sys.argv.index('--app') + 1]
        if app_id not in {app['id'] for app in app_data()}:
            raise SystemExit('Unknown app: ' + app_id)
        # Shared copy also appears in lists, metadata, testing cards and cached scripts.
        # An app-only privacy edit can stay scoped when those shared outputs are current.
        shared = [ROOT / 'apps.html', ROOT / 'assets/app-pages-data.js', ROOT / 'assets/app-details-data.js']
        if all(path.exists() and path.read_text() == generated[path] for path in shared):
            generated = {p: t for p, t in generated.items() if p.stem == app_id}
    if '--check' in sys.argv:
        stale = [str(path.relative_to(ROOT)) for path, text in generated.items() if not path.exists() or path.read_text() != text]
        if stale:
            raise SystemExit('Stale generated pages: ' + ', '.join(stale))
        count = sum(path.parent == ROOT / 'apps' for path in generated)
        print(f'PASS: {count} detail pages and their generated files match the template/data')
    else:
        for path, text in generated.items():
            if not path.exists() or path.read_text() != text:
                path.write_text(text)
        count = sum(path.parent == ROOT / 'apps' for path in generated)
        print(f'Generated {count} detail pages and {len(generated) - count} related files')
