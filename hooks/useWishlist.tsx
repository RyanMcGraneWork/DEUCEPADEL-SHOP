'use client';

/**
 * Wishlist Hook
 * Manages wishlist with localStorage persistence
 * 
 * TODO: Can be extended to use Supabase or Medusa customer wishlists
 */

import { useState, useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

const WISHLIST_STORAGE_KEY = 'deuce-padel-wishlist';

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (stored) {
      try {
        setWishlist(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading wishlist:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist, mounted]);

  const addToWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) return prev;
      trackEvent({ event: 'add_to_wishlist', product_id: productId });
      return [...prev, productId];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(prev => {
      trackEvent({ event: 'remove_from_wishlist', product_id: productId });
      return prev.filter(id => id !== productId);
    });
  };

  const toggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  };
}
