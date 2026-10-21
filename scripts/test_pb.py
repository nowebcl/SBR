import urllib.request
import json
import ssl

ctx = ssl.create_default_context()

pb_url = "https://sbr.noweb.cl"
email = "admin@sbr.cl"
password = "Sbr#2026!Pass"

print(f"Testing PocketBase at {pb_url}...")

# Test 1: Check /api/health
try:
    req = urllib.request.Request(f"{pb_url}/api/health")
    with urllib.request.urlopen(req, context=ctx, timeout=10) as r:
        print("Health status:", r.status, r.read().decode())
except Exception as e:
    print("Health error:", e)

# Test 2: PocketBase auth
# In PocketBase < 0.23: /api/admins/auth-with-password
# In PocketBase >= 0.23: /api/collections/_superusers/auth-with-password (or legacy fallback)
endpoints = [
    f"{pb_url}/api/collections/_superusers/auth-with-password",
    f"{pb_url}/api/admins/auth-with-password",
]

auth_token = None
for ep in endpoints:
    try:
        data = json.dumps({"identity": email, "password": password}).encode()
        req = urllib.request.Request(ep, data=data, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, context=ctx, timeout=10) as r:
            res = json.loads(r.read().decode())
            print(f"Auth SUCCESS with {ep}:")
            print("Token received:", res.get("token")[:15] + "...")
            auth_token = res.get("token")
            break
    except urllib.error.HTTPError as e:
        print(f"Auth attempt at {ep} failed: HTTP {e.code} - {e.read().decode()}")
    except Exception as e:
        print(f"Auth attempt at {ep} failed: {e}")
