"""Acceptance snapshot for the 42-app publication, including destructive-input controls in memory."""
from collections import Counter
from copy import deepcopy
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import runpy
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
LANGS = ('en', 'hu', 'de', 'es', 'fr', 'pt-BR', 'pl', 'it')
SITE = 'https://jn86vi.github.io/'
FIXTURE = json.loads((ROOT / 'tests/fixtures/web-42.json').read_text())
PRELIMINARY = ('preliminary', 'előzetes', 'vorläufig', 'preliminar', 'préliminair', 'preliminar', 'wstępne', 'preliminar')
INTERNAL = re.compile(r'\b(?:V[12](?:\.\d+)?|AppSpec|Pinout|Easter\s*Egg|AdMob|IARC|UMP|(?:G|H|N|UJ)\d{2})\b|(?:[$€£]\s*\d|\d\s*(?:USD|EUR|HUF)\b)', re.I)
BANNER = re.compile(r'banner|bannière|reklámsáv|baner|szalaghirdetés|Werbebanner|AdMob|\bUMP\b', re.I)


def digest(value):
    return sha256(json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


class Invalid(ValueError):
    def __init__(self, key, context):
        super().__init__(f'{key}: {context}')
        self.key = key


def require(condition, key, context):
    if not condition:
        raise Invalid(key, context)


class Document(HTMLParser):
    """Collect actual anchor targets, text and descriptive metadata from static pages."""
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.text = []
        self.metadata = []
        self.skip = None
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag in ('script', 'style'):
            self.skip = tag
        if tag == 'a':
            self.links.append(values.get('href'))
        if tag == 'meta' and (values.get('name') == 'description' or values.get('property') in ('og:title', 'og:description')):
            self.metadata.append(values['content'])

    def handle_endtag(self, tag):
        if tag == self.skip:
            self.skip = None

    def handle_data(self, data):
        if not self.skip:
            self.text.append(data)


def load_state():
    def asset(name):
        return json.loads((ROOT / f'assets/{name}.json').read_text())
    source = (ROOT / 'assets/portfolio-v2.js').read_text().split('const portfolioApps = ', 1)[1]
    records = json.JSONDecoder().raw_decode(source)[0]
    paths = set(FIXTURE['protectedFiles'])
    paths.update(r['web_asset'] for r in asset('icon-inventory')['apps'])
    return dict(records=records, details=asset('app-details')['apps'], pages=asset('app-pages'),
                icons=asset('icon-inventory')['apps'],
                hashes={p: protected_digest(p) for p in paths if (ROOT/p).is_file()},
                html={f'{folder}/{p.name}': p.read_text() for folder in ('apps', 'privacy') for p in (ROOT/folder).glob('*.html')},
                privacyCatalog=Document((ROOT/'privacy.html').read_text()).links,
                appCatalog=Document((ROOT/'apps.html').read_text()).links,
                sitemap=[e.text for e in ET.parse(ROOT/'sitemap.xml').iterfind('.//{*}loc')])


def protected_digest(path):
    content = (ROOT / path).read_bytes()
    if path.endswith('.html'):
        # Compare byte-for-byte after removing the approved shared menu addition.
        def strip_testing_link(match):
            return re.sub(rb'<a href="(?:\.\./)?testing\.html" data-testing-nav>Testing</a>', b'', match[0])

        content = re.sub(rb'<nav\b[^>]*class="(?:nav|mobile-nav)"[^>]*>.*?</nav>', strip_testing_link, content, flags=re.DOTALL)
        old_version = b'2' if path == 'privacy/ott-e.html' else b'6'
        content = re.sub(rb'(src="(?:\.\./)?assets/mobile-menu\.js\?v=)7(")',
                         lambda match: match[1] + old_version + match[2], content)
        old_style = {'privacy/ott-e.html': b'4', 'index.html': b'11'}.get(path, b'10')
        content = re.sub(rb'(href="(?:\.\./)?assets/style\.css\?v=)12(")',
                         lambda match: match[1] + old_style + match[2], content)
    return sha256(content).hexdigest()


def validate(state):
    records, details, pages = state['records'], state['details'], state['pages']
    old = FIXTURE['legacyIds']
    additions = FIXTURE['apps']
    ids = [a['id'] for a in records]
    require(len(ids) == len(set(ids)), 'duplicate-slug', ids)
    require(ids == old + [r['slug'] for r in additions], 'catalog', ids)
    expected_files = {f'{folder}/{slug}.html' for folder in ('apps', 'privacy') for slug in ids}
    require(set(state['html']) == expected_files, 'route-set', set(state['html']) ^ expected_files)
    require(set(pages['apps']) == set(ids), 'coverage', 'privacy sources')
    released = {app['id'] for app in records if app['status'] == 'released'}
    require(set(details) <= released, 'pre-release-details', 'detail sources')
    for app in records:
        if app['id'] in released:
            continue
        require(set(app['copy']) == set(LANGS), 'languages', app['id'])
        for lang, copy in app['copy'].items():
            require(set(copy) == {'summary'}, 'pre-release-fields', (app['id'], lang))
            require(bool(copy['summary'].strip()) and not INTERNAL.search(copy['summary']), 'public-copy', (app['id'], lang))
        source = state['html'][f"apps/{app['id']}.html"]
        require(not any(marker in source for marker in ('data-app-overview', 'data-app-features', 'data-content-item', 'app-details-data.js')),
                'pre-release-html', app['id'])
    require([i['app_id'] for i in state['icons']] == ids, 'icon-inventory', 'catalog order')
    for role, value in [('records', records[:len(old)]), ('details', {i: details[i] for i in old if i in details}),
                        ('pages', {i: pages['apps'][i] for i in old}), ('icons', state['icons'][:len(old)])]:
        require(digest(value) == FIXTURE['legacyDigests'][role], 'legacy-' + role, role)
    for path, expected in FIXTURE['protectedFiles'].items():
        require(state['hashes'].get(path) == expected, 'legacy-file', path)
    urls = [*FIXTURE['legacySitemapUrls'], SITE + 'testing.html']
    by_id = {a['id']: a for a in records}
    icon_by_id = {icon['app_id']: icon for icon in state['icons']}
    summaries = set()
    for row in additions:
        slug = row['slug']
        app, entry, icon = by_id[slug], pages['apps'][slug], icon_by_id[slug]
        require(app['status'] == 'creating' and app['productStage'] == 'planned' and entry['planned'], 'status', slug)
        require(app.get('playUrl') is None, 'planned-play', slug)
        require(app['name'] == row['names']['en'], 'names', slug)
        require(entry.get('privacyMode') == 'preliminary' and entry.get('updated') == '2026-11-30', 'preliminary-mode', slug)
        require(set(app['copy']) == set(entry['copy']) == set(LANGS), 'languages', slug)
        icon_path = app['icon'].split('?')[0]
        require(icon_path == icon['web_asset'] == f'assets/icons/{slug}.png' and icon['canonical_source'] == row['source_icon'], 'icon-path', slug)
        require(state['hashes'].get(icon_path) == icon['sha256'] == row['sha256'], 'icon-bytes', slug)
        for lang, marker in zip(LANGS, PRELIMINARY):
            copy = app['copy'][lang]
            notice = pages['preliminaryLabels'][lang]
            require(marker in notice['title'].lower() and 'sdk' in notice['final'].lower(), 'preliminary-wording', (slug, lang))
            require(entry['copy'][lang] == {'purpose': copy['summary']}, 'privacy-purpose', (slug, lang))
            require(copy['summary'] not in summaries, 'duplicate-summary', (slug,lang))
            summaries.add(copy['summary'])
            require(not copy['summary'].rstrip().endswith(('…','...')), 'complete-copy', (slug,lang))
            require(not INTERNAL.search(' '.join(notice.values())), 'public-copy', (slug,lang))
        for folder, catalog in [('apps','appCatalog'), ('privacy','privacyCatalog')]:
            route = f'{folder}/{slug}.html'
            urls.append(SITE + route)
            require(state[catalog].count(route) == 1, 'catalog-link', route)
            doc = Document(state['html'][route])
            text = ' '.join(doc.text + doc.metadata)
            require(app['name'] in text and not INTERNAL.search(text), 'public-html', route)
            require(not any('play.google.com' in (link or '') for link in doc.links), 'planned-html-play', route)
            if folder == 'privacy':
                require(all(t in text for t in (pages['preliminaryLabels']['en']['title'], pages['preliminaryLabels']['en']['status'], pages['preliminaryLabels']['en']['final'], app['copy']['en']['summary'])), 'policy-html', route)
                require('data-policy-shared=' not in state['html'][route] and not BANNER.search(text), 'inherited-policy', route)
                require(all(t in doc.links for t in ('mailto:jn86apps@outlook.com','../contact.html',f'../apps/{slug}.html','../privacy.html')), 'privacy-links', route)
    require(len(set(i['sha256'] for i in state['icons'])) == 42, 'unique-icons', '42 independent artwork files')
    require(Counter(state['sitemap']) == Counter(urls), 'sitemap', 'original URLs, portfolio additions and testing')


def negative_controls(state):
    slug = FIXTURE['apps'][0]['slug']
    target = next(a for a in state['records'] if a['id'] == slug)
    first = state['records'].index(target)
    old_icon = state['icons'][0]['web_asset']
    new_icon = state['icons'][first]['web_asset']
    cases = [
        ('missing app','catalog', lambda s: s['records'].pop()),
        ('duplicate slug','duplicate-slug', lambda s: s['records'].append(s['records'][-1])),
        ('missing language','languages', lambda s: s['records'][first]['copy'].pop('pl')),
        ('missing privacy language','languages', lambda s: s['pages']['apps'][slug]['copy'].pop('fr')),
        ('missing icon','icon-bytes', lambda s: s['hashes'].pop(new_icon)),
        ('foreign icon','icon-bytes', lambda s: s['hashes'].update({new_icon:s['hashes'][old_icon]})),
        ('missing privacy page','route-set', lambda s: s['html'].pop(f'privacy/{slug}.html')),
        ('missing privacy link','catalog-link', lambda s: s['privacyCatalog'].remove(f'privacy/{slug}.html')),
        ('wrong status','status', lambda s: s['records'][first].update(status='soon')),
        ('planned Play URL','planned-play', lambda s: s['records'][first].update(playUrl='https://play.google.com/store/apps/details?id=example.app')),
        ('pre-release detail record','pre-release-details', lambda s: s['details'].update({slug:{'sections':[]}})),
        ('pre-release feature list','pre-release-fields', lambda s: s['records'][first]['copy']['it'].update(features=['Example'])),
        ('hidden feature markup','pre-release-html', lambda s: s['html'].update({f'apps/{slug}.html':s['html'][f'apps/{slug}.html']+'<!-- data-content-item -->'})),
        ('final policy mode','preliminary-mode', lambda s: s['pages']['apps'][slug].update(privacyMode='final')),
        ('final policy wording','preliminary-wording', lambda s: s['pages']['preliminaryLabels']['en'].update(title='Final privacy policy')),
        ('old app edited','legacy-records', lambda s: s['records'][0].update(name='Changed title')),
        ('old icon replaced','legacy-file', lambda s: s['hashes'].update({old_icon:s['hashes'][new_icon]})),
        ('duplicate sitemap URL','sitemap', lambda s: s['sitemap'].append(SITE+f'privacy/{slug}.html')),
        ('missing sitemap URL','sitemap', lambda s: s['sitemap'].remove(SITE+f'apps/{slug}.html')),
        ('missing testing sitemap URL','sitemap', lambda s: s['sitemap'].remove(SITE+'testing.html')),
    ]
    for name, key, mutate in cases:
        damaged = deepcopy(state)
        mutate(damaged)
        try:
            validate(damaged)
        except Invalid as error:
            if error.key != key:
                raise AssertionError((name, key, error)) from error
        else:
            raise AssertionError(f'Undetected: {name}')
    return [name for name, _, _ in cases]


def generator_controls():
    generator = runpy.run_path(str(ROOT / 'scripts/build-details.py'))
    records = generator['app_data']()
    details = generator['detail_data']()
    pages = generator['extended_data']()
    index = next(i for i, app in enumerate(records) if app['status'] == 'creating')
    slug = records[index]['id']
    cases = {
        'stored details': lambda a, d, p: d['apps'].update({slug: {'sections': []}}),
        'unpublished gallery': lambda a, d, p: a[index].update(gallery={}),
        'extra translation field': lambda a, d, p: a[index]['copy']['it'].update(overview='Example'),
        'embedded markup': lambda a, d, p: a[index]['copy']['hu'].update(summary='<details>Example</details>'),
        'list in summary': lambda a, d, p: a[index]['copy']['en'].update(summary='Example\n- One\n- Two'),
        'unused privacy copy': lambda a, d, p: p['apps'][slug]['copy']['de'].update(workflow='Example'),
    }
    for label, change in cases.items():
        inputs = deepcopy((records, details, pages))
        change(*inputs)
        try:
            generator['validate_public_copy'](*inputs)
        except ValueError:
            continue
        raise AssertionError(f'Generator accepted {label}')
    records[index]['status'] = 'released'
    generator['validate_public_copy'](records, details, pages)
    promoted = generator['page'](records[index])
    assert 'data-app-summary' in promoted
    assert not any(token in promoted for token in ('data-content-item', 'data-app-overview', 'app-details-data.js'))
    return [*cases, 'promotion with summary only']


if __name__ == '__main__':
    snapshot = load_state()
    validate(snapshot)
    controls = negative_controls(snapshot)
    print(json.dumps(dict(apps=42, preliminaryLanguages=136, protectedFiles=len(FIXTURE['protectedFiles']),
                          negativeControls=controls, generatorControls=generator_controls(), result='PASS'), ensure_ascii=False))
