export type ListingType = 'rent' | 'sale';

export interface Property {
  id: number;
  title: string;
  area: string;
  type: ListingType;
  /** Rent: monthly rent in BDT. Sale: total price in BDT. Used for budget filtering. */
  priceValue: number;
  /** Human-readable price, e.g. "৳45,000 /month" or "৳1.85 crore". */
  priceLabel: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
}

export interface FilterState {
  area: string;
  type: ListingType | 'all';
  maxBudget: number;
}
