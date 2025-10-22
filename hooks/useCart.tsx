'use client';

/**
 * Shopping Cart Context and Hook
 * Manages cart state with localStorage persistence
 * 
 * TODO: When integrating with Medusa:
 * - Replace localStorage with Medusa cart API
 * - Use cart ID from Medusa createCart() endpoint
 * - Sync cart state with backend on every operation
 */

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { type Product } from '@/data/mock-products';
import { trackEvent } from '@/lib/analytics';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  variantId?: string; // Will be used when integrating with Medusa
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  getTax: () => number;
  getSubtotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'deuce-padel-cart';
const TAX_RATE = 0.05; // 5% tax rate (stub)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      try {
        const parsedItems = JSON.parse(stored);
        setItems(Array.isArray(parsedItems) ? parsedItems : []);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setItems([]);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, mounted]);

  const addToCart = (
    product: Product,
    quantity: number,
    size: string,
    color: string
  ) => {
    setItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        // Update quantity of existing item
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        // Add new item
        return [
          ...prevItems,
          {
            product,
            quantity,
            selectedSize: size,
            selectedColor: color,
          },
        ];
      }
    });

    // Track analytics
    trackEvent({
      event: 'add_to_cart',
      product_id: product.id,
      product_name: product.title,
      price: product.price / 100,
      quantity,
      size,
      color,
    });

    // TODO: When integrating with Medusa, call addToCart API
    // await addToCart(cartId, variantId, quantity);
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setItems(prevItems =>
      prevItems.filter(
        item =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      )
    );

    // Track analytics
    trackEvent({
      event: 'remove_from_cart',
      product_id: productId,
    });

    // TODO: When integrating with Medusa, call removeFromCart API
  };

  const updateQuantity = (
    productId: string,
    size: string,
    color: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );

    // TODO: When integrating with Medusa, call updateCartItem API
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  const getSubtotal = () => {
    return Array.isArray(items) ? items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0) : 0;
  };

  const getTax = () => {
    return Math.round(getSubtotal() * TAX_RATE);
  };

  const getCartTotal = () => {
    return getSubtotal() + getTax();
  };

  const getCartCount = () => {
    return Array.isArray(items) ? items.reduce((count, item) => count + item.quantity, 0) : 0;
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return <CartContext.Provider value={{
      items: [],
      addToCart: () => {},
      removeFromCart: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      getCartTotal: () => 0,
      getCartCount: () => 0,
      getTax: () => 0,
      getSubtotal: () => 0,
    }}>{children}</CartContext.Provider>;
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        getTax,
        getSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
