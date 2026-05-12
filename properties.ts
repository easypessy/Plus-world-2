export type PropertyType = 'Villa' | 'Penthouse' | 'Duplex' | 'Estate' | 'Terrace';
export type Location = 'Lekki' | 'Victoria Island' | 'Ibeju-Lekki' | 'Banana Island';
export type InvestmentPotential = 'High' | 'Premium' | 'Ultra';

export interface Property {
  id: string;
  title: string;
  location: Location;
  address: string;
  price: number;
  currency: string;
  type: PropertyType;
  investmentPotential: InvestmentPotential;
  roi: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  hoverImage: string;
  verified: boolean;
  featured: boolean;
  videoUrl?: string;
  amenities: string[];
  description: string;
  yearBuilt: number;
  parkingSpaces: number;
}

export const properties: Property[] = [
  {
    id: 'pw-001',
    title: 'The Meridian Residence',
    location: 'Victoria Island',
    address: '14 Adeola Odeku Street, Victoria Island, Lagos',
    price: 4500000,
    currency: 'USD',
    type: 'Penthouse',
    investmentPotential: 'Ultra',
    roi: 18.4,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8200,
    image: '/images/prop-2.jpg',
    hoverImage: '/images/prop-5.jpg',
    verified: true,
    featured: true,
    amenities: ['Infinity Pool', 'Private Gym', 'Concierge', 'Smart Home', 'Panic Room', 'Wine Cellar'],
    description: 'A crown jewel atop Victoria Island\'s most prestigious address. Floor-to-ceiling glass frames the Atlantic horizon in every direction.',
    yearBuilt: 2024,
    parkingSpaces: 4,
  },
  {
    id: 'pw-002',
    title: 'Emerald Court Estate',
    location: 'Lekki',
    address: 'Lekki Phase 1, Lagos',
    price: 2800000,
    currency: 'USD',
    type: 'Villa',
    investmentPotential: 'Premium',
    roi: 14.7,
    bedrooms: 6,
    bathrooms: 7,
    sqft: 12000,
    image: '/images/prop-1.jpg',
    hoverImage: '/images/prop-3.jpg',
    verified: true,
    featured: true,
    amenities: ['Private Pool', 'Home Theatre', 'Staff Quarters', 'Generator House', 'Garden', 'Gym'],
    description: 'An architectural statement of understated opulence. Set within a gated community with 24/7 security, this villa redefines Lagos luxury.',
    yearBuilt: 2023,
    parkingSpaces: 6,
  },
  {
    id: 'pw-003',
    title: 'Ibeju Coastal Manor',
    location: 'Ibeju-Lekki',
    address: 'Ibeju-Lekki Free Trade Zone Corridor, Lagos',
    price: 3200000,
    currency: 'USD',
    type: 'Estate',
    investmentPotential: 'Ultra',
    roi: 22.1,
    bedrooms: 7,
    bathrooms: 8,
    sqft: 18500,
    image: '/images/prop-4.jpg',
    hoverImage: '/images/prop-1.jpg',
    verified: true,
    featured: true,
    amenities: ['Beachfront Access', 'Private Jetty', 'Helipad', 'Guest House', 'Tennis Court', 'Spa'],
    description: 'The future of Lagos luxury. Positioned within Nigeria\'s fastest-growing corridor, this beachfront manor offers unmatched investment potential.',
    yearBuilt: 2025,
    parkingSpaces: 10,
  },
  {
    id: 'pw-004',
    title: 'The Ivory Terrace',
    location: 'Lekki',
    address: 'Lekki Phase 2, Lagos',
    price: 1650000,
    currency: 'USD',
    type: 'Terrace',
    investmentPotential: 'High',
    roi: 12.3,
    bedrooms: 4,
    bathrooms: 5,
    sqft: 5400,
    image: '/images/prop-3.jpg',
    hoverImage: '/images/prop-5.jpg',
    verified: true,
    featured: false,
    amenities: ['Shared Pool', 'Gym', 'Concierge', 'Smart Home', 'Roof Terrace'],
    description: 'Refined contemporary living in Lekki\'s most sought-after enclave. Every detail curated for the modern executive lifestyle.',
    yearBuilt: 2024,
    parkingSpaces: 3,
  },
  {
    id: 'pw-005',
    title: 'Banana Island Crown',
    location: 'Banana Island',
    address: 'Banana Island, Ikoyi, Lagos',
    price: 7900000,
    currency: 'USD',
    type: 'Villa',
    investmentPotential: 'Ultra',
    roi: 16.8,
    bedrooms: 8,
    bathrooms: 10,
    sqft: 22000,
    image: '/images/prop-5.jpg',
    hoverImage: '/images/prop-2.jpg',
    verified: true,
    featured: false,
    amenities: ['Lagoon View', 'Private Beach', 'Cinema Room', 'Smart Automation', 'Panic Suite', 'Chef Kitchen'],
    description: 'Africa\'s most exclusive address. A private island retreat where diplomats and global executives call home.',
    yearBuilt: 2023,
    parkingSpaces: 8,
  },
  {
    id: 'pw-006',
    title: 'Serenity Heights',
    location: 'Victoria Island',
    address: 'Plot 15, Ozumba Mbadiwe Avenue, Victoria Island',
    price: 2100000,
    currency: 'USD',
    type: 'Duplex',
    investmentPotential: 'Premium',
    roi: 15.2,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 7200,
    image: '/images/prop-2.jpg',
    hoverImage: '/images/prop-4.jpg',
    verified: false,
    featured: false,
    amenities: ['Rooftop Pool', 'Sky Lounge', 'Private Elevator', 'Smart Home', 'Gym'],
    description: 'Elevated living redefined. A bespoke duplex offering panoramic views of Victoria Island\'s glittering skyline.',
    yearBuilt: 2025,
    parkingSpaces: 4,
  },
];

export const stats = [
  { value: 'N2.4T+', label: 'Total Portfolio Value' },
  { value: '340+', label: 'Properties Sold' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '12+', label: 'Years of Excellence' },
];

export const locations: Location[] = ['Lekki', 'Victoria Island', 'Ibeju-Lekki', 'Banana Island'];
export const propertyTypes: PropertyType[] = ['Villa', 'Penthouse', 'Duplex', 'Estate', 'Terrace'];
export const investmentLevels: InvestmentPotential[] = ['High', 'Premium', 'Ultra'];
