import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductCard from '@/components/ProductCard';
import { type Product } from '@/data/mock-products';

// Mock Next.js modules
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: any) => <a href={href}>{children}</a>,
}));

// Mock useWishlist hook
jest.mock('@/hooks/useWishlist', () => ({
  useWishlist: () => ({
    isInWishlist: jest.fn(() => false),
    toggleWishlist: jest.fn(),
  }),
}));

const mockProduct: Product = {
  id: '1',
  handle: 'test-product',
  title: 'Test Performance Tee',
  description: 'A test product description',
  price: 4999,
  compareAtPrice: 5999,
  images: ['https://example.com/image.jpg'],
  category: 'Tops',
  sizes: ['S', 'M', 'L'],
  colors: ['Black', 'White'],
  inStock: true,
  featured: true,
  tags: ['new-arrival', 'bestseller'],
  material: '100% Cotton',
  care: 'Machine wash',
};

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('Test Performance Tee')).toBeInTheDocument();
    expect(screen.getByText('Tops')).toBeInTheDocument();
    expect(screen.getByText('€49.99')).toBeInTheDocument();
    expect(screen.getByText('€59.99')).toBeInTheDocument();
  });

  it('displays discount badge when compareAtPrice is higher', () => {
    render(<ProductCard product={mockProduct} />);

    // Discount percentage: (5999 - 4999) / 5999 * 100 ≈ 17%
    expect(screen.getByText('-17%')).toBeInTheDocument();
  });

  it('displays new arrival badge when product has new-arrival tag', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('displays bestseller badge when product has bestseller tag', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('Bestseller')).toBeInTheDocument();
  });

  it('displays featured badge when product is featured', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('Featured')).toBeInTheDocument();
  });

  it('displays out of stock message when product is not in stock', () => {
    const outOfStockProduct = { ...mockProduct, inStock: false };
    render(<ProductCard product={outOfStockProduct} />);

    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });

  it('renders product link with correct handle', () => {
    render(<ProductCard product={mockProduct} />);

    const links = screen.getAllByRole('link');
    const productLink = links.find(link => link.getAttribute('href') === '/product/test-product');
    expect(productLink).toBeInTheDocument();
  });

  it('displays product colors', () => {
    render(<ProductCard product={mockProduct} />);

    const colorElements = screen.getAllByTitle(/Black|White/);
    expect(colorElements.length).toBeGreaterThan(0);
  });
});
