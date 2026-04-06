import { ProductsGridSkeleton } from './ProductsGridSkeleton';

export function ProductListSkeleton() {
    return (
        <div className="mx-auto w-full bg-[#FAFAFA] pb-10 pt-1">
            {/* Breadcrumb skeleton */}
            <div className="w-[96%] px-4 md:px-10 py-2.5 mx-auto mt-5 bg-[#F5F5F5]">
                <div className="h-5 w-32 bg-gray-200 animate-pulse rounded" />
            </div>

            <div className="w-full px-4 md:px-10 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">

                    {/* Sidebar Filters Skeleton (Desktop) */}
                    <div className="hidden lg:block space-y-6 bg-white p-6 rounded-lg h-fit">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-3">
                                <div className="h-5 w-24 bg-gray-200 animate-pulse rounded" />
                                <div className="space-y-2">
                                    {[1, 2, 3, 4].map((j) => (
                                        <div key={j} className="flex items-center gap-2">
                                            <div className="h-4 w-4 bg-gray-200 animate-pulse rounded" />
                                            <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Main Content Skeleton */}
                    <div className="w-full">
                        {/* Products Header Skeleton */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4">
                            <div className="flex flex-col gap-2">
                                <div className="h-6 w-48 bg-gray-200 animate-pulse rounded" />
                                <div className="h-4 w-32 bg-gray-200 animate-pulse rounded" />
                            </div>

                            <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4">
                                <div className="h-10 w-24 bg-gray-200 animate-pulse rounded hidden sm:block" />
                                <div className="h-10 w-32 bg-gray-200 animate-pulse rounded" />
                            </div>
                        </div>

                        {/* Grid Skeleton */}
                        <ProductsGridSkeleton count={12} variant="medium" />
                    </div>

                </div>
            </div>
        </div>
    );
}
