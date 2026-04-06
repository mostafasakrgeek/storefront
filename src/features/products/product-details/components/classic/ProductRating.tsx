
import { DisplayRating } from "@/shared/ui/DisplayRating";

type ProductRatingProps = {
	rating: number;
	reviewCount?: number;
	size?: number;
	textColor?: string;
};

export const ProductRating: React.FC<ProductRatingProps> = ({ rating, reviewCount, size , textColor }) => (
	<DisplayRating rating={rating} reviewCount={reviewCount} size={size} textColor={textColor} />
);
