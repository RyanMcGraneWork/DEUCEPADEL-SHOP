export interface MensTshirt {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

export const mensTshirts: MensTshirt[] = [
  {
    id: 'mt-001',
    name: 'DEUCE | Padel - Performance Plus Tee Mint',
    price: '€64.99',
    image: '/padel_tshirt_70B2B2_product_image.png',
    description: 'Premium active dry fit technology with moisture-wicking properties'
  },
  {
    id: 'mt-002', 
    name: 'DEUCE | Padel -  Technical Performance Tee Salmon Blanco',
    price: '€69.99',
    image: '/padel_tshirt_FFA4A4_product_image.png',
    description: 'Technical performance fabric with anti-odor technology'
  },
  {
    id: 'mt-003',
    name: 'DEUCE | Padel - Pro Series Tee Navy',
    price: '€67.99',
    image: '/padel_tshirt_134686_product_image.png',
    description: 'Pro series with enhanced breathability and comfort fit'
  },
  {
    id: 'mt-004',
    name: 'DEUCE | Padel - Elite Training Tee Ocean Aqua',
    price: '€66.99',
    image: '/padel_tshirt_C4DFDF_product_image.png',
    description: 'Elite training collection with seamless construction'
  },
  {
    id: 'mt-005',
    name: 'DEUCE | Padel - Active Dry Fit Tee Black',
    price: '€71.99',
    image: '/padel_tshirt_black_product_image.png',
    description: 'Champion edition with advanced cooling technology'
  },
  {
    id: 'mt-006',
    name: 'DEUCE | Padel -  Champion Tee Desert Sand',
    price: '€68.99',
    image: '/padel_tshirt_FDF4E3_product_image.png',
    description: 'Performance plus with UV protection and quick-dry fabric'
  },
  {
    id: 'mt-007',
    name: 'DEUCE | Padel - Victory Tee Baby Blue',
    price: '€70.99',
    image: '/padel_tshirt_BBDCE5_product_image.png',
    description: 'Victory collection featuring superior comfort and durability'
  }
];