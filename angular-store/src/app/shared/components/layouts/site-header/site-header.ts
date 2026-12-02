import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UIButton } from '../../ui/button/button';
import { CartService } from '../../../../features/cart/service';

@Component({
  imports: [FormsModule, RouterLink, UIButton],
  selector: 'app-site-header',
  templateUrl: './site-header.html',
})
export class SiteHeader {
  protected searchQuery = signal('');
  private readonly cartService = inject(CartService);
  protected readonly totalItems = this.cartService.totalItems;
}
