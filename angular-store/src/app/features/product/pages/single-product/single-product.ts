import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../../cart/service';
import { formatIDR } from '../../../../shared/utils/currency';
import { getDiscountPercentage } from '../../../../shared/utils/discount';
import { type Product, dummyProduct } from '../../types';
import { UIButton } from '../../../../shared/components/ui/button/button';

@Component({
  imports: [UIButton, RouterLink],
  selector: 'app-single-product',
  styleUrl: './single-product.css',
  templateUrl: './single-product.html',
})
export class SingleProduct {
  private readonly route = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);

  protected readonly formatIDR = formatIDR;
  protected readonly getDiscountPercentage = getDiscountPercentage;

  protected readonly product = computed<Product | undefined>(() => {
    const slug = this.route.snapshot.paramMap.get('slug');

    return dummyProduct.find(product => product.slug === slug);
  });

  protected onAddToCart(): void {
    const product = this.product();

    if (!product) return;

    this.cartService.addToCart(product);
  }
}
