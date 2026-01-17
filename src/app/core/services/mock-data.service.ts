import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
  Asset,
  Category,
  Review,
  Engine,
  AssetType,
} from '../models/asset.model';
import { User, UserRole } from '../models/user.model';
import { Purchase } from '../models/purchase.model';

@Injectable({
  providedIn: 'root',
})
export class MockDataService {
  private mockAssets: Asset[] = [
    {
      id: 1,
      title: 'Fantasy Character Pack',
      description: 'A complete set of fantasy characters for your game',
      price: 29.99,
      engine: Engine.UNITY,
      type: AssetType.MODEL,
      fileUrl: '/assets/fantasy-pack.zip',
      thumbnailUrl: '/assets/thumbnails/fantasy-pack.jpg',
      isActive: true,
      createdAt: '2024-01-15',
      averageRating: 4.5,
      downloadCount: 1250,
      creator: { id: 1, username: 'GameDevMaster' },
      categories: [
        { id: 1, name: 'Characters' },
        { id: 2, name: 'Fantasy' },
      ],
    },
    {
      id: 2,
      title: 'UI Button Collection',
      description: 'Modern UI buttons for mobile and web games',
      price: 9.99,
      engine: Engine.UNREAL,
      type: AssetType.UI,
      fileUrl: '/assets/ui-buttons.zip',
      thumbnailUrl: '/assets/thumbnails/ui-buttons.jpg',
      isActive: true,
      createdAt: '2024-01-20',
      averageRating: 4.2,
      downloadCount: 890,
      creator: { id: 2, username: 'UIDesigner' },
      categories: [{ id: 3, name: 'UI/UX' }],
    },
    {
      id: 3,
      title: 'Ambient Sound Pack',
      description: 'High-quality ambient sounds for game environments',
      price: 19.99,
      type: AssetType.AUDIO,
      fileUrl: '/assets/ambient-sounds.zip',
      thumbnailUrl: '/assets/thumbnails/ambient-sounds.jpg',
      isActive: true,
      createdAt: '2024-01-25',
      averageRating: 4.7,
      downloadCount: 650,
      creator: { id: 3, username: 'AudioPro' },
      categories: [{ id: 4, name: 'Audio' }],
    },
    {
      id: 4,
      title: 'Pixel Art Sprites',
      description: 'Retro-style pixel art sprites for 2D games',
      price: 14.99,
      type: AssetType.SPRITE,
      fileUrl: '/assets/pixel-sprites.zip',
      thumbnailUrl: '/assets/thumbnails/pixel-sprites.jpg',
      isActive: true,
      createdAt: '2024-02-01',
      averageRating: 4.3,
      downloadCount: 1100,
      creator: { id: 1, username: 'GameDevMaster' },
      categories: [{ id: 5, name: '2D Assets' }],
    },
  ];

  private mockCategories: Category[] = [
    { id: 1, name: 'Characters', description: 'Game characters and NPCs' },
    { id: 2, name: 'Fantasy', description: 'Fantasy-themed assets' },
    { id: 3, name: 'UI/UX', description: 'User interface elements' },
    { id: 4, name: 'Audio', description: 'Sound effects and music' },
    { id: 5, name: '2D Assets', description: '2D sprites and graphics' },
  ];

  private mockUsers: User[] = [
    {
      id: 1,
      username: 'GameDevMaster',
      email: 'gamedev@example.com',
      role: UserRole.CREATOR,
      avatarUrl: '/assets/avatars/user1.jpg',
      createdAt: '2024-01-01',
    },
    {
      id: 2,
      username: 'UIDesigner',
      email: 'ui@example.com',
      role: UserRole.CREATOR,
      avatarUrl: '/assets/avatars/user2.jpg',
      createdAt: '2024-01-05',
    },
  ];

  private mockPurchases: Purchase[] = [
    {
      id: 1,
      user: { id: 1, username: 'GameDevMaster' },
      asset: { id: 1, title: 'Fantasy Character Pack', price: 29.99 },
      pricePaid: 29.99,
      downloadKey: 'DLK-123456',
      isDownloaded: false,
      createdAt: '2024-02-10',
    },
  ];

  getAssets(): Observable<Asset[]> {
    return of(this.mockAssets);
  }

  getAssetById(id: number): Observable<Asset | undefined> {
    const asset = this.mockAssets.find((a) => a.id === id);
    return of(asset);
  }

  getCategories(): Observable<Category[]> {
    return of(this.mockCategories);
  }

  getUsers(): Observable<User[]> {
    return of(this.mockUsers);
  }

  getPurchases(): Observable<Purchase[]> {
    return of(this.mockPurchases);
  }

  getTopAssets(limit: number = 4): Observable<Asset[]> {
    const sorted = [...this.mockAssets].sort(
      (a, b) => (b.downloadCount || 0) - (a.downloadCount || 0),
    );
    return of(sorted.slice(0, limit));
  }

  getNewestAssets(limit: number = 4): Observable<Asset[]> {
    const sorted = [...this.mockAssets].sort(
      (a, b) =>
        new Date(b.createdAt || '').getTime() -
        new Date(a.createdAt || '').getTime(),
    );
    return of(sorted.slice(0, limit));
  }

  searchAssets(query: string): Observable<Asset[]> {
    const filtered = this.mockAssets.filter(
      (asset) =>
        asset.title.toLowerCase().includes(query.toLowerCase()) ||
        asset.description?.toLowerCase().includes(query.toLowerCase()),
    );
    return of(filtered);
  }

  getAssetsByCategory(categoryId: number): Observable<Asset[]> {
    const filtered = this.mockAssets.filter((asset) =>
      asset.categories.some((cat) => cat.id === categoryId),
    );
    return of(filtered);
  }
}
