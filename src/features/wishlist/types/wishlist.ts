export type WishlistProduct = {
  id: number;
  name: string;
  slug: string;
  price: number;
  is_discounted: boolean;
  discount_price: number | null;
  discount_type: 'flat' | 'percentage' | null;
  quantity: number;
  rating: number;
  review_count: number;
  min_qty: number;
  description: string;
  thumbnail: { original_url: string };
  thumbnail_url: string;
  gallery: string[];
  is_variant: boolean;
  is_featured: boolean;
  status: boolean;
  created_at: string;
  updated_at: string;
  default_variant_id: number;
};

export type WishlistItemType = {
  id: number;
  product_id: number;
  customer_id: number;
  product: WishlistProduct;
  created_at: string;
  updated_at: string;
};

export type WishlistResponseData = {
  items: WishlistItemType[];
  item_count: number;
};

export interface WishlistPageProps {
  wishlistItems: WishlistItemType[];
  itemsCount: number;
}
