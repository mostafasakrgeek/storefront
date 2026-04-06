export const API_BASE = '/api/store';

export const API_ROUTES = {
  // Products
  PRODUCTS_BY_SECTION: (categorySlug: string) =>
    `${API_BASE}/product-categories/${categorySlug}/products?per_page=15`,
  PRODUCTS_BY_CATEGORY: (categorySlug: string) => `${API_BASE}/products/category/${categorySlug}`,
  PRODUCT_BY_SLUG: (slug: string) => `${API_BASE}/products/slug/${slug}`,
  PRODUCTS_SEARCH: `${API_BASE}/products/search`,

  // Filters
  PRODUCT_FILTERS: `${API_BASE}/products/filters`,

  // Reviews
  PRODUCT_REVIEWS: (productId: string) => `${API_BASE}/products/${productId}/reviews`,

  // Questions & Answers
  PRODUCT_QUESTIONS: (productId: string) => `${API_BASE}/products/${productId}/questions`,

  // Theme
  THEME_ACTIVE: `${API_BASE}/theme/active`,

  // get menus
  MENUS: (location: string) => `${API_BASE}/menus/by-location/${location}`,

  // checkout
  CHECKOUT_CONTEXT: `${API_BASE}/checkout/context`,
  PLACE_ORDER: `${API_BASE}/checkout/place-order`,
  // Cart
  CART: (itemId?: number | string) => `${API_BASE}/cart${itemId ? '/' + itemId : ''}`,
  CART_CLEAR: () => `${API_BASE}/cart/clear/all`,

  // Wishlist
  WISHLIST: (itemId?: number | string) => `${API_BASE}/wishlist${itemId ? '/' + itemId : ''}`,

  // Auth
  LOGIN: `${API_BASE}/auth/login`,
} as const;

// Type helper for route keys
export type ApiRouteKey = keyof typeof API_ROUTES;
