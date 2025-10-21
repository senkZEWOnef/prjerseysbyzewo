import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    // BSN Teams (Puerto Rican Basketball League)
    { 
      id: 'bsn-1', 
      team: 'Vaqueros de Bayamón', 
      title: 'Vaqueros Home Jersey', 
      number: 7, 
      price: 39.99, 
      color: '#1a237e', 
      slug: 'vaqueros-home', 
      description: 'Classic Vaqueros home jersey with authentic team colors',
      category: 'BSN',
      sport: 'Basketball'
    },
    { 
      id: 'bsn-2', 
      team: 'Capitanes de Arecibo', 
      title: 'Capitanes Classic', 
      number: 12, 
      price: 42.00, 
      color: '#b71c1c', 
      slug: 'capitanes-classic', 
      description: 'Premium Capitanes jersey - legendary team style',
      category: 'BSN',
      sport: 'Basketball'
    },
    { 
      id: 'bsn-3', 
      team: 'Leones de Ponce', 
      title: 'Leones Away Jersey', 
      number: 23, 
      price: 38.99, 
      color: '#ff8f00', 
      slug: 'leones-away', 
      description: 'Official Leones away jersey in team orange',
      category: 'BSN',
      sport: 'Basketball'
    },
    { 
      id: 'bsn-4', 
      team: 'Indios de Mayagüez', 
      title: 'Indios Home Jersey', 
      number: 10, 
      price: 41.50, 
      color: '#2e7d32', 
      slug: 'indios-home', 
      description: 'Traditional Indios home jersey in forest green',
      category: 'BSN',
      sport: 'Basketball'
    },
    
    // Soccer Teams
    { 
      id: 'soc-1', 
      team: 'PR Soccer Club', 
      title: 'Puerto Rico FC Tribute', 
      price: 28.00, 
      color: '#1976d2', 
      slug: 'pr-soccer-tribute', 
      description: 'Fan jersey honoring Puerto Rico\'s professional soccer legacy',
      category: 'Soccer',
      sport: 'Soccer'
    },
    { 
      id: 'soc-2', 
      team: 'Bayamón FC', 
      title: 'Local Soccer Jersey', 
      number: 9, 
      price: 32.00, 
      color: '#388e3c', 
      slug: 'bayamon-fc', 
      description: 'Support local soccer with this Bayamón FC style jersey',
      category: 'Soccer',
      sport: 'Soccer'
    },

    // Tribute Jerseys (using numbers only for trademark safety)
    { 
      id: 'tribute-1', 
      team: 'Puerto Rico Tribute', 
      title: 'Number 21 Legacy', 
      number: 21, 
      price: 45.00, 
      color: '#000000', 
      slug: 'tribute-21', 
      description: 'Tribute jersey celebrating Puerto Rican baseball greatness',
      category: 'Tribute',
      sport: 'Baseball'
    },
    { 
      id: 'tribute-2', 
      team: 'Boxing Legend', 
      title: 'Number 1 Champion', 
      number: 1, 
      price: 48.00, 
      color: '#d32f2f', 
      slug: 'boxing-tribute', 
      description: 'Honor Puerto Rican boxing champions with this tribute tee',
      category: 'Tribute',
      sport: 'Boxing'
    },

    // Baseball
    { 
      id: 'baseball-1', 
      team: 'Cangrejeros de Santurce', 
      title: 'Cangrejeros Home', 
      number: 15, 
      price: 36.00, 
      color: '#ff5722', 
      slug: 'cangrejeros-home', 
      description: 'Classic Cangrejeros jersey in team orange',
      category: 'Baseball',
      sport: 'Baseball'
    }
  ];

  constructor() { }

  getAll(): Product[] {
    return this.products;
  }

  getBySlug(slug: string): Product | undefined {
    return this.products.find(p => p.slug === slug);
  }

  getByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }
}
