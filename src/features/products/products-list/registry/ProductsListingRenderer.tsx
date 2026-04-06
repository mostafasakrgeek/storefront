'use client';

import type { ThemeId } from '@/shared/config/themeTypes';
import { ProductList } from '../components/classic/ProductList';
import { useMerchantConfig } from '@/features/tenant/MerchantConfigProvider';

export type ProductListProps = {
  categorySlug?: string;
  categoryName?: string;
  searchQuery?: string;
};

const productsListingRegistry: Record<ThemeId, React.ComponentType<ProductListProps>> = {
  classic: ProductList,
  modern: ProductList,
  minimal: ProductList,
  bold: ProductList,
  elegant: ProductList,
};

export const ProductsListingRenderer = ({
  categorySlug = '',
  categoryName,
  searchQuery,
}: ProductListProps) => {
  const { config } = useMerchantConfig();
  const ListingComponent = productsListingRegistry[config.themeId];

  if (!ListingComponent) return null;

  return (
    <ListingComponent
      categorySlug={categorySlug}
      categoryName={categoryName}
      searchQuery={searchQuery}
    />
  );
};
