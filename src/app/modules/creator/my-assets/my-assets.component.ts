import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-assets',
  template: `
    <div class="my-assets-page">
      <div class="container">
        <div class="page-header">
          <h1>Mes Assets</h1>
          <a routerLink="/creator/upload" class="btn btn-primary"
            >+ Nouvel Asset</a
          >
        </div>

        <div class="assets-table">
          <div class="table-header">
            <div class="header-cell">Asset</div>
            <div class="header-cell">Prix</div>
            <div class="header-cell">Ventes</div>
            <div class="header-cell">Statut</div>
            <div class="header-cell">Actions</div>
          </div>

          <div class="table-row" *ngFor="let asset of assets">
            <div class="table-cell">
              <div class="asset-info">
                <div class="asset-thumb">🖼️</div>
                <div>
                  <div class="asset-title">{{ asset.title }}</div>
                  <div class="asset-date">{{ asset.date }}</div>
                </div>
              </div>
            </div>
            <div class="table-cell">{{ asset.price }} €</div>
            <div class="table-cell">{{ asset.sales }}</div>
            <div class="table-cell">
              <span class="status-badge" [class]="asset.status">{{
                asset.status
              }}</span>
            </div>
            <div class="table-cell">
              <button class="btn btn-sm btn-outline">Éditer</button>
            </div>
          </div>
        </div>

        <div class="empty-state" *ngIf="assets.length === 0">
          <div class="empty-icon">📦</div>
          <h3>Aucun asset publié</h3>
          <p>Commencez par uploader votre premier asset !</p>
          <a routerLink="/creator/upload" class="btn btn-primary"
            >Uploader un asset</a
          >
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .my-assets-page {
        padding: 40px 0;
      }
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
      }
      .assets-table {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .table-header {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
        background: #f8f9fa;
        padding: 15px;
        font-weight: 500;
      }
      .table-row {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
        padding: 15px;
        border-bottom: 1px solid #eee;
        align-items: center;
      }
      .table-row:hover {
        background: #f9f9f9;
      }
      .asset-info {
        display: flex;
        align-items: center;
        gap: 15px;
      }
      .asset-thumb {
        font-size: 32px;
      }
      .asset-title {
        font-weight: 500;
      }
      .asset-date {
        font-size: 12px;
        color: #666;
      }
      .status-badge {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
      }
      .status-badge.approved {
        background: #d4edda;
        color: #155724;
      }
      .status-badge.pending {
        background: #fff3cd;
        color: #856404;
      }
      .status-badge.rejected {
        background: #f8d7da;
        color: #721c24;
      }
      .btn-sm {
        padding: 5px 10px;
        font-size: 12px;
      }
      .empty-state {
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
export class MyAssetsComponent implements OnInit {
  assets = [
    {
      title: 'Pack Zombies 3D',
      price: 45,
      sales: 12,
      status: 'approved',
      date: '2024-01-15',
    },
    {
      title: 'UI Fantasy Pack',
      price: 25,
      sales: 8,
      status: 'approved',
      date: '2024-01-10',
    },
    {
      title: 'Space Sounds SFX',
      price: 15,
      sales: 0,
      status: 'pending',
      date: '2024-01-18',
    },
  ];

  ngOnInit(): void {}
}
