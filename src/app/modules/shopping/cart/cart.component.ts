import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart',
  template: `
    <div class="cart-page">
      <div class="container">
        <h1>🛒 Mon Panier</h1>

        <div class="cart-content" *ngIf="cartItems.length > 0; else emptyCart">
          <!-- Cart Items -->
          <div class="cart-items">
            <div class="cart-item" *ngFor="let item of cartItems">
              <div class="item-info">
                <div class="item-image">
                  <img
                    [src]="
                      item.asset.thumbnailUrl || 'assets/default-thumbnail.png'
                    "
                    [alt]="item.asset.title"
                  />
                </div>
                <div class="item-details">
                  <h3 class="item-title">{{ item.asset.title }}</h3>
                  <div class="item-meta">
                    <span class="item-price">{{
                      (item.asset.price || 0) * item.quantity
                        | currency: 'EUR' : 'symbol' : '1.2-2'
                    }}</span>
                    <div class="quantity-controls">
                      <button
                        (click)="
                          updateQuantity(item.asset.id, item.quantity - 1)
                        "
                        [disabled]="item.quantity <= 1"
                      >
                        -
                      </button>
                      <span class="quantity">{{ item.quantity }}</span>
                      <button
                        (click)="
                          updateQuantity(item.asset.id, item.quantity + 1)
                        "
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="item-actions">
                <button
                  (click)="removeItem(item.asset.id)"
                  class="remove-btn"
                  title="Supprimer"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="order-summary">
            <h3>Résumé de la commande</h3>

            <div class="summary-row">
              <span>Sous-total</span>
              <span>{{
                getSubtotal() | currency: 'EUR' : 'symbol' : '1.2-2'
              }}</span>
            </div>

            <div class="summary-row">
              <span>Commission (20%)</span>
              <span>{{
                getCommission() | currency: 'EUR' : 'symbol' : '1.2-2'
              }}</span>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-row total">
              <span>Total</span>
              <span>{{
                getTotal() | currency: 'EUR' : 'symbol' : '1.2-2'
              }}</span>
            </div>

            <button
              (click)="proceedToCheckout()"
              class="btn btn-primary btn-large"
            >
              Procéder au paiement
            </button>

            <button (click)="continueShopping()" class="btn btn-outline">
              Continuer les achats
            </button>
          </div>
        </div>

        <ng-template #emptyCart>
          <div class="empty-cart">
            <div class="empty-icon">🛒</div>
            <h3>Votre panier est vide</h3>
            <p>
              Ajoutez des assets depuis la marketplace pour commencer vos
              achats.
            </p>
            <button (click)="continueShopping()" class="btn btn-primary">
              Explorer la marketplace
            </button>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [
    `
      .cart-page {
        padding: 40px 0;
      }
      .cart-content {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 40px;
      }
      .cart-items {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid #eee;
      }
      .cart-item:last-child {
        border-bottom: none;
      }
      .item-info {
        display: flex;
        gap: 20px;
        flex: 1;
      }
      .item-image img {
        width: 100px;
        height: 70px;
        object-fit: cover;
        border-radius: 8px;
      }
      .item-details {
        flex: 1;
      }
      .item-title {
        margin: 0 0 10px 0;
        font-size: 16px;
      }
      .item-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .item-price {
        font-size: 18px;
        font-weight: 600;
        color: #6c63ff;
      }
      .quantity-controls {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .quantity-controls button {
        width: 30px;
        height: 30px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
      }
      .quantity-controls button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .quantity {
        font-weight: 500;
      }
      .remove-btn {
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: #666;
      }
      .remove-btn:hover {
        color: #ff6584;
      }
      .order-summary {
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .order-summary h3 {
        margin: 0 0 20px 0;
      }
      .summary-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 15px;
      }
      .summary-divider {
        height: 1px;
        background: #eee;
        margin: 20px 0;
      }
      .summary-row.total {
        font-size: 20px;
        font-weight: 700;
        color: #333;
      }
      .btn-large {
        width: 100%;
        padding: 15px;
        margin-bottom: 10px;
      }
      .empty-cart {
        text-align: center;
        padding: 60px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .empty-icon {
        font-size: 64px;
        margin-bottom: 20px;
      }
    `,
  ],
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  constructor(
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
    });
  }

  removeItem(assetId: number): void {
    this.cartService.removeFromCart(assetId);
  }

  updateQuantity(assetId: number, quantity: number): void {
    if (quantity >= 1) {
      this.cartService.updateQuantity(assetId, quantity);
    }
  }

  getSubtotal(): number {
    return this.cartItems.reduce((total, item) => {
      return total + (item.asset.price || 0) * item.quantity;
    }, 0);
  }

  getCommission(): number {
    return this.getSubtotal() * 0.2; // 20% commission
  }

  getTotal(): number {
    return this.getSubtotal() + this.getCommission();
  }

  proceedToCheckout(): void {
    this.router.navigate(['/shopping/checkout']);
  }

  continueShopping(): void {
    this.router.navigate(['/marketplace']);
  }
}
