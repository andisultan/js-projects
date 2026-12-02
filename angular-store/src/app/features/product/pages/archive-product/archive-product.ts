import { Component, signal } from '@angular/core';
import { type Product, dummyProduct } from '../../types';
import { ProductItem } from '../../components/product-item/product-item';

@Component({
  imports: [ProductItem],
  selector: 'app-archive-product',
  styleUrl: './archive-product.css',
  templateUrl: './archive-product.html',
})
export class ArchiveProduct {
  protected readonly products = signal<Product[]>(dummyProduct);
}
