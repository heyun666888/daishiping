import urllib.request
import json

url = 'https://ultione-2.myshopify.com/products.json?limit=3'
req = urllib.request.Request(url, headers={'Content-Type': 'application/json'})

with urllib.request.urlopen(req, timeout=15) as response:
    data = json.loads(response.read().decode('utf-8'))
    for p in data['products']:
        v = p['variants'][0]
        product_id = v['id']
        checkout_url = f"https://ultione-2.myshopify.com/cart/add?id={product_id}&quantity=1"
        print(f"Product: {p['title']}")
        print(f"Variant ID: {product_id}")
        print(f"Checkout URL: {checkout_url}")
        print()

# Test accessing the checkout URL
print("Testing checkout URL...")
test_url = f"https://ultione-2.myshopify.com/cart/add?id=49948213928213&quantity=1"
try:
    req2 = urllib.request.Request(test_url, method='GET')
    with urllib.request.urlopen(req2, timeout=10) as resp:
        print(f"Status: {resp.status}")
        print(f"Final URL: {resp.url}")
except Exception as e:
    print(f"Error: {str(e)}")