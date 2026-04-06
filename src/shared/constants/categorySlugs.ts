export const CATEGORY_SLUGS = {
  BEST_SELLERS: 'Best-sellers',
  HOT_DEALS: 'hot-deals',
  NEW_ARRIVALS: 'new-arrivals',
} as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[keyof typeof CATEGORY_SLUGS];

/** Maps a category URL slug to the tag display name used on product cards */
export const CATEGORY_TAG_DISPLAY_NAMES: Record<CategorySlug, string> = {
  [CATEGORY_SLUGS.BEST_SELLERS]: 'Best Sellers',
  [CATEGORY_SLUGS.HOT_DEALS]: 'Hot',
  [CATEGORY_SLUGS.NEW_ARRIVALS]: 'New Arrivals',
};

/** Maps a category URL slug to the tag variations to exclude (handles plural/singular forms) */
export const CATEGORY_TAG_EXCLUSIONS: Record<CategorySlug, string[]> = {
  [CATEGORY_SLUGS.BEST_SELLERS]: ['Best Seller', 'Best Sellers'],
  [CATEGORY_SLUGS.HOT_DEALS]: ['Hot'],
  [CATEGORY_SLUGS.NEW_ARRIVALS]: ['New Arrival', 'New Arrivals'],
};
