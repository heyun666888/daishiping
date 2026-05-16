import urllib.request
import json

url = "https://ultione-2.myshopify.com/api/2024-01/graphql.json"

# Test WITHOUT token - to see what error we get
data = json.dumps({"query": "{ shop { name } }"}).encode("utf-8")

req = urllib.request.Request(
    url,
    data=data,
    headers={
        "Content-Type": "application/json"
    },
    method="POST"
)

try:
    with urllib.request.urlopen(req, timeout=15) as response:
        print("Status:", response.status)
        print("Response:", response.read().decode("utf-8"))
except Exception as e:
    print("Error:", str(e))
    if hasattr(e, 'read'):
        print("Body:", e.read().decode("utf-8"))