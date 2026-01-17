import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-checkout',
  template: `
    <div class="checkout-page">
      <div class="container">
        <h1>💰 Finaliser la commande</h1>

        <div class="checkout-content">
          <!-- Left Column: Form -->
          <div class="checkout-form">
            <h2>Informations de paiement</h2>

            <div class="form-section">
              <h3>Coordonnées</h3>
              <div class="form-group">
                <label>Nom complet *</label>
                <input
                  type="text"
                  class="form-control"
                  placeholder="John Doe"
                />
              </div>

              <div class="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  class="form-control"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div class="form-section">
              <h3>Paiement</h3>
              <div class="payment-methods">
                <label class="payment-method">
                  <input type="radio" name="payment" checked />
                  <span class="payment-icon">💳</span>
                  <span class="payment-label">Carte bancaire</span>
                </label>

                <label class="payment-method">
                  <input type="radio" name="payment" />
                  <span class="payment-icon">📱</span>
                  <span class="payment-label">Portefeuille PixelMarket</span>
                </label>

                <label class="payment-method">
                  <input type="radio" name="payment" />
                  <span class="payment-icon">🔗</span>
                  <span class="payment-label">PayPal</span>
                </label>
              </div>

              <div class="card-form">
                <div class="form-group">
                  <label>Numéro de carte *</label>
                  <input
                    type="text"
                    class="form-control"
                    placeholder="1234 5678 9012 3456"
                  />
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label>Date d'expiration *</label>
                    <input
                      type="text"
                      class="form-control"
                      placeholder="MM/AA"
                    />
                  </div>

                  <div class="form-group">
                    <label>CVV *</label>
                    <input type="text" class="form-control" placeholder="123" />
                  </div>
                </div>
              </div>
            </div>

            <div class="terms-agreement">
              <label>
                <input type="checkbox" />
                <span
                  >J'accepte les <a href="#">conditions générales</a> et la
                  <a href="#">politique de confidentialité</a></span
                >
              </label>
            </div>
          </div>

          <!-- Right Column: Order Summary -->
          <div class="checkout-summary">
            <h2>Résumé de la commande</h2>

            <div class="summary-items">
              <div class="summary-item" *ngFor="let item of cartItems">
                <div class="item-name">
                  {{ item.asset.title }} × {{ item.quantity }}
                </div>
                <div class="item-price">
                  {{
                    (item.asset.price || 0) * item.quantity
                      | currency: 'EUR' : 'symbol' : '1.2-2'
                  }}
                </div>
              </div>
            </div>

            <div class="summary-totals">
              <div class="total-row">
                <span>Sous-total</span>
                <span>{{
                  getSubtotal() | currency: 'EUR' : 'symbol' : '1.2-2'
                }}</span>
              </div>

              <div class="total-row">
                <span>Commission</span>
                <span>{{
                  getCommission() | currency: 'EUR' : 'symbol' : '1.2-2'
                }}</span>
              </div>

              <div class="total-row total">
                <span>Total à payer</span>
                <span>{{
                  getTotal() | currency: 'EUR' : 'symbol' : '1.2-2'
                }}</span>
              </div>
            </div>

            <button
              (click)="completePurchase()"
              class="btn btn-primary btn-large"
            >
              Payer maintenant
            </button>

            <div class="security-info">
              <span class="security-icon">🔒</span>
              <span>Paiement sécurisé SSL 256-bit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .checkout-page {
        padding: 40px 0;
      }
      .checkout-content {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 40px;
      }
      .checkout-form,
      .checkout-summary {
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .form-section {
        margin-bottom: 30px;
      }
      .form-section h3 {
        margin: 0 0 20px 0;
      }
      .form-group {
        margin-bottom: 20px;
      }
      .form-group label {
        display: block;
        margin-bottom: 8px;
        font-weight: 500;
      }
      .form-control {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
      }
      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
      }
      .payment-methods {
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin-bottom: 20px;
      }
      .payment-method {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 15px;
        border: 1px solid #ddd;
        border-radius: 8px;
        cursor: pointer;
      }
      .payment-method:hover {
        border-color: #6c63ff;
      }
      .payment-icon {
        font-size: 24px;
      }
      .payment-label {
        font-weight: 500;
      }
      .terms-agreement {
        margin: 30px 0;
      }
      .terms-agreement label {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .summary-items {
        margin: 20px 0;
      }
      .summary-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 15px;
      }
      .summary-totals {
        border-top: 1px solid #eee;
        padding-top: 20px;
      }
      .total-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
      }
      .total-row.total {
        font-size: 20px;
        font-weight: 700;
        color: #333;
        margin-top: 10px;
      }
      .btn-large {
        width: 100%;
        padding: 15px;
        margin: 20px 0;
      }
      .security-info {
        text-align: center;
        color: #666;
      }
      .security-icon {
        margin-right: 10px;
      }
    `,
  ],
})
export class CheckoutComponent implements OnInit {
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

  getSubtotal(): number {
    return this.cartItems.reduce((total, item) => {
      return total + (item.asset.price || 0) * item.quantity;
    }, 0);
  }

  getCommission(): number {
    return this.getSubtotal() * 0.2;
  }

  getTotal(): number {
    return this.getSubtotal() + this.getCommission();
  }

  completePurchase(): void {
    // Simuler un paiement
    alert(
      'Paiement effectué avec succès ! Vos assets sont disponibles dans "Mes achats".',
    );
    this.cartService.clearCart();
    this.router.navigate(['/user/purchases']);
  }
}
