import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-upload-asset',
  template: `
    <div class="upload-page">
      <div class="container">
        <h1>Upload un Asset</h1>
        <div class="upload-card">
          <form [formGroup]="uploadForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Titre *</label>
              <input
                type="text"
                formControlName="title"
                class="form-control"
                placeholder="Nom de l'asset"
              />
            </div>

            <div class="form-group">
              <label>Description *</label>
              <textarea
                formControlName="description"
                class="form-control"
                rows="4"
                placeholder="Description détaillée de l'asset"
              ></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Prix (€) *</label>
                <input
                  type="number"
                  formControlName="price"
                  class="form-control"
                  min="0"
                  max="1000"
                  step="0.01"
                />
              </div>

              <div class="form-group">
                <label>Type d'asset *</label>
                <select formControlName="type" class="form-control">
                  <option value="SPRITE">Sprite 2D</option>
                  <option value="MODEL">Modèle 3D</option>
                  <option value="AUDIO">Audio</option>
                  <option value="UI">UI/UX</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Moteur compatible *</label>
                <select formControlName="engine" class="form-control">
                  <option value="UNITY">Unity</option>
                  <option value="UNREAL">Unreal Engine</option>
                  <option value="GODOT">Godot</option>
                </select>
              </div>

              <div class="form-group">
                <label>URL du fichier *</label>
                <input
                  type="text"
                  formControlName="fileUrl"
                  class="form-control"
                  placeholder="https://example.com/asset.zip"
                />
              </div>
            </div>

            <div class="form-group">
              <label>URL de la miniature *</label>
              <input
                type="text"
                formControlName="thumbnailUrl"
                class="form-control"
                placeholder="https://example.com/thumbnail.png"
              />
            </div>

            <div class="form-actions">
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="!uploadForm.valid || isLoading"
              >
                {{isLoading ? 'Upload en cours...' : 'Publier l'asset'}}
              </button>
              <button
                type="button"
                class="btn btn-outline"
                (click)="resetForm()"
              >
                Réinitialiser
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .upload-page {
        padding: 40px 0;
      }
      .upload-card {
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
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
      .form-actions {
        display: flex;
        gap: 15px;
        margin-top: 30px;
      }
      textarea {
        resize: vertical;
      }
    `,
  ],
})
export class UploadAssetComponent implements OnInit {
  uploadForm: FormGroup;
  isLoading = false;

  constructor(private fb: FormBuilder) {
    this.uploadForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(1000)]],
      price: [
        0,
        [Validators.required, Validators.min(0), Validators.max(1000)],
      ],
      type: ['MODEL', Validators.required],
      engine: ['UNITY', Validators.required],
      fileUrl: ['', Validators.required],
      thumbnailUrl: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.uploadForm.valid) {
      this.isLoading = true;
      console.log('Asset data:', this.uploadForm.value);

      // Simuler un upload
      setTimeout(() => {
        this.isLoading = false;
        alert(
          'Asset soumis avec succès ! En attente de validation par un administrateur.',
        );
        this.resetForm();
      }, 2000);
    }
  }

  resetForm(): void {
    this.uploadForm.reset({
      title: '',
      description: '',
      price: 0,
      type: 'MODEL',
      engine: 'UNITY',
      fileUrl: '',
      thumbnailUrl: '',
    });
  }
}
