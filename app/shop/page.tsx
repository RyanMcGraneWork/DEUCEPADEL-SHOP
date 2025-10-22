'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import FilterBar, { type Filters } from '@/components/FilterBar';
import { mockProducts } from '@/data/mock-products';
import { mensShorts } from '@/data/mens-shorts';
import { mensTshirts } from '@/data/mens-tshirts';
import { matchingSets } from '@/data/matching-sets';

// Convert carousel data to Product format
function convertCarouselToProduct(item: any, category: string, productType: string, prefix: string): any {
  const priceNumber = typeof item.price === 'string' 
    ? parseInt(item.price.replace('€', '').replace('.', '')) 
    : item.price;
  
  return {
    id: `${prefix}-${item.id}`,
    handle: `${prefix}-${item.id.toLowerCase()}`,
    title: item.name || item.title,
    description: item.description,
    price: priceNumber,
    images: [item.image],
    category: category,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Mint', 'Black', 'Navy', 'Grey'],
    inStock: true,
    featured: true,
    tags: [productType, 'new-arrival'],
  };
}

export default function ShopPage() {
  const [mounted, setMounted] = useState(false);
  const searchParams = useSearchParams();
  const categoryParam = mounted ? searchParams.get('category') : null;
  const collectionParam = mounted ? searchParams.get('collection') : null;
  
  const [filters, setFilters] = useState<any>({
    category: undefined,
    tags: undefined,
  });

  // Create combined products from your home page collections
  const homePageProducts = useMemo(() => {
    const products = [
      // Men's Shorts
      ...mensShorts.map(item => convertCarouselToProduct(item, "Men's", 'shorts', 'shorts')),
      // Men's T-Shirts  
      ...mensTshirts.map(item => convertCarouselToProduct(item, "Men's", 'tshirts', 'tshirts')),
      // Matching Sets
      ...matchingSets.map(item => convertCarouselToProduct(item, "Sets", 'matching-sets', 'sets')),
      // Women's Dresses (from mock data)
      ...mockProducts.filter(p => p.category === "Women's" && p.title.includes('Dress')),
    ];
    return products;
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && categoryParam) {
      setFilters(prev => ({ ...prev, category: categoryParam }));
    }
  }, [mounted, categoryParam]);

  // Apply filters
  const filteredProducts = useMemo(() => {
    let result = [...homePageProducts];

    // Filter by category
    if (filters.category && filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    // Filter by tags (for product subtypes)
    if (filters.tags) {
      result = result.filter(p => p.tags?.includes(filters.tags));
    }

    // Filter by size
    if (filters.size) {
      result = result.filter(p => p.sizes?.includes(filters.size));
    }

    // Filter by color
    if (filters.color) {
      result = result.filter(p => 
        p.colors?.some(c => c.toLowerCase().includes(filters.color.toLowerCase()))
      );
    }

    // Filter in stock
    if (filters.inStock) {
      result = result.filter(p => p.inStock);
    }

    // Sort
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          result.sort((a, b) => (b.tags.includes('new-arrival') ? 1 : 0) - (a.tags.includes('new-arrival') ? 1 : 0));
          break;
        case 'popular':
          result.sort((a, b) => (b.tags.includes('bestseller') ? 1 : 0) - (a.tags.includes('bestseller') ? 1 : 0));
          break;
      }
    }

    return result;
  }, [filters, homePageProducts]);

  return (
    <div className="bg-gradient-to-br from-[#F6F6F6] via-[#F0F0F0] to-[#E6E6E6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-black">
            LATEST RELEASES
          </h1>
        </div>

        {/* Category Filter Buttons */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { label: 'ALL', value: undefined },
              { label: 'MENS T-SHIRTS', value: "Men's", subFilter: 'tshirts' },
              { label: 'MENS SHORTS', value: "Men's", subFilter: 'shorts' },
              { label: 'WOMENS DRESSES', value: "Women's" },
              { label: 'MATCHING SETS', value: "Sets" },
              { label: 'COUPLES SETS', value: "Sets", subFilter: 'couples' },
              { label: 'FAMILY SETS', value: "Sets", subFilter: 'family' }
            ].map((categoryItem) => (
              <button
                key={categoryItem.label}
                onClick={() => setFilters(prev => ({ 
                  ...prev, 
                  category: categoryItem.value,
                  tags: categoryItem.subFilter 
                }))}
                className={`px-6 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  filters.category === categoryItem.value
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-gray-100 shadow-sm'
                }`}
              >
                {categoryItem.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-black">FILTER:</span>
            
            {/* Size Filter */}
            <select 
              onChange={(e) => setFilters(prev => ({ ...prev, size: e.target.value || undefined }))}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-black"
            >
              <option value="">SIZE</option>
              <option value="XS">XS</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>

            {/* Color Filter */}
            <select 
              onChange={(e) => setFilters(prev => ({ ...prev, color: e.target.value || undefined }))}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-black"
            >
              <option value="">COLOUR</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
              <option value="Grey">Grey</option>
              <option value="Navy">Navy</option>
              <option value="Mint">Mint</option>
            </select>

            {/* Availability Filter */}
            <select 
              onChange={(e) => setFilters(prev => ({ ...prev, inStock: e.target.value === 'true' ? true : undefined }))}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-black"
            >
              <option value="">AVAILABILITY</option>
              <option value="true">In Stock</option>
              <option value="false">All Products</option>
            </select>

            {/* Product Type */}
            <select 
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value || undefined }))}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-black"
            >
              <option value="">PRODUCT TYPE</option>
              <option value="Men's">Men's</option>
              <option value="Women's">Women's</option>
              <option value="Sets">Sets</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <span className="text-sm font-medium text-black">SORT BY:</span>
            <select 
              onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-black"
            >
              <option value="">FEATURED</option>
              <option value="newest">Newest</option>
              <option value="popular">Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <span className="text-sm text-gray-600">{filteredProducts.length} PRODUCTS</span>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold mb-2 text-black">No products found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or search criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
