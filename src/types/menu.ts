export type MenuCategory = 'Main' | 'Burgers & Wraps' | 'Sides' | 'Drinks & Combos';

export type FilterKey =
  | 'All'
  | 'Main'
  | 'Rice & Yam'
  | 'Burgers & Wraps'
  | 'Sides'
  | 'Custom';

export interface DishItem {
  id: string;
  name: string;
  category: MenuCategory;
  subGroup: 'rice' | 'yam' | 'spaghetti' | 'fries' | 'wraps' | 'burgers' | 'sides' | 'custom';
  description: string;
  priceRegular: number;
  priceLarge?: number;
  image: string;
  highlight?: string;
  popular?: boolean;
  rating: number;
  reviewCount: string;
  isCustom?: boolean;
}

export interface CartItem {
  cartKey: string;
  dishId: string;
  name: string;
  size: 'Regular' | 'Large';
  unitPrice: number;
  quantity: number;
  image: string;
  note?: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  image: string;
  dishId: string;
  ctaLabel: string;
}
