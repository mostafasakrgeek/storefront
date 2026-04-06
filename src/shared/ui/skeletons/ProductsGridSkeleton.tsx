import { ProductCardSkeleton } from './ProductCardSkeleton';

type ProductsGridSkeletonProps = {
    count?: number;
    variant?: "small" | "medium" | "large";
};

const layoutClasses = {
    small: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:grid-rows-2",
    medium: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    large: "grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
};

export function ProductsGridSkeleton({ count = 8, variant = "medium" }: ProductsGridSkeletonProps) {
    return (
        <div className={layoutClasses[variant]}>
            {Array.from({ length: count }).map((_, index) => (
                <ProductCardSkeleton key={index} />
            ))}
        </div>
    );
}
