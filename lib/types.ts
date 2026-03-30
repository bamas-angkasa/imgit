export interface Photo {
  key: string;
  url: string;
  width: number;
  height: number;
}

export interface Seller {
  id: string;
  name: string;
  avatar?: string;
  rating?: number;
  reviewCount?: number;
  online?: boolean;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  currency: string;
  condition: "new" | "like_new" | "good" | "fair";
  seller: Seller;
  photos: Photo[];
  game?: string;
  gamemarket_url?: string;
  created_at?: string;
  type?: string;
  collector?: string;
  server?: string;
  stock?: number;
  minOrder?: number;
}

export interface NewsItem {
  id: string;
  game: string;
  gameIcon: string;
  title: string;
  excerpt?: string;
  publishedAt: string;
}
