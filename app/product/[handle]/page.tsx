'use client';

import { useState } from 'react';
import { use } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductByHandle } from '@/lib/medusa';
import { formatPrice, getDiscountPercentage } from '@/lib/utils';
import { useCart } from '@/hooks/useCart';
import ProductGallery from '@/components/ProductGallery';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import WishlistButton from '@/components/WishlistButton';

export default function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const resolvedParams = use(params);
  const [product, setProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  // Load product data
  useState(() => {
    getProductByHandle(resolvedParams.handle).then((data) => {
      if (!data) {
        setLoading(false);
        return;
      }
      setProduct(data);
      setSelectedSize(data.sizes[0]);
      setSelectedColor(data.colors[0]);
      setLoading(false);
    });
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-orange"></div>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercentage = hasDiscount
    ? getDiscountPercentage(product.price, product.compareAtPrice!)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
    // Show success message (could use Toast component here)
    alert('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-8">
        <Link href="/" className="text-gray-500 hover:text-brand-orange">Home</Link>
        <span className="text-gray-400">/</span>
        <Link href="/shop" className="text-gray-500 hover:text-brand-orange">Shop</Link>
        <span className="text-gray-400">/</span>
        <span className="text-brand-slate dark:text-white">{product.title}</span>
      </nav>

      {/* Product Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Gallery */}
        <div>
          <ProductGallery images={product.images} title={product.title} />
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{product.category}</p>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.title}</h1>
            </div>
            <WishlistButton productId={product.id} />
          </div>

          {/* Badges */}
          <div className="flex gap-2 mb-4">
            {hasDiscount && <Badge variant="sale">-{discountPercentage}%</Badge>}
            {product.tags.includes('new-arrival') && <Badge variant="new">New</Badge>}
            {product.tags.includes('bestseller') && <Badge variant="bestseller">Bestseller</Badge>}
          </div>

          {/* Price */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-brand-slate dark:text-white">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xl text-gray-400 line-through">
                {formatPrice(product.compareAtPrice!)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <label className="font-semibold">Size</label>
              <Link href="/size-guide" className="text-sm text-brand-orange hover:underline">
                Size Guide
              </Link>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {product.sizes.map((size: string) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 px-4 rounded-lg border-2 font-semibold transition-all ${
                    selectedSize === size
                      ? 'border-brand-orange bg-brand-orange text-white'
                      : 'border-gray-300 dark:border-gray-600 hover:border-brand-orange'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <label className="font-semibold mb-3 block">Color: {selectedColor}</label>
            <div className="flex gap-3">
              {product.colors.map((color: string) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all ${
                    selectedColor === color
                      ? 'border-brand-orange bg-brand-orange/10'
                      : 'border-gray-300 dark:border-gray-600 hover:border-brand-orange'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="font-semibold mb-3 block">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center text-xl"
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center text-xl"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="space-y-3 mb-8">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
            <Button variant="outline" size="lg" className="w-full">
              Buy Now
            </Button>
          </div>

          {/* Product Details */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
            {product.material && (
              <div>
                <h3 className="font-semibold mb-1">Material</h3>
                <p className="text-gray-600 dark:text-gray-400">{product.material}</p>
              </div>
            )}
            {product.care && (
              <div>
                <h3 className="font-semibold mb-1">Care Instructions</h3>
                <p className="text-gray-600 dark:text-gray-400">{product.care}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-brand-slate-dark border-t border-gray-200 dark:border-gray-700 p-4 lg:hidden z-30 shadow-lg">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-xl font-bold">{formatPrice(product.price)}</p>
          </div>
          <Button variant="primary" size="lg" className="flex-1" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
