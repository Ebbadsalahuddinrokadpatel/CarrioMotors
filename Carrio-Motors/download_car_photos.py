import json
import os
import re
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'assets', 'images', 'cars')
os.makedirs(OUT, exist_ok=True)

with open(os.path.join(ROOT, 'js', 'cars.json'), 'r', encoding='utf-8') as f:
    cars = json.load(f)

headers = {'User-Agent': 'CarrioMotorsDemo/1.0'}
saved = 0

for car in cars:
    query = f"{car['brand']} {car['model']} car"
    slug = re.sub(r'[^a-z0-9]+', '-', query.lower()).strip('-')
    destination = os.path.join(OUT, slug + '.jpg')
    if os.path.exists(destination):
        saved += 1
        continue

    params = urllib.parse.urlencode({
        'action': 'query',
        'generator': 'search',
        'gsrsearch': query,
        'gsrnamespace': 6,
        'gsrlimit': 8,
        'prop': 'imageinfo',
        'iiprop': 'url',
        'iiurlwidth': 900,
        'format': 'json'
    })

    try:
        request = urllib.request.Request('https://commons.wikimedia.org/w/api.php?' + params, headers=headers)
        with urllib.request.urlopen(request, timeout=25) as response:
            data = json.load(response)

        urls = []
        for page in data.get('query', {}).get('pages', {}).values():
            info = page.get('imageinfo', [{}])[0]
            url = info.get('thumburl') or info.get('url')
            if url:
                urls.append(url)

        found = False
        for url in urls:
            try:
                image_request = urllib.request.Request(url, headers=headers)
                with urllib.request.urlopen(image_request, timeout=25) as response:
                    raw = response.read()
                if len(raw) > 5000:
                    with open(destination, 'wb') as output:
                        output.write(raw)
                    saved += 1
                    found = True
                    break
            except Exception:
                continue
        if not found:
            print('Missing exact photo:', query)
    except Exception as error:
        print('Search failed:', query, str(error)[:80])

print('Exact model photos saved:', saved)
