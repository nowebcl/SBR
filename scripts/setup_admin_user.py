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

headers = {
    "Authorization": token,
    "Content-Type": "application/json"
}

# Check users collection
req = urllib.request.Request(f"{pb_url}/api/collections/users/records?filter=(email='{email}')", headers=headers)
with urllib.request.urlopen(req, context=ctx) as r:
    items = json.loads(r.read().decode())["items"]

if items:
    print("Admin user already exists in users collection:", items[0]["email"])
else:
    print("Creating admin user in users collection...")
    create_req = urllib.request.Request(
        f"{pb_url}/api/collections/users/records",
        data=json.dumps({
            "email": email,
            "password": password,
            "passwordConfirm": password,
            "name": "Administrador SBR",
            "verified": True
        }).encode(),
        headers=headers,
        method="POST"
    )
    with urllib.request.urlopen(create_req, context=ctx) as r:
        created = json.loads(r.read().decode())
        print("Created user:", created["id"], created["email"])
