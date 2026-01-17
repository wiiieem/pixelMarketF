import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, UserRole } from '../core/models/user.model';
import { Asset } from '../core/models/asset.model';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private apiUrl = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  updateUserRole(userId: number, role: UserRole): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${userId}/role`, { role });
  }

  toggleUserStatus(userId: number, isActive: boolean): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${userId}/status`, {
      isActive,
    });
  }

  getPendingAssets(): Observable<Asset[]> {
    return this.http.get<Asset[]>(`${this.apiUrl}/assets/pending`);
  }

  approveAsset(assetId: number): Observable<Asset> {
    return this.http.put<Asset>(`${this.apiUrl}/assets/${assetId}/approve`, {});
  }

  rejectAsset(assetId: number, reason: string): Observable<Asset> {
    return this.http.put<Asset>(`${this.apiUrl}/assets/${assetId}/reject`, {
      reason,
    });
  }

  getDashboardStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`);
  }

  getRecentActivities(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/activities`);
  }
}
