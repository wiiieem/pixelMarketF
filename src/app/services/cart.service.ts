import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../core/models/purchase.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage(): void {
    const cartStr = localStorage.getItem('cart');
    if (cartStr) {
      this.cartItemsSubject.next(JSON.parse(cartStr));
    }
  }

  private saveCartToStorage(items: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(items));
    this.cartItemsSubject.next(items);
  }

  addToCart(item: CartItem): void {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find((i) => i.asset.id === item.asset.id);

    if (existingItem) {
      existingItem.quantity += item.quantity;
      this.saveCartToStorage([...currentItems]);
    } else {
      this.saveCartToStorage([...currentItems, item]);
    }
  }

  removeFromCart(assetId: number): void {
    const currentItems = this.cartItemsSubject.value;
    const newItems = currentItems.filter((item) => item.asset.id !== assetId);
    this.saveCartToStorage(newItems);
  }

  updateQuantity(assetId: number, quantity: number): void {
    const currentItems = this.cartItemsSubject.value;
    const item = currentItems.find((i) => i.asset.id === assetId);
    if (item) {
      item.quantity = quantity;
      this.saveCartToStorage([...currentItems]);
    }
  }

  clearCart(): void {
    this.saveCartToStorage([]);
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  getTotalPrice(): number {
    return this.cartItemsSubject.value.reduce((total, item) => {
      const price = item.asset.price || 0; // ✅ Corrigé ici
      return total + price * item.quantity;
    }, 0);
  }

  getItemCount(): number {
    return this.cartItemsSubject.value.reduce(
      (count, item) => count + item.quantity,
      0,
    );
  }
}
