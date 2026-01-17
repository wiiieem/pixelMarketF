import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  template: `
    <div class="profile-page">
      <div class="container">
        <h1>Mon Profil</h1>
        <div class="profile-card">
          <div class="profile-header">
            <div class="avatar">👤</div>
            <h2>{{ user?.username || 'Utilisateur' }}</h2>
            <p>{{ user?.email || 'Email non disponible' }}</p>
            <span class="role-badge">{{ user?.role || 'USER' }}</span>
          </div>

          <form [formGroup]="profileForm" (ngSubmit)="updateProfile()">
            <div class="form-group">
              <label>Nom d'utilisateur</label>
              <input
                type="text"
                formControlName="username"
                class="form-control"
              />
            </div>

            <div class="form-group">
              <label>Email</label>
              <input
                type="email"
                formControlName="email"
                class="form-control"
              />
            </div>

            <button type="submit" class="btn btn-primary">Mettre à jour</button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .profile-page {
        padding: 40px 0;
      }
      .profile-card {
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      }
      .profile-header {
        text-align: center;
        margin-bottom: 30px;
      }
      .avatar {
        font-size: 64px;
        margin-bottom: 15px;
      }
      .role-badge {
        background: #6c63ff;
        color: white;
        padding: 5px 15px;
        border-radius: 20px;
        font-size: 14px;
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
    `,
  ],
})
export class ProfileComponent implements OnInit {
  user: any;
  profileForm: FormGroup;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
  ) {
    this.profileForm = this.fb.group({
      username: [''],
      email: [''],
    });
  }

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      this.profileForm.patchValue({
        username: this.user.username,
        email: this.user.email,
      });
    }
  }

  updateProfile(): void {
    console.log('Profile updated:', this.profileForm.value);
    alert('Profil mis à jour (fonctionnalité en développement)');
  }
}
