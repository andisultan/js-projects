import { computed, Injectable, signal } from '@angular/core';
import type { Product } from '../product/types';
import type { CartItem } from './item';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);
  readonly items = this.cartItems.asReadonly();
  readonly totalItems = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  readonly totalProducts = computed(() => this.cartItems().length);
  readonly totalPrice = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.product.sellPrice * item.quantity,
      0
    )
  );

  addToCart(product: Product): void {
    if (product.stock <= 0) return;

    this.cartItems.update((items) => {
      const existingItem = items.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return items.map((item) => {
          if (item.product.id !== product.id) return item;

          const nextQuantity = Math.min(
            item.quantity + 1,
            product.stock
          );

          return {
            ...item,
            quantity: nextQuantity,
          };
        });
      }

      return [...items, { product, quantity: 1 }];
    });
  }

  removeFromCart(productId: Product['id']): void {
    this.cartItems.update((items) =>
      items.filter((item) => item.product.id !== productId)
    );
  }

  updateQuantity(productId: Product['id'], quantity: number): void {
    this.cartItems.update((items) =>
      items
        .map((item) => {
          if (item.product.id !== productId) return item;

          const nextQuantity = Math.min(
            Math.floor(quantity),
            item.product.stock
          );

          return {
            ...item,
            quantity: nextQuantity,
          };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  isInCart(productId: Product['id']): boolean {
    return this.cartItems().some(
      (item) => item.product.id === productId
    );
  }
}