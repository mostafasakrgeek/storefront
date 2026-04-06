export type CartProduct = {
  id: number;
  name: string;
  sku: string;
  slug: string;
  categories: string[]; // replace later with Category[]
  price: number;
  is_discounted: boolean;
  is_wishlisted: boolean;
  discount_price: number | null;
  discount_type: 'flat' | 'percentage' | null;
  quantity: number;
  rating: number;
  review_count: number;
  min_qty: number;
  description: string;
  thumbnail: { original_url: string };
  gallery: string[];
  is_variant: boolean;
  is_featured: boolean;
  status: boolean;
  created_at: string;
  updated_at: string;
};

export type CartVariant = {
  id: number;
  variant: string;
  sku: string;
  price: number;
  quantity: number;
  discount_price: number;
  attribute_tag_ids: number[];
};

export type CartItemType = {
  id: number;
  product_id: number;
  variant_id: number;
  sku: string;
  quantity: number;
  price: number;
  line_total: number;
  discount_price: number;
  discount_amount: number;
  product: CartProduct;
  variant: CartVariant;
  created_at: string;
  updated_at: string;
};

export type CartResponseData = {
  items: CartItemType[];
  total: number;
  total_quantity: number;
};

export type CartSummaryItem = {
  label: string;
  value: number;
};

export interface CartPageProps {
  cartItems: CartItemType[];
  cartSummaryItems: CartSummaryItem[];
  totalAmount: number;
  itemsCount: number;
}
