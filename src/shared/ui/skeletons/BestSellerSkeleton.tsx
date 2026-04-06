import { ProductsGridSkeleton } from './ProductsGridSkeleton';

export function BestSellerSkeleton() {
    return (
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full md:px-8 px-4 py-4 md:py-6">
            {/* Banner - shown first on desktop, last on mobile */}
            <div className="rounded-sm flex-shrink-0 w-full md:w-[250px] h-[300px] md:h-auto md:min-h-[600px] bg-gray-200 animate-pulse order-2 md:order-1" />

            {/* Products section - shown first on mobile, last on desktop */}
            <div className="flex-1 flex flex-col gap-4 md:gap-6 order-1 md:order-2">
                {/* Header with title and see all link */}
                <div className="flex justify-between items-center">
                    <div className="h-8 w-36 bg-gray-200 animate-pulse rounded" />
                    <div className="h-5 w-20 bg-gray-200 animate-pulse rounded" />
                </div>

                {/* Products grid skeleton */}
                <ProductsGridSkeleton count={8} variant="medium" />
            </div>
        </div>
    );
}
