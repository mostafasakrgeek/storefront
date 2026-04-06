// Backend API Types
export type ProductImage = {
  id: number;
  original_url: string;
  thumb_url: string;
  medium_url: string;
  large_url: string;
};

export type Tag = {
  id: number;
  name: string;
  is_special: number;
  status: boolean;
};

export type Category = {
  id: number;
  name: string;
};

export type Attribute = {
  id: number;
  name: string;
  value: string;
};

export type Variation = {
  id: number;
  product_id: number;
  sku: string;
  price: number;
  quantity: number;
  attributes: Attribute[];
};

export type Product = {
  id: number;
  name: string;
  sku: string;
  slug: string | null;
  categories: Category[];
  tags: Tag[];
  price: number;
  default_variation_id: number;
  is_discounted: boolean;
  is_wishlisted: boolean;
  discount_price: number;
  discount_type: string | null;
  quantity: number;
  rating: number;
  review_count: number;
  min_qty: number;
  description: string;
  thumbnail: ProductImage;
  gallery: ProductImage[];
  is_variant: boolean;
  is_featured: boolean;
  status: boolean;
  attributes: Attribute[];
  variations: Variation[];
  created_at: string;
  updated_at: string;
};

export type ProductsResponse = {
  status: number;
  message: string;
  data: Product[];
  pagination: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number;
    to: number;
  };
};

// ─── Filter types ────────────────────────────────────────────────────────────

export type FilterCategory = {
  id: number;
  name: string;
  slug: string;
  product_count: number;
};

export type FilterBrand = {
  id: number;
  name: string;
  slug: string | null;
};

export type FilterAttributeValue = {
  id: number;
  name: string;
  color_code: string | null;
};

export type FilterAttribute = {
  id: number;
  name: string;
  /** "radio" | "color" | "checkbox" etc. */
  type: string;
  values: FilterAttributeValue[];
};

export type FiltersData = {
  categories: FilterCategory[];
  brands: FilterBrand[];
  price_range: { min: number; max: number };
  attributes: FilterAttribute[];
};

export type FiltersResponse = {
  status: number;
  message: string;
  data: FiltersData;
};

// ─── Active filter state (what the user has selected) ────────────────────────

export type ActiveFilters = {
  q?: string;
  attributes?: Record<number, number[]>;
  brand_ids?: number[];
  rating?: number;
  sort?: string;
  order?: 'asc' | 'desc';
  minPrice?: number;
  maxPrice?: number;
};
