export function BannerSkeleton() {
    return (
        <div className="relative w-full overflow-hidden rounded-lg bg-gray-100">
            {/* Banner image skeleton */}
            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full bg-gray-200 animate-pulse" />

            {/* Content overlay skeleton */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 px-4">
                    {/* Title skeleton */}
                    <div className="h-8 md:h-12 bg-gray-300 animate-pulse rounded w-64 md:w-96 mx-auto" />

                    {/* Subtitle skeleton */}
                    <div className="h-4 md:h-6 bg-gray-300 animate-pulse rounded w-48 md:w-72 mx-auto" />

                    {/* Button skeleton */}
                    <div className="h-10 md:h-12 bg-gray-300 animate-pulse rounded w-32 md:w-40 mx-auto mt-6" />
                </div>
            </div>
        </div>
    );
}
