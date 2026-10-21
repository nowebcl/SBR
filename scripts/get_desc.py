import re

for i in range(1, 6):
    with open(f"scraped_data/page_{i}.html", "r", encoding="utf-8") as f:
        html = f.read()
    m = re.search(r'class="ui-pdp-description__content"[^>]*>(.*?)</div>', html, re.DOTALL)
    if m:
        text = re.sub(r'<br\s*/?>', '\n', m.group(1))
        text = re.sub(r'<[^>]+>', '', text).strip()
        print(f"=== PROP {i} DESCRIPTION ===")
        print(text[:300])
        print("...")
    else:
        print(f"=== PROP {i} NO DESCRIPTION CLASS FOUND ===")
