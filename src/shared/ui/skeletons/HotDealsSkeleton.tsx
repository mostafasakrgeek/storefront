import { ProductsGridSkeleton } from './ProductsGridSkeleton';

export function HotDealsSkeleton() {
    return (
        <div className="flex flex-col md:flex-row gap-4 md:gap-4 w-full py-4 md:py-10 md:px-8 px-4">
            {/* Left section - Products */}
            <div className="flex-1 flex flex-col gap-2">
                {/* Header with title and see all link */}
                <div className="flex justify-between items-center mb-4">
                    <div className="h-8 w-32 bg-gray-200 animate-pulse rounded" />
                    <div className="h-5 w-20 bg-gray-200 animate-pulse rounded" />
                </div>

                {/* Products grid skeleton */}
                <ProductsGridSkeleton count={8} variant="medium" />
            </div>

            {/* Right section - Promotional banners */}
            <div className="flex flex-col w-full md:w-[300px] gap-4">
                {/* Banner 1 */}
                <div className="relative w-full h-[350px] md:h-[350px] bg-gray-200 animate-pulse rounded-sm" />

                {/* Banner 2 */}
                <div className="relative w-full h-[350px] md:h-[350px] bg-gray-200 animate-pulse rounded-sm" />
            </div>
        </div>
    );
}
