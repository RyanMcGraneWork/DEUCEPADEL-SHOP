'use client';

import { useState } from 'react';

interface FilterBarProps {
  onFilterChange: (filters: Filters) => void;
}

export interface Filters {
  category?: string;
  priceRange?: [number, number];
  size?: string;
  color?: string;
  inStock?: boolean;
  sortBy?: 'price-asc' | 'price-desc' | 'newest' | 'popular';
}

const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const colors = ['Black', 'White', 'Pink', 'Orange', 'Mint', 'Lavender', 'Slate'];

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const [filters, setFilters] = useState<Filters>({});
  const [showFilters, setShowFilters] = useState(false);

  const updateFilter = (key: keyof Filters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    if (value === 'All' || value === '') {
      delete newFilters[key];
    }
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    onFilterChange({});
  };

  return (
    <div className="bg-white dark:bg-brand-slate-dark rounded-xl shadow-md p-4 mb-6">
      {/* Mobile Filter Toggle */}
      <div className="flex items-center justify-between mb-4 lg:hidden">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-brand-slate dark:text-white font-semibold"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters
        </button>
        <button
          onClick={clearFilters}
          className="text-sm text-brand-pink hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Filter Options */}
      <div className={`space-y-4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold text-brand-slate dark:text-white mb-2">
              Category
            </label>
            <select
              value={filters.category || 'All'}
              onChange={(e) => updateFilter('category', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-brand-slate text-brand-slate dark:text-white focus:ring-2 focus:ring-brand-orange"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Size Filter */}
          <div>
            <label className="block text-sm font-semibold text-brand-slate dark:text-white mb-2">
              Size
            </label>
            <select
              value={filters.size || ''}
              onChange={(e) => updateFilter('size', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-brand-slate text-brand-slate dark:text-white focus:ring-2 focus:ring-brand-orange"
            >
              <option value="">All Sizes</option>
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          {/* Color Filter */}
          <div>
            <label className="block text-sm font-semibold text-brand-slate dark:text-white mb-2">
              Color
            </label>
            <select
              value={filters.color || ''}
              onChange={(e) => updateFilter('color', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-brand-slate text-brand-slate dark:text-white focus:ring-2 focus:ring-brand-orange"
            >
              <option value="">All Colors</option>
              {colors.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-semibold text-brand-slate dark:text-white mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy || ''}
              onChange={(e) => updateFilter('sortBy', e.target.value as any)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-brand-slate text-brand-slate dark:text-white focus:ring-2 focus:ring-brand-orange"
            >
              <option value="">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* In Stock Toggle */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="inStock"
            checked={filters.inStock || false}
            onChange={(e) => updateFilter('inStock', e.target.checked)}
            className="w-4 h-4 rounded text-brand-orange focus:ring-brand-orange"
          />
          <label htmlFor="inStock" className="text-sm text-brand-slate dark:text-white">
            In Stock Only
          </label>
        </div>

        {/* Clear Filters (Desktop) */}
        <button
          onClick={clearFilters}
          className="hidden lg:block text-sm text-brand-pink hover:underline"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}
