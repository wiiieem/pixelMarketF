import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  template: `
    <div class="admin-dashboard">
      <div class="container">
        <h1>👑 Tableau de bord Administrateur</h1>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">👤</div>
            <div class="stat-content">
              <div class="stat-value">1,243</div>
              <div class="stat-label">Utilisateurs</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">📦</div>
            <div class="stat-content">
              <div class="stat-value">567</div>
              <div class="stat-label">Assets</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">💰</div>
            <div class="stat-content">
              <div class="stat-value">2,891</div>
              <div class="stat-label">Ventes</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">📈</div>
            <div class="stat-content">
              <div class="stat-value">€14,550</div>
              <div class="stat-label">Revenus</div>
            </div>
          </div>
        </div>

        <!-- Actions en attente -->
        <div class="pending-actions">
          <h2>⚠️ Actions en attente</h2>
          <div class="actions-grid">
            <div class="action-card">
              <div class="action-header">
                <span class="action-icon">📦</span>
                <span class="action-count">3</span>
              </div>
              <h3>Assets à valider</h3>
              <p>Nouveaux assets en attente d'approbation</p>
              <a routerLink="/admin/assets" class="btn btn-sm btn-primary"
                >Vérifier</a
              >
            </div>

            <div class="action-card">
              <div class="action-header">
                <span class="action-icon">⚠️</span>
                <span class="action-count">2</span>
              </div>
              <h3>Signalements</h3>
              <p>Signalements d'utilisateurs à traiter</p>
              <button class="btn btn-sm btn-outline">Voir</button>
            </div>

            <div class="action-card">
              <div class="action-header">
                <span class="action-icon">🎨</span>
                <span class="action-count">1</span>
              </div>
              <h3>Demandes créateur</h3>
              <p>Demandes de passage créateur</p>
              <button class="btn btn-sm btn-outline">Gérer</button>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <h2>Actions rapides</h2>
          <div class="action-buttons">
            <a routerLink="/admin/users" class="action-btn">
              <span class="btn-icon">👥</span>
              Gérer utilisateurs
            </a>
            <a routerLink="/admin/assets" class="action-btn">
              <span class="btn-icon">📦</span>
              Gérer assets
            </a>
            <a routerLink="/admin/categories" class="action-btn">
              <span class="btn-icon">🏷️</span>
              Gérer catégories
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .admin-dashboard {
        padding: 40px 0;
      }
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 30px 0;
      }
      .stat-card {
        background: white;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        display: flex;
        align-items: center;
        gap: 20px;
      }
      .stat-icon {
        font-size: 40px;
      }
      .stat-value {
        font-size: 28px;
        font-weight: 700;
        color: #333;
      }
      .stat-label {
        color: #666;
      }
      .pending-actions {
        margin: 40px 0;
      }
      .actions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-top: 20px;
      }
      .action-card {
        background: white;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .action-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
      }
      .action-icon {
        font-size: 32px;
      }
      .action-count {
        background: #ff6584;
        color: white;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 500;
      }
      .quick-actions {
        margin: 40px 0;
      }
      .action-buttons {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
      }
      .action-btn {
        flex: 1;
        min-width: 200px;
        background: white;
        border: 2px solid #6c63ff;
        color: #6c63ff;
        padding: 20px;
        border-radius: 12px;
        text-decoration: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        transition: all 0.3s;
      }
      .action-btn:hover {
        background: #6c63ff;
        color: white;
      }
      .btn-icon {
        font-size: 32px;
      }
      .btn-sm {
        padding: 5px 15px;
        font-size: 14px;
      }
    `,
  ],
})
export class AdminDashboardComponent implements OnInit {
  ngOnInit(): void {}
}
