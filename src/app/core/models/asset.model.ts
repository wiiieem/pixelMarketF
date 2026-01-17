export enum Engine {
  UNITY = 'UNITY',
  UNREAL = 'UNREAL',
  GODOT = 'GODOT',
}

export enum AssetType {
  SPRITE = 'SPRITE',
  MODEL = 'MODEL',
  AUDIO = 'AUDIO',
  UI = 'UI',
}

export interface AssetCreatorRef {
  id: number;
  username?: string;
  email?: string;
}

export interface CategoryRef {
  id: number;
  name?: string;
}

export interface Asset {
  id: number;
  title: string;
  description?: string;
  price?: number;
  engine?: Engine;
  type?: AssetType;
  fileUrl?: string;
  thumbnailUrl?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  averageRating?: number;
  downloadCount?: number;
  creator: AssetCreatorRef;
  categories: CategoryRef[];
}

export interface Review {
  id: number;
  rating: number;
  comment?: string;
  user: { id: number; username?: string };
  asset: { id: number; title?: string };
  createdAt?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  iconUrl?: string;
}
