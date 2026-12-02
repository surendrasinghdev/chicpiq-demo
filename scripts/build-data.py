"""One-off: turn the scraped chicpiq.com Store API JSON into the demo's data file and copy images.
Usage: python3 scripts/build-data.py <products.json> <uploads dir> <pages.json>
"""
import json, os, re, sys, html, subprocess

src, uploads, pages_src = sys.argv[1:4]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out_img = os.path.join(root, 'public', 'img', 'products')
os.makedirs(out_img, exist_ok=True)

def clean_html(h):
    h = h or ''
    h = re.sub(r'\s(data-[\w-]+|style|class)="[^"]*"', '', h)
    h = re.sub(r'</?span>', '', h)
    h = h.replace('&nbsp;', ' ').replace(' ', ' ')
    h = h.replace('–', '-').replace('—', '-').replace('&ndash;', '-').replace('&mdash;', '-')
    h = re.sub(r'<p>\s*</p>', '', h)
    return h.strip()

CAT_NAMES = {'neon-lights': 'Neon Lights', 't-shirts': 'Oversized T-Shirts', 'rugs': 'Rugs'}
items = json.load(open(src))
products = []
for p in items:
    minor = int(p['prices']['currency_minor_unit'])
    price = int(p['prices']['price']) / 10 ** minor
    regular = int(p['prices']['regular_price'] or 0) / 10 ** minor
    if price <= 0:
        continue  # no real price on the live store: leave it out of the demo
    rng = p['prices'].get('price_range')
    cats = [c['slug'] for c in p['categories']] or ['t-shirts']
    attrs = []
    for a in p.get('attributes') or []:
        if a.get('terms'):
            attrs.append({'name': a['name'], 'options': [{'slug': t['slug'], 'name': t['name']} for t in a['terms']]})
    variations = [{'id': v['id'], 'attrs': {x['name']: x['value'] for x in v['attributes']}} for v in p.get('variations') or []]
    img = p['images'][0]['src'] if p['images'] else ''
    base = os.path.basename(img)
    ext = '.jpg'
    target = os.path.join(out_img, p['slug'] + ext)
    found = None
    for dp, _, files in os.walk(uploads):
        if base in files:
            found = os.path.join(dp, base); break
    if found and not os.path.exists(target):
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '-Z', '1000', found, '--out', target], capture_output=True)
    products.append({
        'id': p['id'],
        'slug': p['slug'],
        'name': html.unescape(p['name']).replace('–', '-').replace('—', '-'),
        'type': p['type'],
        'cats': cats,
        'price': price,
        'regular': regular if regular > price else None,
        'from': bool(rng and rng.get('min_amount') != rng.get('max_amount')),
        'short': clean_html(p.get('short_description')),
        'desc': clean_html(p.get('description')),
        'attrs': attrs,
        'variations': variations,
        'image': '/img/products/' + p['slug'] + ext if found else '',
        'inStock': bool(p.get('is_in_stock', True)),
    })

cats = []
for slug, name in CAT_NAMES.items():
    n = sum(1 for x in products if slug in x['cats'])
    if n:
        cats.append({'slug': slug, 'name': name, 'count': n})
cats.sort(key=lambda c: -c['count'])

pages = json.load(open(pages_src))
for k, v in list(pages.items()):
    v = re.sub(r'^\s*<p>Home &?g?t?;?>? ?[^<]*</p>', '', v)
    v = re.sub(r'^\s*<p>Home > [^<]*</p>', '', v)
    v = v.replace('INSERT WEBSITE NAME', 'chicpiq.com')
    pages[k] = v.strip()

json.dump({'products': products, 'categories': cats, 'pages': pages}, open(os.path.join(root, 'data', 'store.json'), 'w'), ensure_ascii=False, indent=1)
print(len(products), 'products;', cats)
