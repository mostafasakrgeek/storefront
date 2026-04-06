import React, { useState } from 'react';
import { DisplayRating } from '@/shared/ui/DisplayRating';
import WriteReviewDialog from './Dialogs/WriteReviewDialog';
import { useReviews } from '@/features/products/product-details/hooks/useReviews';
import type { Product, ProductVariation } from '@/features/products/product-details/types';

interface ReviewListProps {
  productId: string;
  productData?: Product;
  matchedVariation?: ProductVariation | null;
}

const ReviewList: React.FC<ReviewListProps> = ({ productId, productData, matchedVariation }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  // Use custom hook to fetch reviews
  const { data, isLoading, isError, error } = useReviews(productId);

  const handleSeeMore = () => {
    setVisibleCount((prev) => Math.min(prev + 2, data?.reviews.length || 0));
  };

  const handleSeeLess = () => {
    setVisibleCount(4);
  };

  // Handle loading state
  if (isLoading) {
    return (
      <div className="bg-white px-4 py-8 text-center">
        <p className="text-gray-500">Loading reviews...</p>
      </div>
    );
  }

  // Handle error state
  if (isError || !data) {
    console.error('Failed to load reviews:', error);
    return (
      <div className="bg-white px-4 py-8 text-center">
        <p className="text-gray-500">Unable to load reviews. Please try again later.</p>
      </div>
    );
  }

  // Now we know data exists
  const { reviews, comment } = data;
  const maxCount = Math.max(...Object.values(comment.breakdown));

  return (
    <div className="bg-white px-4 py-1">
      <WriteReviewDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={() => setDialogOpen(false)}
        productId={productId}
        productData={productData}
        matchedVariation={matchedVariation}
      />
      {/* Summary */}
      <div className="flex flex-col md:flex-row justify-between gap-6 items-start md:items-center mb-6 border border-gray-200 rounded-lg px-6 py-4">
        {/* Left side */}
        <div className="flex flex-col items-start min-w-[140px]">
          <span className="text-2xl font-bold">{comment.average.toFixed(1)}/5.0</span>

          <span className="text-gray-500 text-xs mb-1 mt-4">
            {comment.total.toLocaleString()} Reviews
          </span>

          <div className="flex items-center gap-1 mb-3">
            <DisplayRating rating={comment.average} size={16} reviewCount={undefined} />
          </div>

          <button
            className="border border-black px-10 py-3 rounded text-sm font-medium hover:bg-gray-50 w-full md:w-auto mt-0 sm:mt-2 cursor-pointer"
            onClick={() => setDialogOpen(true)}
          >
            WRITE A REVIEW
          </button>
        </div>

        {/* Right side – Bar chart */}
        <div className="flex-1 w-full max-w-xl">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-3 text-xs my-[16px]">
              <span className="w-12 text-right">{star} Star</span>
              <div className="bg-gray-200 rounded h-1.5 w-full relative">
                <div
                  className="bg-orange-500 h-1.5 rounded absolute left-0 top-0"
                  style={{
                    width: `${((comment.breakdown[star] || 0) / (maxCount || 1)) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="flex flex-col gap-6">
        {reviews.slice(0, visibleCount).map((review, idx) => (
          <div
            key={idx}
            className="grid grid-cols-[48px_1fr] gap-x-4 border-b pb-6 last:border-b-0"
          >
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
              {review.avatarUrl ? (
                <img
                  src={review.avatarUrl}
                  alt={review.user}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold text-gray-400">{review.user[0]}</span>
              )}
            </div>

            {/* Name + rating + date */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-base">{review.user}</div>
                <div className="text-xs text-gray-400 mt-0.5">{review.date}</div>
              </div>

              <DisplayRating rating={review.rating} size={16} />
            </div>

            {/* Title (starts under avatar) */}
            <div className="col-span-2 mt-3">
              <div className="font-bold text-[20px]">“{review.title}”</div>

              <p className="text-[var(--color-lightGray)] text-[16px] mt-2 ms-1 font-normal leading-relaxed">
                {review.comment}
              </p>
            </div>
          </div>
        ))}
        {visibleCount < reviews.length && (
          <button
            className="text-black underline text-md font-semibold mt-2 self-start cursor-pointer"
            onClick={handleSeeMore}
          >
            See More
          </button>
        )}
        {visibleCount === reviews.length && (
          <button
            className="text-black underline text-md font-semibold mt-2 self-start cursor-pointer"
            onClick={handleSeeLess}
          >
            See Less
          </button>
        )}
      </div>
    </div>
  );
};

export default ReviewList;
