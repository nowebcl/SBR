import json
import os
import urllib.request
import re

with open("scraped_properties_summary.json", "r", encoding="utf-8") as f:
    props = json.load(f)

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Referer': 'https://www.portalinmobiliario.com/'
}

os.makedirs("downloaded_property_images", exist_ok=True)

for p in props:
    pid = p["index"]
    p_dir = f"downloaded_property_images/prop_{pid}"
    os.makedirs(p_dir, exist_ok=True)
    print(f"\nProcessing Property {pid}: {p['title']}")
    
    # Take up to 8 top images
    saved_count = 0
    seen_hashes = set()
    
    for img_url in p["all_images"]:
        if saved_count >= 10:
            break
        # make sure it's high res
        high_res = re.sub(r'-(?:F|V|I)\.', '-O.', img_url)
        # extract filename
        fn = high_res.split('/')[-1]
        out_path = os.path.join(p_dir, f"img_{saved_count+1}_{fn}")
        
        try:
            req = urllib.request.Request(high_res, headers=headers)
            with urllib.request.urlopen(req, timeout=10) as resp:
                data = resp.read()
                if len(data) > 5000: # avoid tiny icons or placeholder
                    with open(out_path, "wb") as f_out:
                        f_out.write(data)
                    saved_count += 1
                    print(f"  [Prop {pid}] Saved {out_path} ({len(data)} bytes)")
        except Exception as e:
            # Try original url if high_res failed
            try:
                req = urllib.request.Request(img_url, headers=headers)
                with urllib.request.urlopen(req, timeout=10) as resp:
                    data = resp.read()
                    if len(data) > 5000:
                        with open(out_path, "wb") as f_out:
                            f_out.write(data)
                        saved_count += 1
                        print(f"  [Prop {pid}] Saved fallback {out_path} ({len(data)} bytes)")
            except Exception as e2:
                print(f"  Failed image {img_url}: {e2}")

print("\nDone downloading images!")
