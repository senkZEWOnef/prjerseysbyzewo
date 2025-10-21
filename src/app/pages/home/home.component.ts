import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  bestSellers: Product[] = [];
  
  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadBestSellers();
  }

  loadBestSellers() {
    // Get first 3 products as "best sellers" for demo
    const allProducts = this.productService.getAll();
    this.bestSellers = allProducts.slice(0, 3);
  }

  // Category navigation
  navigateToCategory(category: string) {
    this.router.navigate(['/store'], { queryParams: { category } });
  }

  // Category counts
  getBSNCount(): number {
    return this.productService.getByCategory('BSN').length;
  }

  getSoccerCount(): number {
    return this.productService.getByCategory('Soccer').length;
  }

  getBaseballCount(): number {
    return this.productService.getByCategory('Baseball').length;
  }

  getTributeCount(): number {
    return this.productService.getByCategory('Tribute').length;
  }

  // Track by function for ngFor performance
  trackByProductId(index: number, product: Product): string {
    return product.id;
  }
}