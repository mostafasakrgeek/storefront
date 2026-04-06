export function ProductCardSkeleton() {
    return (
        <div className="group relative flex h-full flex-col rounded-lg border border-gray-100 bg-white p-3">
            {/* Image skeleton */}
            <div className="min-h-[100px]">
                <div className="relative h-40 w-full">
                    <div className="absolute inset-0 bg-gray-200 animate-pulse rounded" />
                </div>
            </div>

            {/* Content skeleton */}
            <div className="mt-3 flex flex-col gap-2 min-h-[90px]">
                {/* Rating skeleton */}
                <div className="flex items-center gap-1">
                    <div className="h-3 w-16 bg-gray-200 animate-pulse rounded" />
                    <div className="h-3 w-8 bg-gray-200 animate-pulse rounded ml-1" />
                </div>

                {/* Title skeleton */}
                <div className="min-h-[36px] space-y-2">
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-full" />
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                </div>

                {/* Price skeleton */}
                <div className="flex items-center gap-2">
                    <div className="h-5 w-20 bg-gray-200 animate-pulse rounded" />
                    <div className="h-4 w-16 bg-gray-200 animate-pulse rounded" />
                </div>
            </div>

            {/* Actions skeleton */}
            <div className="mt-auto pt-4">
                <div className="h-10 bg-gray-200 animate-pulse rounded" />
            </div>
        </div>
    );
}
