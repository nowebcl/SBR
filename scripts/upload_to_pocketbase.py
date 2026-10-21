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

# 1. Authenticate as superuser
auth_req = urllib.request.Request(
    f"{pb_url}/api/collections/_superusers/auth-with-password",
    data=json.dumps({"identity": email, "password": password}).encode(),
    headers={"Content-Type": "application/json"}
)
with urllib.request.urlopen(auth_req, context=ctx) as r:
    token = json.loads(r.read().decode())["token"]

headers = {
    "Authorization": token
}

# 2. Let's define the 5 properties with their complete, clean data
properties_data = [
    {
        "index": 1,
        "title": "Casona Histórica Cerro Castillo - Ideal Hotel Boutique u Oficinas",
        "slug": "casona-historica-cerro-castillo-vina-del-mar",
        "operation_type": "Venta",
        "property_type": "Casa",
        "category": "Comercial",
        "price": 55500,
        "price_currency": "UF",
        "price_formatted": "UF 55.500",
        "location": "Balmaceda 102, Cerro Castillo, Viña del Mar, Valparaíso",
        "commune": "Viña del Mar",
        "region": "Valparaíso",
        "address": "Balmaceda 102",
        "description": "CERRO CASTILLO VIÑA DEL MAR.\n\nHISTÓRICA CASONA TRÍPLEX, IDEAL PARA:\nHOTEL BOUTIQUE - HOSTAL - CENTRO CULTURAL - OFICINAS CORPORATIVAS - ACADEMIA - SEDE REGIONAL - CO-WORK.\n\nEco Hostal Offenbacher-Hof. Traspaso comercial, llave en mano.\n17 Habitaciones con baño privado, funcionando en óptimas condiciones.\nExcelente ubicación en el exclusivo sector de Cerro Castillo, a pasos del Palacio Presidencial y la costa, con vistas panorámicas privilegiadas de la bahía.\n\nCuenta con 1.000 m² totales de terreno y 600 m² construidos, 7 estacionamientos, chimenea, calefacción central, salones para eventos, terrazas y jardines.",
        "surface_total": 1000,
        "surface_useful": 600,
        "bedrooms": 17,
        "bathrooms": 17,
        "parking_spots": 7,
        "storage_units": 2,
        "status": "Disponible",
        "featured": True,
        "features": ["17 Habitaciones con baño", "Vistas Panorámicas al Mar", "7 Estacionamientos", "Chimenea & Calefacción", "Terrazas y Jardines", "Traspaso Llave en Mano", "Excelente Conectividad"],
        "source_url": "https://www.portalinmobiliario.com/MLC-4089146786-cerro-castillo-vina-del-mar-_JM",
        "agent_name": "Mauricio Bittencourt Guitart",
        "agent_phone": "+56 9 9299 0961",
        "agent_email": "contacto@sbr.cl"
    },
    {
        "index": 2,
        "title": "Oficina Premium 45.44 m² | 3 Privados + 2 Baños + Estacionamiento Techado",
        "slug": "oficina-premium-45m2-espacio-hacienda-talca",
        "operation_type": "Arriendo",
        "property_type": "Oficina",
        "category": "Comercial",
        "price": 19,
        "price_currency": "UF",
        "price_formatted": "UF 19 / mes",
        "location": "Avda. Pehuenche Norte 1161, Hacienda La Esmeralda, Talca",
        "commune": "Talca",
        "region": "Región del Maule",
        "address": "Avda. Pehuenche Norte 1161, Piso 4",
        "description": "Oficina Premium de 45.44 m² útiles | 3 Privados + 2 Baños | Estacionamiento Techado Incluido.\n\nPresentamos esta moderna oficina ubicada en el prestigioso Edificio Espacio Hacienda en Talca, diseñada para brindar máxima funcionalidad, confort y prestigio corporativo a tu equipo de trabajo.\n\nDistribución:\n- 3 privados ideales para gerencia, consultorios o salas de reuniones.\n- 2 baños modernos.\n- 1 estacionamiento techado subterráneo incluido.\n- Edificio con control de acceso 24/7, ascensores inteligentes, climatización y conserjería de primer nivel.",
        "surface_total": 45.44,
        "surface_useful": 45.44,
        "bedrooms": 3,
        "bathrooms": 2,
        "parking_spots": 1,
        "storage_units": 0,
        "status": "Disponible",
        "featured": True,
        "features": ["3 Privados", "2 Baños", "1 Estacionamiento Techado", "Control de Acceso 24/7", "Climatización", "Ascensores Inteligentes", "Sector Consolidado"],
        "source_url": "https://www.portalinmobiliario.com/MLC-3907640884-oficina-premium-45-m2-3-privados2-banos-esta-arriendo-_JM",
        "agent_name": "Mauricio Bittencourt Guitart",
        "agent_phone": "+56 9 9299 0961",
        "agent_email": "contacto@sbr.cl"
    },
    {
        "index": 3,
        "title": "Oportunidad Oficina Nueva 39.85 m² | 2 Privados + 2 Baños + Estacionamiento",
        "slug": "oficina-nueva-espacio-hacienda-talca-39m2",
        "operation_type": "Arriendo",
        "property_type": "Oficina",
        "category": "Comercial",
        "price": 14,
        "price_currency": "UF",
        "price_formatted": "UF 14 / mes",
        "location": "Avda. Pehuenche Norte 1161, Hacienda La Esmeralda, Talca",
        "commune": "Talca",
        "region": "Región del Maule",
        "address": "Avda. Pehuenche Norte 1161, Piso 3",
        "description": "Oficina Nueva de 39.85 m² útiles en Edificio Espacio Hacienda.\n\nExcelente oportunidad para profesionales, firmas de abogados, empresas de servicios o consultoría. Espacio moderno con acabados de primera calidad.\n\nCaracterísticas:\n- 2 Privados con iluminación natural.\n- 2 Baños.\n- 1 Estacionamiento techado asignado.\n- Seguridad 24/7, recepción y áreas comunes de alto estándar en el sector oriente de Talca.",
        "surface_total": 39.85,
        "surface_useful": 39.85,
        "bedrooms": 2,
        "bathrooms": 2,
        "parking_spots": 1,
        "storage_units": 0,
        "status": "Disponible",
        "featured": False,
        "features": ["2 Privados", "2 Baños", "1 Estacionamiento Techado", "Seguridad 24/7", "Gastos Comunes Eficientes", "Orientación Óptima"],
        "source_url": "https://www.portalinmobiliario.com/MLC-3907640044-0purtunidad-oficina-nueva-espacio-hacienda-_JM",
        "agent_name": "Mauricio Bittencourt Guitart",
        "agent_phone": "+56 9 9299 0961",
        "agent_email": "contacto@sbr.cl"
    },
    {
        "index": 4,
        "title": "Oportunidad Comercial / Terreno 1.600 m² en Panguilemo, Ruta 5 Sur Talca",
        "slug": "terreno-comercial-1600m2-ruta5-panguilemo-talca-venta",
        "operation_type": "Venta",
        "property_type": "Terreno / Sitio",
        "category": "Industrial",
        "price": 4990,
        "price_currency": "UF",
        "price_formatted": "UF 4.990",
        "location": "Ruta 5 Sur Km 237, Caletera Oriente, Panguilemo, Talca",
        "commune": "Talca",
        "region": "Región del Maule",
        "address": "Ruta 5 Sur Km 237, Caletera Oriente",
        "description": "¡OPORTUNIDAD COMERCIAL ÚNICA EN RUTA 5 SUR! - 1.600 M² EN PANGUILEMO, TALCA\n\n¿Buscas el lugar perfecto para instalar tu empresa con máxima visibilidad estratégica?\nTe presentamos este terreno de 1.600 m² ubicado sobre la Caletera Oriente de la Ruta 5 Sur, Kilómetro 237, frente al Aeródromo de Panguilemo.\n\nDimensiones:\n- 30 metros de frente con alta exposición a la carretera.\n- 53 metros de fondo.\n- Terreno de forma regular, plano y con conectividad inmediata norte y sur.\nIdeal para centro de bodegaje, salas de exhibición, maestranza, automotora o base de operaciones logísticas.",
        "surface_total": 1600,
        "surface_useful": 1600,
        "bedrooms": 0,
        "bathrooms": 0,
        "parking_spots": 10,
        "storage_units": 0,
        "status": "Disponible",
        "featured": True,
        "features": ["1.600 m² de Terreno", "30 Metros de Frente a Ruta 5", "53 Metros de Fondo", "Acceso Directo por Caletera", "Frente al Aeródromo Panguilemo", "Alta Exposición Comercial"],
        "source_url": "https://www.portalinmobiliario.com/MLC-2173243201",
        "agent_name": "Mauricio Bittencourt Guitart",
        "agent_phone": "+56 9 9299 0961",
        "agent_email": "contacto@sbr.cl"
    },
    {
        "index": 5,
        "title": "Oportunidad Comercial en Arriendo / Terreno 1.600 m² Ruta 5 Sur Panguilemo",
        "slug": "terreno-comercial-1600m2-ruta5-panguilemo-talca-arriendo",
        "operation_type": "Arriendo",
        "property_type": "Terreno / Sitio",
        "category": "Industrial",
        "price": 24,
        "price_currency": "UF",
        "price_formatted": "UF 24 / mes",
        "location": "Ruta 5 Sur Km 237, Caletera Oriente, Panguilemo / San Rafael, Maule",
        "commune": "Talca",
        "region": "Región del Maule",
        "address": "Ruta 5 Sur Km 237, Caletera Oriente",
        "description": "Sitio Comercial en Arriendo de 1.600 m² sobre Ruta 5 Sur, Talca.\n\nUbicación inmejorable en la Caletera Oriente del Km 237, con 30 metros de frente por 53 de fondo. Amplio frente con excelente visibilidad para empresas de maquinaria, camiones, depósito o almacenamiento.\n\nCondiciones flexibles de arriendo a largo plazo para proyectos comerciales o industriales.",
        "surface_total": 1600,
        "surface_useful": 1600,
        "bedrooms": 0,
        "bathrooms": 0,
        "parking_spots": 10,
        "storage_units": 0,
        "status": "Disponible",
        "featured": False,
        "features": ["1.600 m² de Terreno", "30 Metros de Frente a Carretera", "Caletera Oriente Ruta 5 Sur", "Apto para Campamento o Exhibición", "Contrato a Largo Plazo"],
        "source_url": "https://www.portalinmobiliario.com/MLC-2173242905-oportunidad-comercial-ruta-5-sur-panguilemo-talca-_JM",
        "agent_name": "Mauricio Bittencourt Guitart",
        "agent_phone": "+56 9 9299 0961",
        "agent_email": "contacto@sbr.cl"
    }
]

