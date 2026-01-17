import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../core/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  updateProfile(userId: number, userData: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${userId}`, userData);
  }

  updatePassword(
    userId: number,
    passwordData: { currentPassword: string; newPassword: string }
  ): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/${userId}/password`,
      passwordData
    );
  }

  uploadAvatar(userId: number, file: File): Observable<User> {
    const formData = new FormData();
    formData.append('avatar', file);
    return this.http.post<User>(`${this.apiUrl}/${userId}/avatar`, formData);
  }
}
