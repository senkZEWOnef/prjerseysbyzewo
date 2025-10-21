import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './store.component.html',
  styleUrl: './store.component.scss'
})
export class StoreComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory = 'All';
  categories = ['All', 'BSN', 'Soccer', 'Baseball', 'Tribute'];
  loading = true;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.loadProducts();
    
    // Check for category filter from query params (from home page navigation)
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.filterByCategory(params['category']);
      }
    });
  }

  loadProducts() {
    this.loading = true;
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      this.products = this.productService.getAll();
      this.filteredProducts = [...this.products];
      this.loading = false;
    }, 800);
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    
    if (category === 'All') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.productService.getByCategory(category);
    }
  }

  getProductCountByCategory(category: string): number {
    if (category === 'All') {
      return this.products.length;
    }
    return this.productService.getByCategory(category).length;
  }

  // Track by function for ngFor performance
  trackByProductId(index: number, product: Product): string {
    return product.id;
  }
}