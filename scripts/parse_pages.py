import re
import json
import os
from bs4 import BeautifulSoup

# Let's see if bs4 is installed or if we can use regex/lxml
try:
    from bs4 import BeautifulSoup
    has_bs4 = True
except ImportError:
    has_bs4 = False

print(f"Has BeautifulSoup: {has_bs4}")

properties = []

for i in range(1, 6):
    file_path = f"scraped_data/page_{i}.html"
    if not os.path.exists(file_path):
        continue
    with open(file_path, "r", encoding="utf-8") as f:
        html = f.read()

    # Title
    og_title = re.search(r'<meta property="og:title" content="([^"]+)"', html)
    title = og_title.group(1) if og_title else ""
    # Clean up Portal Inmobiliario suffix
    title = re.sub(r'\s*\|\s*PortalInmobiliario\.com.*$', '', title)
    title = re.sub(r'\s*\|\s*Mercado\s*Libre.*$', '', title)

    # Description
    og_desc = re.search(r'<meta property="og:description" content="([^"]+)"', html)
    desc = og_desc.group(1) if og_desc else ""

    # Check for detailed description inside html
    desc_match = re.search(r'class="ui-pdp-description__content"[^>]*>(.*?)</div>', html, re.DOTALL)
    if desc_match:
        # replace <p> or <br>
        clean_d = re.sub(r'<br\s*/?>', '\n', desc_match.group(1))
        clean_d = re.sub(r'<p[^>]*>', '', clean_d)
        clean_d = re.sub(r'</p>', '\n', clean_d)
        clean_d = re.sub(r'<[^>]+>', '', clean_d).strip()
        if clean_d:
            desc = clean_d

    # Price
    # Usually in <span class="andes-money-amount__fraction">...</span> and <span class="andes-money-amount__currency-symbol">...</span>
    price_currency = "UF"
    price_val = 0
    price_formatted = ""

    curr_match = re.search(r'class="andes-money-amount__currency-symbol"[^>]*>([^<]+)<', html)
    if curr_match:
        price_currency = curr_match.group(1).strip()

    frac_match = re.search(r'class="andes-money-amount__fraction"[^>]*>([^<]+)<', html)
    if frac_match:
        price_str = frac_match.group(1).strip()
        price_formatted = f"{price_currency} {price_str}"
        # Parse numeric value
        clean_num = price_str.replace('.', '').replace(',', '.')
        try:
            price_val = float(clean_num)
        except:
            price_val = 0

    # Images - MercadoLibre / PortalInmobiliario image pattern
    # Looks like https://http2.mlstatic.com/D_NQ_NP_...-O.webp or -F.jpg
    # Also in JSON state __PRELOADED_STATE__
    images = []
    # Try finding high-res image URLs
    # Pattern: http2.mlstatic.com/D_NQ_NP_(\d+)-MLC(\d+)_(\d+)-(O|F|V)\.(jpg|webp|png)
    img_matches = re.findall(r'https://http2\.mlstatic\.com/D_NQ_NP_[0-9A-Za-z_-]+-(?:O|F)\.(?:webp|jpg|jpeg|png)', html)
    for img in img_matches:
        # Normalize to high-res (-O.webp or -O.jpg)
        high_res = re.sub(r'-F\.', '-O.', img)
        if high_res not in images:
            images.append(high_res)

    # If no images found with -O, try general mlstatic
    if not images:
        fallback_imgs = re.findall(r'https://http2\.mlstatic\.com/D_NQ_NP_[0-9A-Za-z_-]+\.(?:webp|jpg|jpeg|png)', html)
        for img in fallback_imgs:
            if img not in images and 'frontend-assets' not in img:
                images.append(img)

    # Location
    location_match = re.search(r'class="ui-vip-location"[^>]*>(.*?)</div>', html, re.DOTALL)
    location_text = ""
    if location_match:
        location_text = re.sub(r'<[^>]+>', ' ', location_match.group(1)).strip()
        location_text = re.sub(r'\s+', ' ', location_text)
    else:
        loc_header = re.search(r'<meta name="twitter:description" content="([^"]+)"', html)
        if loc_header:
            location_text = loc_header.group(1)

    # Features / specs
    specs = {}
    spec_rows = re.findall(r'<tr class="andes-table__row[^"]*">.*?<th[^>]*>(.*?)</th>.*?<td[^>]*>(.*?)</td>.*?</tr>', html, re.DOTALL)
    for th, td in spec_rows:
        k = re.sub(r'<[^>]+>', '', th).strip()
        v = re.sub(r'<[^>]+>', '', td).strip()
        if k and v:
            specs[k] = v

    prop = {
        "index": i,
        "title": title,
        "price_formatted": price_formatted,
        "price_val": price_val,
        "price_currency": price_currency,
        "description": desc,
        "location": location_text,
        "images_count": len(images),
        "sample_images": images[:5],
        "all_images": images,
        "specs": specs
    }
    properties.append(prop)
    print(f"--- Property {i} ---")
    print(f"Title: {title}")
    print(f"Price: {price_formatted}")
    print(f"Location: {location_text}")
    print(f"Specs: {json.dumps(specs, ensure_ascii=False)}")
    print(f"Images found: {len(images)}")
    if images:
        print(f"First image: {images[0]}")

with open("scraped_properties_summary.json", "w", encoding="utf-8") as f:
    json.dump(properties, f, ensure_ascii=False, indent=2)
