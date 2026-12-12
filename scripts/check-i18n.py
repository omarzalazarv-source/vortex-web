"""Read-only smoke check: python scripts/check-i18n.py http://localhost:3010"""
import sys
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser

BASE = sys.argv[1].rstrip('/')
ORIGIN = 'https://www.vortexdynamics.es'
LOCALES = ('es', 'en', 'pt', 'fr', 'lt')
PATHS = ('', '/vortex-document-management', '/vortex-pos', '/vortex-projects', '/vortex-payroll', '/soluciones-vortex', '/vortex-ai-operations', '/reservar', '/sobre-vortex', '/servicios', '/business-central', '/migracion-nav-business-central', '/crm', '/noticias', '/microsoft-365', '/power-platform', '/power-bi-fabric', '/copilot-inteligencia-artificial', '/azure-seguridad')

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.lang = None; self.links = []; self.hrefs = []; self.forms = []; self.inputs = []; self.ids = set()
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html': self.lang = attrs.get('lang')
        if tag == 'link': self.links.append(attrs)
        if tag == 'a': self.hrefs.append(attrs.get('href', ''))
        if tag == 'form': self.forms.append(attrs)
        if tag == 'input': self.inputs.append(attrs)
        if 'id' in attrs: self.ids.add(attrs['id'])

def route(locale, path):
    return ('' if locale == 'es' else '/' + locale) + path or '/'

def check(item):
    locale, path = item
    target = route(locale, path)
    with urllib.request.urlopen(BASE + target, timeout=40) as response:
        assert response.status == 200, target
        assert response.headers.get('Content-Language') == locale, target
        html = response.read().decode()
    page = Page(); page.feed(html)
    assert page.lang == locale, (target, page.lang)
    canonicals = [link['href'] for link in page.links if link.get('rel') == 'canonical']
    assert [url.rstrip('/') for url in canonicals] == [(ORIGIN + target).rstrip('/')], (target, canonicals)
    alternates = {link.get('hreflang'): link.get('href') for link in page.links if link.get('rel') == 'alternate' and link.get('hreflang')}
    for language in LOCALES:
        assert alternates.get(language, '').rstrip('/') == (ORIGIN + route(language, path)).rstrip('/'), (target, language, alternates)
        assert route(language, path) in page.hrefs, (target, 'language switch', language)
    if locale == 'lt':
        assert 'Lietuvių' in html and 'Pereiti prie turinio' in html, target
        assert 'lt_LT' in html and 'Registruotis konsultacijai' in html, target
        assert page.forms and 'Darbo el. paštas' in html, target
    if page.forms:
        assert any(x.get('name') == 'language' and x.get('value') == locale for x in page.inputs), target
        assert page.forms[0]['action'] == 'https://formspree.io/f/xdabgonv', target
    if locale != 'es':
        # All internal navigation except language alternatives must stay in the locale.
        alternate_paths = {route(language, path) for language in LOCALES}
        for href in page.hrefs:
            if href.startswith('/') and href not in alternate_paths:
                assert href == '/' + locale or href.startswith('/' + locale + '/'), (target, href)
    if path == '/soluciones-vortex':
        assert {'document-management', 'pos', 'payroll', 'projects'}.issubset(page.ids), target
    assert not any('wa.me' in href or 'api.whatsapp' in href for href in page.hrefs), target
    if path.startswith('/vortex-') and path != '/vortex-ai-operations':
        assert any(x.get('name') == 'interest' for x in page.inputs) or 'name="interest"' in html, target
    if path == '/vortex-ai-operations':
        assert 'https://ai.vortexdynamics.es' not in page.hrefs, target
    return target

with ThreadPoolExecutor(max_workers=5) as pool:
    checked = list(pool.map(check, [(locale, path) for locale in LOCALES for path in PATHS]))
with urllib.request.urlopen(BASE + '/sitemap.xml', timeout=40) as response:
    root = ET.fromstring(response.read())
assert len(root.findall('{http://www.sitemaps.org/schemas/sitemap/0.9}url')) == len(PATHS) * len(LOCALES)
for path in ('/lt/neegzistuoja', '/lt/crm/extra', '/de', '/en/missing-page', '/fr/servicios/extra'):
    try:
        urllib.request.urlopen(BASE + path, timeout=40)
    except urllib.error.HTTPError as error:
        assert error.code == 404, (path, error.code)
    else:
        raise AssertionError(('Expected 404', path))
print(f'PASS: {len(checked)} language routes; language tags, canonical URLs, hreflang, navigation, forms, product anchors, sitemap and 404s.')
