import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reviews',
  template: `
    <div class="reviews-page">
      <div class="container">
        <h1>Mes Avis</h1>
        <div class="info-card">
          <p>
            Cette page affichera les avis que vous avez donnés aux assets
            achetés.
          </p>
          <div class="coming-soon">
            <span>⭐ Fonctionnalité en développement</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .reviews-page {
        padding: 40px 0;
      }
      .info-card {
        background: white;
        padding: 40px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        text-align: center;
      }
      .coming-soon {
        margin-top: 20px;
        padding: 10px;
        background: #f8f9fa;
        border-radius: 8px;
        color: #666;
      }
    `,
  ],
})
export class ReviewsComponent implements OnInit {
  ngOnInit(): void {}
}
