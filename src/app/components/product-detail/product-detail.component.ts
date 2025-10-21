import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf, DecimalPipe, SlicePipe, Location } from '@angular/common';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [NgIf, DecimalPipe, SlicePipe, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  loading = true;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (!slug) {
      this.router.navigate(['/']);
      return;
    }

    this.loading = true;
    const product = this.productService.getBySlug(slug);
    if (product) {
      this.product = product;
      this.loading = false;
    } else {
      this.notFound = true;
      this.loading = false;
    }
  }

  goBack(): void {
    this.location.back();
  }

  addToCart(): void {
    // Placeholder for future cart functionality
    alert(`Added "${this.product?.title}" to cart!`);
  }
}
