export interface Product {
  id: string;
  team: string;
  title: string;
  number?: number;
  price: number;
  color?: string;       // hex or css color for mockup
  image?: string;       // optional real image path in /assets
  slug?: string;
  description?: string;
  category?: 'BSN' | 'Soccer' | 'Tribute' | 'Baseball';
  sport?: string;
}
