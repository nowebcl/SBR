import urllib.request
import json

res = json.loads(urllib.request.urlopen('https://sbr.noweb.cl/api/collections/properties/records').read().decode())
print(f"Total properties: {len(res['items'])}")
for item in res['items']:
    img_count = len(item.get('images', []))
    print(f"ID: {item['id']} | Title: {item['title']} | Price: {item['price_formatted']} | Images: {img_count}")
    if item.get('images'):
        first_img = f"https://sbr.noweb.cl/api/files/properties/{item['id']}/{item['images'][0]}"
        r = urllib.request.urlopen(first_img)
        print(f"  --> Image URL: {first_img} (Status: {r.status}, Content-Type: {r.headers.get('Content-Type')}, Size: {len(r.read())} bytes)")
