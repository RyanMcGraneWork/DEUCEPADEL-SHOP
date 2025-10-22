// Mock collections data - Replace with Medusa API when backend is available
export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: string;
  productIds: string[];
}

export const mockCollections: Collection[] = [
  {
    id: 'col-1',
    handle: 'new-arrivals',
    title: 'New Arrivals',
    description: 'The latest additions to our premium padel collection',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80',
    productIds: ['1', '3', '11', '12'],
  },
  {
    id: 'col-2',
    handle: 'bestsellers',
    title: 'Bestsellers',
    description: 'Fan favorites and top-rated performance wear',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1200&q=80',
    productIds: ['1', '2', '3'],
  },
  {
    id: 'col-3',
    handle: 'womens',
    title: "Women's Collection",
    description: 'Performance gear designed specifically for female athletes',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1200&q=80',
    productIds: ['4', '12'],
  },
  {
    id: 'col-4',
    handle: 'mens',
    title: "Men's Collection",
    description: 'Premium sportswear for male padel enthusiasts',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=1200&q=80',
    productIds: ['1', '2', '3', '5', '6', '7', '11'],
  },
  {
    id: 'col-5',
    handle: 'accessories',
    title: 'Accessories',
    description: 'Complete your look with essential padel accessories',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=1200&q=80',
    productIds: ['8', '9', '10'],
  },
  {
    id: 'col-6',
    handle: 'summer-collection',
    title: 'Summer Collection',
    description: 'Lightweight, breathable gear for hot weather performance',
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=1200&q=80',
    productIds: ['6', '8', '4'],
  },
];
