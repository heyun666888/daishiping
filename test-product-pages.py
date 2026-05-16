import urllib.request
import json

# Get product handles and test product page
url = 'https://ultione-2.myshopify.com/products.json?limit=3'
req = urllib.request.Request(url, headers={'Content-Type': 'application/json'})

with urllib.request.urlopen(req, timeout=15) as response:
    data = json.loads(response.read().decode('utf-8'))
    for p in data['products']:
        handle = p['handle']
        product_url = f"https://ultione-2.myshopify.com/products/{handle}"
        print(f"Product: {p['title']}")
        print(f"Handle: {handle}")
        print(f"Product URL: {product_url}")
        
        # Test if product page is accessible
        try:
            product_req = urllib.request.Request(product_url, method='GET')
            with urllib.request.urlopen(product_req, timeout=10) as resp:
                print(f"  -> Status: {resp.status}, Final URL: {resp.url}")
        except Exception as e:
            print(f"  -> Error: {str(e)}")
        print()