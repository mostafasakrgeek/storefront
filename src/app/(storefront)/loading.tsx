// src/app/(storefront)/loading.tsx
import { BannerSkeleton } from '@/shared/ui/skeletons/BannerSkeleton';
import { HotDealsSkeleton } from '@/shared/ui/skeletons/HotDealsSkeleton';
import { NewArrivalSkeleton } from '@/shared/ui/skeletons/NewArrivalSkeleton';
import { BestSellerSkeleton } from '@/shared/ui/skeletons/BestSellerSkeleton';

export default function Loading() {
    return (
        <div className="space-y-0">
            {/* Hero Banner skeleton */}
            <BannerSkeleton />

            {/* Hot Deals section skeleton (with side banners) */}
            <HotDealsSkeleton />

            {/* New Arrival section skeleton */}
            <NewArrivalSkeleton />

            {/* Best Seller section skeleton (with left banner) */}
            <BestSellerSkeleton />

            {/* Bottom banner skeleton */}
            <div className="px-4 md:px-8 py-4">
                <BannerSkeleton />
            </div>
        </div>
    );
}
