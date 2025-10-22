/**
 * Medusa.js Integration Layer
 * 
 * This module handles all communication with the Medusa backend.
 * When NEXT_PUBLIC_MEDUSA_BACKEND_URL is not set, it falls back to mock data.
 * 
 * TODO: When integrating with real Medusa backend:
 * 1. Set NEXT_PUBLIC_MEDUSA_BACKEND_URL in your .env.local
 * 2. Uncomment the API call sections below
 * 3. Install @medusajs/medusa-js: npm install @medusajs/medusa-js
 * 4. Update the response types to match your Medusa schema
 */

import { mockProducts, type Product } from '@/data/mock-products';
import { mockCollections, type Collection } from '@/data/mock-collections';

const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL;
const USE_MEDUSA = Boolean(MEDUSA_BACKEND_URL);

// Helper function for API calls
async function fetchMedusa(endpoint: string, options?: RequestInit) {
  if (!MEDUSA_BACKEND_URL) {
    throw new Error('Medusa backend URL not configured');
  }

  const url = `${MEDUSA_BACKEND_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Medusa API error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get all products
 * Medusa REST endpoint: GET /store/products
 * GraphQL alternative: query { products { ... } }
 */
export async function getProducts(): Promise<Product[]> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa('/store/products');
      // return data.products.map(transformMedusaProduct);
      
      console.warn('Medusa backend configured but using mock data for now');
      return mockProducts;
    } catch (error) {
      console.error('Error fetching products from Medusa:', error);
      return mockProducts;
    }
  }

  // Mock data fallback
  return mockProducts;
}

/**
 * Get a single product by handle/slug
 * Medusa REST endpoint: GET /store/products?handle=product-handle
 */
export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa(`/store/products?handle=${handle}`);
      // return data.products[0] ? transformMedusaProduct(data.products[0]) : null;
      
      console.warn('Medusa backend configured but using mock data for now');
      return mockProducts.find(p => p.handle === handle) || null;
    } catch (error) {
      console.error('Error fetching product from Medusa:', error);
      return mockProducts.find(p => p.handle === handle) || null;
    }
  }

  // Mock data fallback
  return mockProducts.find(p => p.handle === handle) || null;
}

/**
 * Get all collections
 * Medusa REST endpoint: GET /store/collections
 */
export async function getCollections(): Promise<Collection[]> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa('/store/collections');
      // return data.collections.map(transformMedusaCollection);
      
      console.warn('Medusa backend configured but using mock data for now');
      return mockCollections;
    } catch (error) {
      console.error('Error fetching collections from Medusa:', error);
      return mockCollections;
    }
  }

  // Mock data fallback
  return mockCollections;
}

/**
 * Get products in a specific collection
 * Medusa REST endpoint: GET /store/products?collection_id[]=col_id
 */
export async function getCollectionProducts(collectionHandle: string): Promise<Product[]> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const collections = await getCollections();
      // const collection = collections.find(c => c.handle === collectionHandle);
      // if (!collection) return [];
      // const data = await fetchMedusa(`/store/products?collection_id[]=${collection.id}`);
      // return data.products.map(transformMedusaProduct);
      
      console.warn('Medusa backend configured but using mock data for now');
    } catch (error) {
      console.error('Error fetching collection products from Medusa:', error);
    }
  }

  // Mock data fallback
  const collection = mockCollections.find(c => c.handle === collectionHandle);
  if (!collection) return [];
  return mockProducts.filter(p => collection.productIds.includes(p.id));
}

/**
 * Create a new cart
 * Medusa REST endpoint: POST /store/carts
 * Returns: { cart: { id, items, ... } }
 */
export async function createCart(): Promise<{ id: string }> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa('/store/carts', { method: 'POST' });
      // return { id: data.cart.id };
      
      console.warn('Medusa backend configured but using mock data for now');
    } catch (error) {
      console.error('Error creating cart in Medusa:', error);
    }
  }

  // Mock cart ID - use a static counter for SSR consistency
  const cartCounter = Math.floor(Math.random() * 10000);
  return { id: `mock_cart_${cartCounter}` };
}

/**
 * Add item to cart
 * Medusa REST endpoint: POST /store/carts/:id/line-items
 * Body: { variant_id: string, quantity: number }
 */
export async function addToCart(
  cartId: string,
  variantId: string,
  quantity: number
): Promise<any> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa(`/store/carts/${cartId}/line-items`, {
      //   method: 'POST',
      //   body: JSON.stringify({ variant_id: variantId, quantity }),
      // });
      // return data.cart;
      
      console.warn('Medusa backend configured but using mock data for now');
    } catch (error) {
      console.error('Error adding to cart in Medusa:', error);
    }
  }

  // Mock response
  return { success: true };
}

/**
 * Update cart item quantity
 * Medusa REST endpoint: POST /store/carts/:id/line-items/:line_id
 * Body: { quantity: number }
 */
export async function updateCartItem(
  cartId: string,
  lineItemId: string,
  quantity: number
): Promise<any> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa(`/store/carts/${cartId}/line-items/${lineItemId}`, {
      //   method: 'POST',
      //   body: JSON.stringify({ quantity }),
      // });
      // return data.cart;
      
      console.warn('Medusa backend configured but using mock data for now');
    } catch (error) {
      console.error('Error updating cart item in Medusa:', error);
    }
  }

  return { success: true };
}

/**
 * Remove item from cart
 * Medusa REST endpoint: DELETE /store/carts/:id/line-items/:line_id
 */
export async function removeFromCart(cartId: string, lineItemId: string): Promise<any> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // const data = await fetchMedusa(`/store/carts/${cartId}/line-items/${lineItemId}`, {
      //   method: 'DELETE',
      // });
      // return data.cart;
      
      console.warn('Medusa backend configured but using mock data for now');
    } catch (error) {
      console.error('Error removing from cart in Medusa:', error);
    }
  }

  return { success: true };
}

/**
 * Create checkout session and get payment URL
 * Medusa REST endpoint: POST /store/carts/:id/payment-sessions
 * Then: POST /store/carts/:id/complete-cart
 * Returns redirect URL for Stripe checkout
 */
export async function createCartCheckout(cartId: string): Promise<string> {
  if (USE_MEDUSA) {
    try {
      // TODO: Uncomment when Medusa is configured
      // Step 1: Initialize payment sessions
      // await fetchMedusa(`/store/carts/${cartId}/payment-sessions`, { method: 'POST' });
      
      // Step 2: Set payment session (assuming Stripe)
      // const payment = await fetchMedusa(`/store/carts/${cartId}/payment-session`, {
      //   method: 'POST',
      //   body: JSON.stringify({ provider_id: 'stripe' }),
      // });
      
      // Step 3: Complete cart and get redirect URL
      // const order = await fetchMedusa(`/store/carts/${cartId}/complete-cart`, {
      //   method: 'POST',
      // });
      
      // return order.data.payment_url || '/cart/checkout/success';
      
      console.warn('Medusa backend configured but using mock data for now');
    } catch (error) {
      console.error('Error creating checkout in Medusa:', error);
    }
  }

  // Mock checkout URL
  return '/cart/checkout/mock-success';
}

/**
 * Transform Medusa product to our Product type
 * Adjust this based on your actual Medusa product schema
 */
function transformMedusaProduct(medusaProduct: any): Product {
  // TODO: Map Medusa product fields to our Product interface
  return {
    id: medusaProduct.id,
    handle: medusaProduct.handle,
    title: medusaProduct.title,
    description: medusaProduct.description,
    price: medusaProduct.variants[0]?.prices[0]?.amount || 0,
    compareAtPrice: medusaProduct.variants[0]?.compare_at_price,
    images: medusaProduct.images?.map((img: any) => img.url) || [],
    category: medusaProduct.collection?.title || 'Uncategorized',
    sizes: medusaProduct.variants?.map((v: any) => v.title) || [],
    colors: medusaProduct.options?.find((o: any) => o.title === 'Color')?.values || [],
    inStock: medusaProduct.variants?.some((v: any) => v.inventory_quantity > 0) || false,
    featured: medusaProduct.metadata?.featured || false,
    tags: medusaProduct.tags?.map((t: any) => t.value) || [],
    material: medusaProduct.metadata?.material,
    care: medusaProduct.metadata?.care,
  };
}

/**
 * Transform Medusa collection to our Collection type
 */
function transformMedusaCollection(medusaCollection: any): Collection {
  // TODO: Map Medusa collection fields to our Collection interface
  return {
    id: medusaCollection.id,
    handle: medusaCollection.handle,
    title: medusaCollection.title,
    description: medusaCollection.metadata?.description || '',
    image: medusaCollection.metadata?.image || '',
    productIds: [], // Will be populated when fetching collection products
  };
}
