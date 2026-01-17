export interface Purchase {
  id: number;
  user: { id: number; username?: string };
  asset: { id: number; title?: string; price?: number };
  pricePaid: number;
  downloadKey: string;
  isDownloaded?: boolean;
  createdAt?: string;
}

export interface CartItem {
  id?: number;
  user: { id: number };
  asset: { 
    id: number; 
    title?: string; 
    price?: number; 
    thumbnailUrl?: string 
  };
  quantity: number;
}

export interface CheckoutRequest {
  cartItems: Array<{
    assetId: number;
    quantity: number;
  }>;
}