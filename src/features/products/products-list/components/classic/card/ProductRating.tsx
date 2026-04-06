
import { DisplayRating} from "@/shared/ui/DisplayRating";

type ProductRatingProps = {
	rating: number;
	reviewCount?: number;
	size?: number;
};

export const ProductRating: React.FC<ProductRatingProps> = ({ rating, reviewCount, size }) => (
	<DisplayRating rating={rating} reviewCount={reviewCount} size={size} />
);
