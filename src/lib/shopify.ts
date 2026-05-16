const SHOPIFY_DOMAIN = 'ultione-2.myshopify.com';

interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: string[];
  price: string;
  currencyCode: string;
  variants: { id: string; title: string; price: string }[];
}

export async function getProducts(first: number = 20): Promise<ShopifyProduct[]> {
  try {
    const response = await fetch(`https://${SHOPIFY_DOMAIN}/products.json?limit=${first}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const json = await response.json();
    const products = json.products || [];
    
    return products.map((p: any) => {
      const firstVariant = p.variants?.[0];
      
      return {
        id: String(p.id),
        title: p.title || 'Untitled',
        description: p.body_html || p.description || '',
        handle: p.handle || '',
        images: p.images?.map((img: any) => img.src) || [],
        price: firstVariant?.price || '0',
        currencyCode: firstVariant?.currency_code || 'USD',
        variants: p.variants?.map((v: any) => ({
          id: String(v.id),
          title: v.title || 'Default',
          price: v.price || '0',
        })) || [],
      };
    });
  } catch (error) {
    console.error('Failed to fetch from Shopify:', error);
    return [];
  }
}

// Direct checkout URL builder - use product page for reliable redirect
export function buildCheckoutUrl(product: ShopifyProduct): string {
  if (!product) return `https://${SHOPIFY_DOMAIN}`;
  
  // Use product handle URL - customer selects variant on Shopify, then checkout
  return `https://${SHOPIFY_DOMAIN}/products/${product.handle}`;
}