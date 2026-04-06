import { HomepageRenderer } from '@/features/home-page/sections/HomepageRenderer';
import { fetchProductsForSections } from '@/features/products/products-list/api/fetchProducts';
import { CATEGORY_SLUGS } from '@/shared/constants/categorySlugs';

export default async function TenantHomepage() {
  // Fetch products for 3 sections: Best Sellers, Hot Deals, and New Arrivals
  const categorySlugs = Object.values(CATEGORY_SLUGS);
  const productsByCategory = await fetchProductsForSections(categorySlugs);

  return (
    <>
      <HomepageRenderer
        productsByCategory={productsByCategory}
      />
    </>
  );
}
