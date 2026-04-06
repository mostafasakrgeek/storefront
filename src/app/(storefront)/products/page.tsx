import AppBreadcrumb from '@/shared/ui/AppBreadcrumb';
import { ProductsListingRenderer } from '@/features/products/products-list/registry/ProductsListingRenderer';

type ProductsPageProps = {
  searchParams: Promise<{ category?: string; q?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const categorySlug = params.category || undefined;
  const searchQuery = params.q || undefined;
  const isSearchMode = 'q' in params; // Check if 'q' parameter exists in URL

  let pageTitle = 'All Products';
  if (searchQuery) {
    pageTitle = `Search Results for "${searchQuery}"`;
  } else if (categorySlug) {
    pageTitle = categorySlug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  return (
    <div className="mx-auto w-full bg-[#FAFAFA] pb-10 pt-1">
      {/* Breadcrumb */}
      <div className="w-[96%] px-4 md:px-10 py-2.5 mx-auto mt-5 bg-[#F5F5F5]">
        <AppBreadcrumb items={[{ title: pageTitle }]} />
      </div>

      <div className="w-full px-4 md:px-10 py-6">
        <ProductsListingRenderer
          categorySlug={categorySlug || ''}
          categoryName={pageTitle}
          searchQuery={isSearchMode ? searchQuery : undefined}
        />
      </div>
    </div>
  );
}
