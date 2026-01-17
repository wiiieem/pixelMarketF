import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-management',
  template: `
    <div class="user-management">
      <div class="container">
        <h1>👥 Gestion des Utilisateurs</h1>

        <!-- Search and Filters -->
        <div class="toolbar">
          <div class="search-box">
            <input
              type="text"
              placeholder="Rechercher un utilisateur..."
              class="search-input"
            />
            <button class="search-btn">🔍</button>
          </div>

          <div class="filters">
            <select class="filter-select">
              <option>Tous les rôles</option>
              <option>Utilisateurs</option>
              <option>Créateurs</option>
              <option>Administrateurs</option>
            </select>
          </div>
        </div>

        <!-- Users Table -->
        <div class="users-table">
          <div class="table-header">
            <div class="header-cell">Utilisateur</div>
            <div class="header-cell">Email</div>
            <div class="header-cell">Rôle</div>
            <div class="header-cell">Inscription</div>
            <div class="header-cell">Statut</div>
            <div class="header-cell">Actions</div>
          </div>

          <div class="table-row" *ngFor="let user of users">
            <div class="table-cell">
              <div class="user-info">
                <div class="user-avatar">{{ user.username.charAt(0) }}</div>
                <div class="user-details">
                  <div class="user-name">{{ user.username }}</div>
                  <div class="user-id">ID: {{ user.id }}</div>
                </div>
              </div>
            </div>
            <div class="table-cell">{{ user.email }}</div>
            <div class="table-cell">
              <span class="role-badge" [class]="user.role.toLowerCase()">{{
                user.role
              }}</span>
            </div>
            <div class="table-cell">{{ user.createdAt }}</div>
            <div class="table-cell">
              <span class="status-badge" [class]="user.status">{{
                user.status
              }}</span>
            </div>
            <div class="table-cell">
              <div class="action-buttons">
                <button class="btn-icon" title="Éditer">✏️</button>
                <button class="btn-icon" title="Changer rôle">👑</button>
                <button
                  class="btn-icon"
                  [class]="user.status === 'active' ? 'danger' : 'success'"
                  [title]="user.status === 'active' ? 'Désactiver' : 'Activer'"
                >
                  {{ user.status === 'active' ? '⛔' : '✅' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div class="pagination">
          <button class="pagination-btn" disabled>← Précédent</button>
          <span class="pagination-info">Page 1 sur 5</span>
          <button class="pagination-btn">Suivant →</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .user-management {
        padding: 40px 0;
      }
      .toolbar {
        display: flex;
        gap: 20px;
        margin: 30px 0;
      }
      .search-box {
        flex: 1;
        display: flex;
      }
      .search-input {
        flex: 1;
        padding: 10px 15px;
        border: 1px solid #ddd;
        border-radius: 6px 0 0 6px;
      }
      .search-btn {
        background: #6c63ff;
        color: white;
        border: none;
        padding: 0 20px;
        border-radius: 0 6px 6px 0;
        cursor: pointer;
      }
      .filter-select {
        padding: 10px 15px;
        border: 1px solid #ddd;
        border-radius: 6px;
        background: white;
      }
      .users-table {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        margin-bottom: 30px;
      }
      .table-header {
        display: grid;
        grid-template-columns: 2fr 2fr 1fr 1fr 1fr 1fr;
        background: #f8f9fa;
        padding: 15px;
        font-weight: 500;
      }
      .table-row {
        display: grid;
        grid-template-columns: 2fr 2fr 1fr 1fr 1fr 1fr;
        padding: 15px;
        border-bottom: 1px solid #eee;
        align-items: center;
      }
      .table-row:hover {
        background: #f9f9f9;
      }
      .user-info {
        display: flex;
        align-items: center;
        gap: 15px;
      }
      .user-avatar {
        width: 40px;
        height: 40px;
        background: #6c63ff;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 500;
      }
      .user-name {
        font-weight: 500;
      }
      .user-id {
        font-size: 12px;
        color: #666;
      }
      .role-badge,
      .status-badge {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
      }
      .role-badge.user {
        background: #e3f2fd;
        color: #1565c0;
      }
      .role-badge.creator {
        background: #f3e5f5;
        color: #7b1fa2;
      }
      .role-badge.admin {
        background: #fff3e0;
        color: #ef6c00;
      }
      .status-badge.active {
        background: #d4edda;
        color: #155724;
      }
      .status-badge.inactive {
        background: #f8d7da;
        color: #721c24;
      }
      .action-buttons {
        display: flex;
        gap: 10px;
      }
      .btn-icon {
        background: none;
        border: none;
        font-size: 16px;
        cursor: pointer;
        padding: 5px;
        border-radius: 4px;
      }
      .btn-icon:hover {
        background: #f5f5f5;
      }
      .btn-icon.danger {
        color: #dc3545;
      }
      .btn-icon.success {
        color: #28a745;
      }
      .pagination {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 20px;
      }
      .pagination-btn {
        padding: 8px 16px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 6px;
        cursor: pointer;
      }
      .pagination-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
})
export class UserManagementComponent implements OnInit {
  users = [
    {
      id: 1,
      username: 'marc',
      email: 'marc@example.com',
      role: 'USER',
      status: 'active',
      createdAt: '2024-01-10',
    },
    {
      id: 2,
      username: 'sarah',
      email: 'sarah@example.com',
      role: 'CREATOR',
      status: 'active',
      createdAt: '2024-01-12',
    },
    {
      id: 3,
      username: 'admin',
      email: 'admin@example.com',
      role: 'ADMIN',
      status: 'active',
      createdAt: '2024-01-01',
    },
    {
      id: 4,
      username: 'john',
      email: 'john@example.com',
      role: 'USER',
      status: 'inactive',
      createdAt: '2024-01-15',
    },
  ];

  ngOnInit(): void {}
}
