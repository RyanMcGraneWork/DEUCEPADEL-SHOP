'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { type Product } from '@/data/mock-products';
import { formatPrice, getDiscountPercentage } from '@/lib/utils';
import Badge from './Badge';
import WishlistButton from './WishlistButton';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

// Helper function to get color classes
function getColorClass(color: string): string {
  const colorLower = color.toLowerCase();
  if (colorLower.includes('black')) return 'bg-black';
  if (colorLower.includes('white')) return 'bg-white';
  if (colorLower.includes('pink')) return 'bg-pink';
  if (colorLower.includes('orange')) return 'bg-orange';
  if (colorLower.includes('mint')) return 'bg-mint';
  return 'bg-slate';
}

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? getDiscountPercentage(product.price, product.compareAtPrice!)
    : 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`group relative bg-white backdrop-blur-sm border border-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 ${mounted ? 'animate-fade-in' : ''}`}>
      {/* Image Container - Much shorter for compact view */}
      <div className={`block relative ${compact ? 'aspect-[4/3.2]' : 'aspect-[4/3.2]'} overflow-hidden bg-gray-100`}>
        <Link href={`/product/${product.handle}`}>
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
        
        {/* Badges */}
        <div className={`absolute ${compact ? 'top-2 left-2' : 'top-3 left-3'} flex flex-col gap-1`}>
          {hasDiscount && (
            <Badge variant="sale">-{discountPercentage}%</Badge>
          )}
          {product.tags.includes('new-arrival') && (
            <Badge variant="new">New</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <div className={`absolute ${compact ? 'top-2 right-2' : 'top-3 right-3'}`}>
          <WishlistButton productId={product.id} />
        </div>

        {/* Quick View on Hover */}
        {!compact && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3">
            <Link 
              href={`/product/${product.handle}`}
              className="block w-full bg-gradient-to-r from-gray-900 to-black text-white py-2 px-4 rounded-lg text-center font-semibold hover:scale-105 transition-all duration-300 text-sm"
            >
              Quick View
            </Link>
          </div>
        )}
      </div>

      {/* Product Info - Reduced padding */}
      <div className={compact ? 'p-3' : 'p-3'}>
        <div>
          <p className={`${compact ? 'text-xs' : 'text-xs'} text-gray-600 mb-1`}>{product.category}</p>
          <Link href={`/product/${product.handle}`}>
            <h3 className={`font-semibold ${compact ? 'text-sm mb-1' : 'text-sm mb-1'} text-black group-hover:text-gray-700 transition-colors line-clamp-2`}>
              DEUCE | Padel - {product.title}
            </h3>
          </Link>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-1">
          <span className={`${compact ? 'text-base' : 'text-base'} font-bold text-black`}>
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-500 line-through">
              {formatPrice(product.compareAtPrice!)}
            </span>
          )}
        </div>

        {/* Colors - Only show in non-compact mode */}
        {!compact && product.colors.length > 0 && (
          <div className="flex gap-2 mb-1">
            {product.colors.slice(0, 4).map((color, idx) => {
              const colorClass = getColorClass(color);
              return (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded-full border-2 border-gray-300 shadow-sm hover:scale-110 transition-transform cursor-pointer ${colorClass}`}
                  title={color}
                />
              );
            })}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-600 self-center">+{product.colors.length - 4}</span>
            )}
          </div>
        )}

        {/* Stock Status */}
        {!product.inStock && (
          <p className="text-xs text-red-600 font-semibold bg-red-50 px-2 py-1 rounded inline-block">Out of Stock</p>
        )}
      </div>
    </div>
  );
}
