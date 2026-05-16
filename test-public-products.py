import urllib.request
import json

url = "https://ultione-2.myshopify.com/products.json?limit=6"

req = urllib.request.Request(
    url,
    headers={"Content-Type": "application/json"},
    method="GET"
)

try:
    with urllib.request.urlopen(req, timeout=15) as response:
        print("Status:", response.status)
        data = json.loads(response.read().decode("utf-8"))
        print("Products count:", len(data.get("products", [])))
        for p in data.get("products", [])[:3]:
            print(f"  - {p.get('title')} | ${p.get('variants', [{}])[0].get('price', 'N/A')}")
            if p.get('images'):
                print(f"    Image: {p['images'][0]['src'][:60]}...")
except Exception as e:
    print("Error:", str(e))