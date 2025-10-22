export interface MatchingSet {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

export const matchingSets: MatchingSet[] = [
  {
    id: 'ms-001',
    name: 'DEUCE | Padel - Couples Victory Set Ocean Blue',
    price: '€189.99',
    image: '/padel_couple_set_73C8D2_product_image.png',
    description: 'Perfect matching set for couples - his & hers performance wear'
  },
  {
    id: 'ms-002',
    name: 'DEUCE | Padel - Family Champion Set Wood Chip',
    price: '€329.99',
    image: '/padel_couple_set_B77466_product_image.png', 
    description: 'Complete family set - 2 adults + 2 kids matching performance gear'
  },
  {
    id: 'ms-003',
    name: 'DEUCE | Padel - Partner Pro Set Deep Sea Navy',
    price: '€179.99',
    image: '/padel_couple_set_234C6A_product_image.png',
    description: 'Padel partner coordination set - matching shorts and tees'
  },
  {
    id: 'ms-004',
    name: 'DEUCE | Padel - Couples Elite Set Mint',
    price: '€199.99',
    image: '/padel_couple_set_70B2B2_product_image (1).png',
    description: 'Premium couples set with advanced moisture-wicking technology'
  },
  {
    id: 'ms-005',
    name: 'DEUCE | Padel - Family Pro Set Royal Blue',
    price: '€349.99',
    image: '/padel_couple_set_6E8CFB_product_image.png',
    description: 'Professional family set - coordinated performance wear for the whole family'
  },
  {
    id: 'ms-006',
    name: 'DEUCE | Padel - Partner Champion Set Sunset Pink',
    price: '€189.99',
    image: '/padel_couple_set_FFA4A4_product_image.png',
    description: 'Championship partner set with UV protection and quick-dry fabric'
  }
];