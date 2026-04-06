export type Review = {
  user: string;
  avatarUrl?: string;
  comment: string;
  rating: number;
  date: string;
  title: string;
};

export type QA = {
  question: string;
  answer: string;
  date: string;
  store: string;
};

export type VariantOption = {
  id: string; // unique ID for this option
  name: string; // e.g., "Red", "Blue" or "S", "M", "L"
  price?: number; // optional override price
  stockCount?: number; // optional override stock
  isOutOfStock?: boolean; // computed or manual
  sku?: string; // unique SKU for this option
  image?: string; // optional image for this option
};

export type Variant = {
  id: string; // variant group id, e.g., "color" or "size"
  name: string; // e.g., "Color", "Size"
  options: VariantOption[]; // available options
};

export type ProductDetails = {
  slug: string;
  id: string;
  brand: string;
  name: string;
  description: string;
  fullDescription: string;
  currency: string;
  basePrice: number;
  originalPrice?: number;
  rating: number;
  reviewCount?: number;
  reviews?: Review[];
  stockCount?: number;
  isOutOfStock?: boolean;
  minimumStock?: number;
  tags?: string[];
  QA?: QA[];
  variants?: Variant[];
  images?: string[];
  colors: string[];
  Ingredients: string[];
  sizes: string[];
  ratingCount?: number;
  ratingBreakdown?: { [key: number]: number };
};

export interface AttributeOption {
  id: number;
  name: string;
  color_code: string | null;
}

export interface ProductAttribute {
  id: number;
  name: string;
  type: 'radio' | 'color' | 'dropdown';
  sort_order: number;
  options: AttributeOption[];
}

export interface GalleryImage {
  id: number;
  original_url: string;
  thumb_url: string;
  medium_url?: string;
  large_url?: string;
}

export interface VariationThumbnail {
  id: number;
  original_url: string;
  thumb_url: string;
  medium_url?: string;
  large_url?: string;
}

// A single variant row from the API
export interface ProductVariation {
  id: number;
  variant: string;
  sku: string;
  price: number;
  discount_price?: number;
  is_discounted?: boolean;
  quantity: number;
  thumbnail?: VariationThumbnail | null;
  attribute_tag_ids: number[];
  gallery: GalleryImage[];
}

export interface ProductTab {
  id: number;
  key: string;
  title: string;
  type: 'tab' | 'block'; // 'tab' for specs, 'block' for policy/warranty
  content: string; // HTML content
  sort_order: number;
  is_active: boolean;
  is_required: boolean;
}

export interface Product {
  slug: string;
  id: number;
  name: string;
  brand?: string;
  sku: string;
  price: number;
  is_discounted: boolean;
  is_wishlisted: boolean;
  discount_price: number;
  discount_type: 'percent' | 'fixed' | null;
  quantity: number;
  min_qty?: number | null;
  rating: number;
  review_count: number;
  description: string;
  is_variant: boolean;
  is_featured: boolean;
  status: boolean;
  tags: { id: number; name: string; is_special: number; status: boolean }[];
  thumbnail: {
    id: number;
    original_url: string;
    thumb_url: string;
    medium_url: string;
    large_url: string;
  } | null;
  gallery: {
    id: number;
    original_url: string;
    thumb_url: string;
    medium_url: string;
    large_url: string;
  }[];
  attributes: ProductAttribute[];
  variations: ProductVariation[];
  tabs?: ProductTab[];
  default_variation_id?: number;
}

// Wrapper that matches your API envelope
export interface ProductApiResponse {
  status: number;
  message: string;
  data: Product;
}

export interface ProductDetailsPageProps {
  productData?: Product;
}