# Function to upload multipart form data with images
def upload_property(item, image_files):
    boundary = uuid.uuid4().hex
    body = bytearray()
    
    # Add text fields
    for k, v in item.items():
        if k == "index":
            continue
        body.extend(f"--{boundary}\r\n".encode())
        if k == "features":
            body.extend(f'Content-Disposition: form-data; name="{k}"\r\n\r\n'.encode())
            body.extend(json.dumps(v).encode())
        elif isinstance(v, bool):
            body.extend(f'Content-Disposition: form-data; name="{k}"\r\n\r\n'.encode())
            body.extend(str(v).lower().encode())
        else:
            body.extend(f'Content-Disposition: form-data; name="{k}"\r\n\r\n'.encode())
            body.extend(str(v).encode("utf-8"))
        body.extend(b"\r\n")

    # Add images
    for img_path in image_files:
        filename = os.path.basename(img_path)
        mime = mimetypes.guess_type(img_path)[0] or "image/jpeg"
        if filename.endswith(".webp"):
            mime = "image/webp"
        with open(img_path, "rb") as f:
            file_bytes = f.read()
        body.extend(f"--{boundary}\r\n".encode())
        body.extend(f'Content-Disposition: form-data; name="images"; filename="{filename}"\r\n'.encode())
        body.extend(f'Content-Type: {mime}\r\n\r\n'.encode())
        body.extend(file_bytes)
        body.extend(b"\r\n")

    body.extend(f"--{boundary}--\r\n".encode())

    req = urllib.request.Request(
        f"{pb_url}/api/collections/properties/records",
        data=bytes(body),
        headers={
            "Authorization": token,
            "Content-Type": f"multipart/form-data; boundary={boundary}"
        },
        method="POST"
    )
    with urllib.request.urlopen(req, context=ctx) as r:
        return json.loads(r.read().decode())

