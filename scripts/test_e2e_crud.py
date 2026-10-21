import os
import json
import ssl
import urllib.request
import mimetypes
import uuid

ctx = ssl.create_default_context()
pb_url = "https://sbr.noweb.cl"
email = "admin@sbr.cl"
password = "Sbr#2026!Pass"

print("========================================")
print("TEST 1: Admin Authentication")
print("========================================")
auth_data = json.dumps({"identity": email, "password": password}).encode()
auth_req = urllib.request.Request(
    f"{pb_url}/api/collections/_superusers/auth-with-password",
    data=auth_data,
    headers={"Content-Type": "application/json"}
)
with urllib.request.urlopen(auth_req, context=ctx) as r:
    auth_resp = json.loads(r.read().decode())
    token = auth_resp["token"]
    print(f"[OK] Superuser login successful! Token: {token[:20]}...")

print("\n========================================")
print("TEST 2: Create New Property with Image")
print("========================================")
boundary = uuid.uuid4().hex
body = bytearray()

fields = {
    "title": "Propiedad de Prueba Automatizada - Centro Talca",
    "slug": "propiedad-prueba-talca",
    "operation_type": "Venta",
    "property_type": "Oficina",
    "category": "Comercial",
    "price": "3500",
    "price_currency": "UF",
    "price_formatted": "UF 3.500",
    "location": "Calle 2 Norte 4754, Talca",
    "commune": "Talca",
    "region": "Región del Maule",
    "address": "Calle 2 Norte 4754 Of. 34",
    "description": "Propiedad creada durante el test de verificación integral de subida a base de datos e imágenes.",
    "surface_total": "120",
    "surface_useful": "110",
    "bedrooms": "4",
    "bathrooms": "2",
    "parking_spots": "2",
    "status": "Disponible",
    "featured": "true",
    "features": json.dumps(["Climatización", "Seguridad 24/7", "Ascensor", "Estacionamiento"]),
    "agent_name": "Mauricio Bittencourt Guitart",
    "agent_phone": "+56 9 9299 0961",
    "agent_email": "CONTACTO@SBR.cl"
}

for k, v in fields.items():
    body.extend(f"--{boundary}\r\n".encode())
    body.extend(f'Content-Disposition: form-data; name="{k}"\r\n\r\n'.encode())
    body.extend(v.encode("utf-8"))
    body.extend(b"\r\n")

# Attach test image
test_img_path = "public/assets/doc/image1.jpeg"
with open(test_img_path, "rb") as f:
    img_bytes = f.read()

body.extend(f"--{boundary}\r\n".encode())
body.extend(f'Content-Disposition: form-data; name="images"; filename="test_upload_property.jpg"\r\n'.encode())
body.extend(b'Content-Type: image/jpeg\r\n\r\n')
body.extend(img_bytes)
body.extend(b"\r\n")
body.extend(f"--{boundary}--\r\n".encode())

create_req = urllib.request.Request(
    f"{pb_url}/api/collections/properties/records",
    data=bytes(body),
    headers={
        "Authorization": token,
        "Content-Type": f"multipart/form-data; boundary={boundary}"
    },
    method="POST"
)
with urllib.request.urlopen(create_req, context=ctx) as r:
    created_prop = json.loads(r.read().decode())
    prop_id = created_prop["id"]
    print(f"[OK] Property created successfully! ID: {prop_id}")
    print(f"  Title: {created_prop['title']}")
    print(f"  Price: {created_prop['price_formatted']}")
    print(f"  Uploaded images: {created_prop.get('images')}")

print("\n========================================")
print("TEST 3: Verify Image Accessibility")
print("========================================")
img_filename = created_prop["images"][0]
img_url = f"{pb_url}/api/files/properties/{prop_id}/{img_filename}"
img_req = urllib.request.Request(img_url)
with urllib.request.urlopen(img_req, context=ctx) as r:
    print(f"[OK] Image accessible via HTTP {r.status}!")
    print(f"  Content-Type: {r.headers.get('Content-Type')}")
    print(f"  Bytes received: {len(r.read())}")

print("\n========================================")
print("TEST 4: Update Property Data")
print("========================================")
update_payload = json.dumps({
    "title": "Propiedad de Prueba Actualizada - Verificación Exitosa SBR",
    "price": 3800,
    "price_formatted": "UF 3.800"
}).encode()

update_req = urllib.request.Request(
    f"{pb_url}/api/collections/properties/records/{prop_id}",
    data=update_payload,
    headers={
        "Authorization": token,
        "Content-Type": "application/json"
    },
    method="PATCH"
)
with urllib.request.urlopen(update_req, context=ctx) as r:
    updated_prop = json.loads(r.read().decode())
    print(f"[OK] Property updated successfully!")
    print(f"  New title: {updated_prop['title']}")
    print(f"  New price: {updated_prop['price_formatted']}")

print("\n========================================")
print("TEST 5: Public Query Verification")
print("========================================")
public_req = urllib.request.Request(f"{pb_url}/api/collections/properties/records/{prop_id}")
with urllib.request.urlopen(public_req, context=ctx) as r:
    public_prop = json.loads(r.read().decode())
    print(f"[OK] Public read verification passed! Status: {r.status}")
    print(f"  Verified ID: {public_prop['id']}")

print("\n========================================")
print("TEST 6: Cleanup Test Record")
print("========================================")
del_req = urllib.request.Request(
    f"{pb_url}/api/collections/properties/records/{prop_id}",
    headers={"Authorization": token},
    method="DELETE"
)
with urllib.request.urlopen(del_req, context=ctx) as r:
    print(f"[OK] Test property safely cleaned up! Status: {r.status}")

print("\n========================================")
print("ALL TESTS PASSED WITH 100% SUCCESS!")
print("========================================")
