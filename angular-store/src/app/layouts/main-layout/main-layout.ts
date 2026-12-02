import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UIButton } from '../../shared/components/ui/button/button';
import { CartService } from '../../features/cart/service';
import { LucideUser, LucideShoppingBag } from '@lucide/angular'

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink, RouterOutlet, UIButton, LucideUser, LucideShoppingBag],
  selector: 'app-main-layout',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  protected searchQuery = signal('');
  private readonly cartService = inject(CartService);
  protected readonly totalItems = this.cartService.totalItems;
  protected readonly currentYear = new Date().getFullYear();
}
