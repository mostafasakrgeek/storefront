// src/shared/ui/Rating/Rating.tsx
import { Star } from "lucide-react";

type RatingProps = {
  rating: number;
  reviewCount?: number;
  size?: number;
  textColor?: string;
};

export function DisplayRating({
  rating,
  reviewCount,
  size = 14,
  textColor,
}: RatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          // FULL STAR
          if (index < fullStars) {
            return (
              <Star
                key={index}
                size={size}
                className="fill-[var(--color-orange)] text-[var(--color-orange)]"
              />
            );
          }

          // HALF STAR
          if (index === fullStars && hasHalfStar) {
            return (
              <div key={index} className="relative">
                {/* Empty star */}
                <Star
                  size={size}
                  className="text-[var(--color-gray-filled)] fill-[var(--color-gray-filled)]"
                />
                {/* Half filled overlay */}
                <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                  <Star
                    size={size}
                    className="fill-[var(--color-orange)] text-[var(--color-orange)]"
                  />
                </div>
              </div>
            );
          }
          // EMPTY STAR
          return (
            <Star
              key={index}
              size={size}
              className="text-[var(--color-gray-filled)] fill-[var(--color-gray-filled)]"
            />
          );
        })}
      </div>

      {reviewCount !== undefined && (
        (() => {
          const tailwindClass = textColor && textColor.startsWith?.('text-') ? textColor : '';
          const inlineStyle = textColor && !tailwindClass ? { color: textColor } : undefined;
          return (
            <span className={`text-[11px] text-gray-500 ml-1 ${tailwindClass}`} style={inlineStyle}>
              ({reviewCount})
            </span>
          );
        })()
      )}
    </div>
  );
}
