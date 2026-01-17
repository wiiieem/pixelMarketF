import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Purchase, CheckoutRequest } from '../core/models/purchase.model';

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  private apiUrl = 'http://localhost:8080/api/purchases';

  constructor(private http: HttpClient) {}

  getUserPurchases(userId: number): Observable<Purchase[]> {
    return this.http.get<Purchase[]>(`${this.apiUrl}/user/${userId}`);
  }

  getPurchaseById(id: number): Observable<Purchase> {
    return this.http.get<Purchase>(`${this.apiUrl}/${id}`);
  }

  checkout(checkoutRequest: CheckoutRequest): Observable<Purchase[]> {
    return this.http.post<Purchase[]>(
      `${this.apiUrl}/checkout`,
      checkoutRequest
    );
  }

  downloadAsset(purchaseId: number, downloadKey: string): Observable<Blob> {
    return this.http.get(
      `${this.apiUrl}/${purchaseId}/download/${downloadKey}`,
      {
        responseType: 'blob',
      }
    );
  }
}
