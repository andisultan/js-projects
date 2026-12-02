import { Component, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../types';
import { formatIDR } from '../../../../shared/utils/currency';
import { getDiscountPercentage } from '../../../../shared/utils/discount';
import { CartService } from '../../../cart/service';
import { UIButton } from '../../../../shared/components/ui/button/button';

@Component({
  imports: [RouterLink, UIButton],
  selector: 'app-product-item',
  styleUrl: './product-item.css',
  templateUrl: './product-item.html',
})
export class ProductItem {
  private readonly cartService = inject(CartService);
  readonly product = input.required<Product>();
  protected readonly formatIDR = formatIDR;
  protected readonly getDiscountPercentage = getDiscountPercentage;
  protected onAddToCart(): void {
    this.cartService.addToCart(this.product());
  }
}
