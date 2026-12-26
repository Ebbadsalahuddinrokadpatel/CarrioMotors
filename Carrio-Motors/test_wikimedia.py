import urllib.request, urllib.parse, json
query = urllib.parse.urlencode({'action':'query','generator':'search','gsrsearch':'BMW M4 car','gsrnamespace':6,'gsrlimit':3,'prop':'imageinfo','iiprop':'url','iiurlwidth':900,'format':'json'})
request = urllib.request.Request('https://commons.wikimedia.org/w/api.php?' + query, headers={'User-Agent':'Mozilla/5.0'})
with urllib.request.urlopen(request, timeout=30) as response:
    data = json.load(response)
print([page.get('title') for page in data.get('query', {}).get('pages', {}).values()])
