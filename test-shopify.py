import urllib.request
import json

url = "https://ultione-2.myshopify.com/api/2024-01/graphql.json"
token = "atkn_b3c9681043287c1cce32e8dd004ed1b194c77c3638db49f4a901be9643c689f1"

data = json.dumps({"query": "{ shop { name } }"}).encode("utf-8")

req = urllib.request.Request(
    url,
    data=data,
    headers={
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token
    },
    method="POST"
)

try:
    with urllib.request.urlopen(req, timeout=15) as response:
        print("Status:", response.status)
        print("Response:", response.read().decode("utf-8"))
except Exception as e:
    print("Error:", str(e))