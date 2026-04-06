import AppBreadcrumb from '@/shared/ui/AppBreadcrumb';
import { ProductDetailsPage } from '@/features/products/product-details/components/classic/ProductDetailsPage';
import { fetchProduct } from '@/features/products/product-details/api/fecthProductDetails';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

type ProductDetailsProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const headersList = await headers();
  const tenantId = headersList.get('X-Tenant') || 'store1.yalla.online';
  const { slug } = await params;

  // Fetch product and handle not found case
  let product;
  try {
    product = await fetchProduct(slug, tenantId);

    // If product is null or undefined, show 404
    if (!product) {
      notFound();
    }
  } catch (error) {
    // If API returns 404 or any error, show 404 page
    console.error('Product not found:', slug);
    notFound();
  }

  return (
    <>
      <div className="flex flex-col bg-[var(--color-surface)] pb-15">
        <div className="px-6 sm:pt-4 pt-2 md:pt-2">
          <AppBreadcrumb items={[{ title: product.name || 'Product' }]} />
        </div>

        <ProductDetailsPage productData={{ ...product, slug }} />
      </div>
    </>
  );
}
