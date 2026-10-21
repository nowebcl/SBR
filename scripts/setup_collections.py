import urllib.request
import json
import ssl

ctx = ssl.create_default_context()
pb_url = "https://sbr.noweb.cl"
email = "admin@sbr.cl"
password = "Sbr#2026!Pass"

# 1. Authenticate as superuser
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

# 2. Check if 'properties' collection already exists
list_req = urllib.request.Request(f"{pb_url}/api/collections", headers=headers)
with urllib.request.urlopen(list_req, context=ctx) as r:
    existing_cols = {c["name"]: c for c in json.loads(r.read().decode())["items"]}

print("Existing collections:", list(existing_cols.keys()))

# 3. Create or update properties collection
prop_col_payload = {
    "name": "properties",
    "type": "base",
    "listRule": "",
    "viewRule": "",
    "createRule": "@request.auth.id != ''",
    "updateRule": "@request.auth.id != ''",
    "deleteRule": "@request.auth.id != ''",
    "fields": [
        {"name": "title", "type": "text", "required": True, "presentable": True},
        {"name": "slug", "type": "text"},
        {"name": "operation_type", "type": "select", "maxSelect": 1, "values": ["Venta", "Arriendo"], "required": True},
        {"name": "property_type", "type": "select", "maxSelect": 1, "values": ["Casa", "Departamento", "Oficina", "Local Comercial", "Terreno / Sitio", "Industrial / Galpón", "Agrícola"], "required": True},
        {"name": "category", "type": "select", "maxSelect": 1, "values": ["Residencial", "Comercial", "Industrial", "Agrícola"]},
        {"name": "price", "type": "number", "required": True},
        {"name": "price_currency", "type": "select", "maxSelect": 1, "values": ["UF", "CLP", "$"]},
        {"name": "price_formatted", "type": "text"},
        {"name": "location", "type": "text"},
        {"name": "commune", "type": "text"},
        {"name": "region", "type": "text"},
        {"name": "address", "type": "text"},
        {"name": "description", "type": "text"},
        {"name": "surface_total", "type": "number"},
        {"name": "surface_useful", "type": "number"},
        {"name": "bedrooms", "type": "number"},
        {"name": "bathrooms", "type": "number"},
        {"name": "parking_spots", "type": "number"},
        {"name": "storage_units", "type": "number"},
        {"name": "status", "type": "select", "maxSelect": 1, "values": ["Disponible", "Reservada", "Vendida", "Arrendada"]},
        {"name": "featured", "type": "bool"},
        {"name": "features", "type": "json"},
        {"name": "images", "type": "file", "maxSelect": 30, "mimeTypes": ["image/jpeg", "image/png", "image/webp", "image/gif"]},
        {"name": "source_url", "type": "text"},
        {"name": "agent_name", "type": "text"},
        {"name": "agent_phone", "type": "text"},
        {"name": "agent_email", "type": "text"}
    ]
}

if "properties" in existing_cols:
    print("Updating properties collection...")
    col_id = existing_cols["properties"]["id"]
    req = urllib.request.Request(
        f"{pb_url}/api/collections/{col_id}",
        data=json.dumps(prop_col_payload).encode(),
        headers=headers,
        method="PATCH"
    )
else:
    print("Creating properties collection...")
    req = urllib.request.Request(
        f"{pb_url}/api/collections",
        data=json.dumps(prop_col_payload).encode(),
        headers=headers,
        method="POST"
    )

try:
    with urllib.request.urlopen(req, context=ctx) as r:
        print("Properties collection created/updated successfully!")
except urllib.error.HTTPError as e:
    print("Error saving properties collection:", e.code, e.read().decode())

# 4. Create contact_messages collection
contact_col_payload = {
    "name": "contact_messages",
    "type": "base",
    "listRule": "@request.auth.id != ''",
    "viewRule": "@request.auth.id != ''",
    "createRule": "",
    "updateRule": "@request.auth.id != ''",
    "deleteRule": "@request.auth.id != ''",
    "fields": [
        {"name": "name", "type": "text", "required": True},
        {"name": "email", "type": "email", "required": True},
        {"name": "phone", "type": "text"},
        {"name": "subject", "type": "text"},
        {"name": "message", "type": "text", "required": True},
        {"name": "property_title", "type": "text"},
        {"name": "status", "type": "select", "maxSelect": 1, "values": ["Nuevo", "Leído", "Contactado"]}
    ]
}

if "contact_messages" in existing_cols:
    print("Updating contact_messages collection...")
    col_id = existing_cols["contact_messages"]["id"]
    req = urllib.request.Request(
        f"{pb_url}/api/collections/{col_id}",
        data=json.dumps(contact_col_payload).encode(),
        headers=headers,
        method="PATCH"
    )
else:
    print("Creating contact_messages collection...")
    req = urllib.request.Request(
        f"{pb_url}/api/collections",
        data=json.dumps(contact_col_payload).encode(),
        headers=headers,
        method="POST"
    )

try:
    with urllib.request.urlopen(req, context=ctx) as r:
        print("Contact messages collection created/updated successfully!")
except urllib.error.HTTPError as e:
    print("Error saving contact collection:", e.code, e.read().decode())
