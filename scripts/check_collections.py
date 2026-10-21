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

cols_req = urllib.request.Request(
    f"{pb_url}/api/collections",
    headers={"Authorization": token}
)
with urllib.request.urlopen(cols_req, context=ctx) as r:
    cols = json.loads(r.read().decode())
    print("Found collections:")
    for c in cols.get("items", []):
        print(f" - {c['name']} (type: {c['type']}, id: {c['id']})")
