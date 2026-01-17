import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Asset, Review, Engine, AssetType } from '../models/asset.model';

@Injectable({
  providedIn: 'root',
})
export class AssetService {
  private apiUrl = 'http://localhost:8080/api/assets';

  constructor(private http: HttpClient) {}

  getAllAssets(page: number = 0, size: number = 20): Observable<Asset[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http.get<Asset[]>(this.apiUrl, { params });
  }

  getAssetById(id: number): Observable<Asset> {
    return this.http.get<Asset>(`${this.apiUrl}/${id}`);
  }

  getAssetsByCategory(categoryId: number): Observable<Asset[]> {
    return this.http.get<Asset[]>(`${this.apiUrl}/category/${categoryId}`);
  }

  searchAssets(
    query: string,
    engine?: Engine,
    type?: AssetType
  ): Observable<Asset[]> {
    let params = new HttpParams().set('q', query);
    if (engine) params = params.set('engine', engine);
    if (type) params = params.set('type', type);

    return this.http.get<Asset[]>(`${this.apiUrl}/search`, { params });
  }

  getAssetReviews(assetId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/${assetId}/reviews`);
  }

  addReview(
    assetId: number,
    review: { rating: number; comment?: string }
  ): Observable<Review> {
    return this.http.post<Review>(`${this.apiUrl}/${assetId}/reviews`, review);
  }

  createAsset(assetData: Partial<Asset>): Observable<Asset> {
    return this.http.post<Asset>(this.apiUrl, assetData);
  }

  updateAsset(id: number, assetData: Partial<Asset>): Observable<Asset> {
    return this.http.put<Asset>(`${this.apiUrl}/${id}`, assetData);
  }

  deleteAsset(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
