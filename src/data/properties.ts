import type { Property } from '../types';

export const properties: Property[] = [
  {
    id: 1,
    title: 'Sunny 3BHK Apartment',
    area: 'Dhanmondi',
    type: 'rent',
    priceValue: 45000,
    priceLabel: '৳45,000 /month',
    beds: 3,
    baths: 2,
    sqft: 1450,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
  },
  {
    id: 2,
    title: 'Family Flat near Lake',
    area: 'Uttara',
    type: 'rent',
    priceValue: 28000,
    priceLabel: '৳28,000 /month',
    beds: 3,
    baths: 2,
    sqft: 1200,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
  },
  {
    id: 3,
    title: 'Modern Studio Apartment',
    area: 'Mirpur',
    type: 'rent',
    priceValue: 15000,
    priceLabel: '৳15,000 /month',
    beds: 1,
    baths: 1,
    sqft: 550,
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
  },
  {
    id: 4,
    title: 'Luxury Penthouse',
    area: 'Banani',
    type: 'sale',
    priceValue: 18500000,
    priceLabel: '৳1.85 crore',
    beds: 4,
    baths: 4,
    sqft: 3200,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
  },
  {
    id: 5,
    title: 'Bright 2BHK with Balcony',
    area: 'Dhanmondi',
    type: 'sale',
    priceValue: 8200000,
    priceLabel: '৳82 lakh',
    beds: 2,
    baths: 2,
    sqft: 980,
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
  },
  {
    id: 6,
    title: 'Quiet Residential Flat',
    area: 'Uttara',
    type: 'sale',
    priceValue: 6800000,
    priceLabel: '৳68 lakh',
    beds: 3,
    baths: 2,
    sqft: 1150,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
  },
];

export const areas: string[] = [
  'all',
  ...Array.from(new Set(properties.map((p) => p.area))),
];

export interface BudgetOption {
  label: string;
  value: number;
}

export const budgetOptions: BudgetOption[] = [
  { label: 'Any Budget', value: 999999999 },
  { label: 'Up to ৳30,000 /mo', value: 30000 },
  { label: 'Up to ৳60,000 /mo', value: 60000 },
  { label: 'Up to ৳90 lakh', value: 9000000 },
  { label: 'Up to ৳2 crore', value: 20000000 },
];