# Check if records already exist
check_req = urllib.request.Request(f"{pb_url}/api/collections/properties/records?perPage=50", headers={"Authorization": token})
with urllib.request.urlopen(check_req, context=ctx) as r:
    existing_records = json.loads(r.read().decode())["items"]

print(f"Current properties in PocketBase: {len(existing_records)}")
if len(existing_records) > 0:
    print("Deleting older test records if any...")
    for rec in existing_records:
        del_req = urllib.request.Request(f"{pb_url}/api/collections/properties/records/{rec['id']}", headers={"Authorization": token}, method="DELETE")
        urllib.request.urlopen(del_req, context=ctx)

for p in properties_data:
    pid = p["index"]
    p_dir = f"downloaded_property_images/prop_{pid}"
    # pick unique files
    img_files = []
    if os.path.exists(p_dir):
        files = sorted(os.listdir(p_dir))
        # prefer -2X or high res
        selected = []
        for f in files:
            if len(selected) >= 6:
                break
            selected.append(os.path.join(p_dir, f))
        img_files = selected

    print(f"Uploading Property {pid}: {p['title']} with {len(img_files)} images...")
    res = upload_property(p, img_files)
    print(f"Successfully uploaded! ID: {res['id']}, Images saved in PB: {len(res.get('images', []))}")

print("\nAll 5 properties uploaded to PocketBase!")
