import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, SlicePipe, DecimalPipe } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, NgIf, SlicePipe, DecimalPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input() product!: Product;
}
