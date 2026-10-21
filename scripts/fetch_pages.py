import urllib.request
import re
import json
import os

urls = [
    {
        "id": 1,
        "url": "https://www.portalinmobiliario.com/MLC-4089146786-cerro-castillo-vina-del-mar-_JM"
    },
    {
        "id": 2,
        "url": "https://www.portalinmobiliario.com/MLC-3907640884-oficina-premium-45-m2-3-privados2-banos-esta-arriendo-_JM"
    },
    {
        "id": 3,
        "url": "https://www.portalinmobiliario.com/MLC-3907640044-0purtunidad-oficina-nueva-espacio-hacienda-_JM"
    },
    {
        "id": 4,
        "url": "https://www.portalinmobiliario.com/MLC-2173243201"
    },
    {
        "id": 5,
        "url": "https://www.portalinmobiliario.com/MLC-2173242905-oportunidad-comercial-ruta-5-sur-panguilemo-talca-_JM"
    }
]

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Accept-Language': 'es-419,es;q=0.9',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
}

os.makedirs('scraped_data', exist_ok=True)

for item in urls:
    print(f"Fetching item {item['id']}: {item['url']}")
    try:
        req = urllib.request.Request(item['url'], headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            with open(f"scraped_data/page_{item['id']}.html", "w", encoding="utf-8") as f:
                f.write(html)
            print(f"Saved page_{item['id']}.html ({len(html)} bytes)")
    except Exception as e:
        print(f"Error fetching {item['url']}: {e}")
