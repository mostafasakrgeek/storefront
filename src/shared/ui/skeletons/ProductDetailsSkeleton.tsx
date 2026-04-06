export function ProductDetailsSkeleton() {
    return (
        <div className="flex flex-col bg-[var(--color-surface)] pb-15">
            <div className="px-6 sm:pt-4 pt-2 md:pt-2">
                {/* Breadcrumb skeleton */}
                <div className="h-5 w-48 bg-gray-200 animate-pulse rounded mb-4" />
            </div>

            <div className="min-h-screen bg-[var(--color-surface)] p-2 sm:p-4 md:p-2 flex flex-col md:flex-col lg:grid lg:grid-cols-12 gap-6">

                {/* Gallery Section - Left (approx 5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                    {/* Main Image */}
                    <div className="aspect-square w-full bg-gray-200 animate-pulse rounded-lg" />
                    {/* Thumbnails */}
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-20 w-20 bg-gray-200 animate-pulse rounded-md" />
                        ))}
                    </div>
                </div>

                {/* Info Section - Right (approx 7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6">

                    {/* Title & Rating */}
                    <div className="space-y-3">
                        <div className="h-8 w-3/4 bg-gray-200 animate-pulse rounded" />
                        <div className="h-6 w-1/2 bg-gray-200 animate-pulse rounded" />
                        <div className="flex gap-2">
                            <div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
                            <div className="h-4 w-16 bg-gray-200 animate-pulse rounded" />
                        </div>
                    </div>

                    {/* Price */}
                    <div className="h-10 w-32 bg-gray-200 animate-pulse rounded" />

                    {/* Configs (Color/Size) */}
                    <div className="space-y-4">
                        <div>
                            <div className="h-4 w-16 bg-gray-200 animate-pulse rounded mb-2" />
                            <div className="flex gap-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="h-8 w-8 rounded-full bg-gray-200 animate-pulse" />
                                ))}
                            </div>
                        </div>
                        <div>
                            <div className="h-4 w-16 bg-gray-200 animate-pulse rounded mb-2" />
                            <div className="flex gap-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-8 w-12 rounded bg-gray-200 animate-pulse" />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 mt-4">
                        <div className="h-12 flex-1 bg-gray-200 animate-pulse rounded" />
                        <div className="h-12 w-12 bg-gray-200 animate-pulse rounded" />
                    </div>

                    {/* Specs / Description */}
                    <div className="space-y-2 pt-4 border-t border-gray-100">
                        <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                        <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
                        <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
                    </div>

                </div>

            </div>
        </div>
    );
}
