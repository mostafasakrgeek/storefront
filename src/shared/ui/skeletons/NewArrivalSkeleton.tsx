import { ProductsGridSkeleton } from './ProductsGridSkeleton';

export function NewArrivalSkeleton() {
    return (
        <div className="flex flex-col md:flex-row gap-4 md:gap-4 w-full md:px-8 px-4 py-4 md:py-6">
            {/* Products section */}
            <div className="flex-1 flex flex-col gap-2">
                {/* Header with title and see all link */}
                <div className="flex justify-between items-center mb-4">
                    <div className="h-8 w-40 bg-gray-200 animate-pulse rounded" />
                    <div className="h-5 w-20 bg-gray-200 animate-pulse rounded" />
                </div>

                {/* Products grid skeleton */}
                <ProductsGridSkeleton count={5} variant="large" />
            </div>
        </div>
    );
}
