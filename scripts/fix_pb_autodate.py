import urllib.request
import json
import ssl

ctx = ssl.create_default_context()
pb_url = "https://sbr.noweb.cl"
email = "admin@sbr.cl"
password = "Sbr#2026!Pass"

auth_req = urllib.request.Request(
    f"{pb_url}/api/collections/_superusers/auth-with-password",
    data=json.dumps({"identity": email, "password": password}).encode(),
    headers={"Content-Type": "application/json"}
)
with urllib.request.urlopen(auth_req, context=ctx) as r:
    token = json.loads(r.read().decode())["token"]

headers = {"Authorization": token, "Content-Type": "application/json"}

for col_name in ["properties", "contact_messages"]:
    req = urllib.request.Request(f"{pb_url}/api/collections/{col_name}", headers=headers)
    with urllib.request.urlopen(req, context=ctx) as r:
        col = json.loads(r.read().decode())
    
    fields = col.get("fields", [])
    field_names = [f["name"] for f in fields]
    changed = False
    if "created" not in field_names:
        fields.append({
            "name": "created",
            "type": "autodate",
            "onCreate": True,
            "onUpdate": False
        })
        changed = True
    if "updated" not in field_names:
        fields.append({
            "name": "updated",
            "type": "autodate",
            "onCreate": True,
            "onUpdate": True
        })
        changed = True
    
    if changed:
        patch_req = urllib.request.Request(
            f"{pb_url}/api/collections/{col['id']}",
            data=json.dumps({"fields": fields}).encode(),
            headers=headers,
            method="PATCH"
        )
        with urllib.request.urlopen(patch_req, context=ctx) as r:
            print(f"[OK] Added created/updated autodate fields to {col_name}")
    else:
        print(f"[INFO] {col_name} already has created/updated fields")

# Test sort=-created now
test_req = urllib.request.Request(f"{pb_url}/api/collections/properties/records?sort=-created")
with urllib.request.urlopen(test_req, context=ctx) as r:
    data = json.loads(r.read().decode())
    print(f"[OK] GET properties?sort=-created -> HTTP {r.status}, count={len(data['items'])}")
    for item in data["items"]:
        print(f"  - {item['id']}: {len(item.get('images', []))} images")
