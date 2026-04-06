'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';
import RatingInput from '@/shared/ui/RatingInput';
import { useSubmitReview } from '@/features/products/product-details/hooks/useReviews';
import type { Product, ProductVariation } from '@/features/products/product-details/types';

interface WriteReviewDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (rating: number, comment: string) => void;
  productId: string;
  productData?: Product;
  matchedVariation?: ProductVariation | null;
}

const MAX_LENGTH = 150;

const WriteReviewDialog: React.FC<WriteReviewDialogProps> = ({
  open,
  onClose,
  onSubmit,
  productId,
  productData,
  matchedVariation,
}) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  // Use custom hook for submitting reviews
  const mutation = useSubmitReview(productId, {
    onSuccess: () => {
      onSubmit(rating, comment.trim());
      setRating(0);
      setComment('');
      onClose();
    },
  });

  const handleSubmit = () => {
    mutation.mutate({
      rating,
      comment: comment.trim(),
    });
  };

  if (!open) return null;

  const resolvedName = matchedVariation?.variant
    ? `${productData?.name ?? 'Product'} - ${matchedVariation.variant}`
    : (productData?.name ?? 'Product');
  const resolvedDescription = productData?.description ?? 'No description available.';

  const previewImage =
    matchedVariation?.thumbnail?.medium_url ||
    matchedVariation?.thumbnail?.original_url ||
    matchedVariation?.gallery?.[0]?.medium_url ||
    matchedVariation?.gallery?.[0]?.original_url ||
    productData?.thumbnail?.medium_url ||
    productData?.thumbnail?.original_url ||
    productData?.gallery?.[0]?.medium_url ||
    productData?.gallery?.[0]?.original_url;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-400/30 px-2 overflow-y-auto py-4 sm:py-0">
      <div
        className="
          bg-white rounded-xl shadow-lg p-4 sm:p-6 relative w-full
          max-w-[95%]
          md:max-w-2xl lg:max-w-3xl
          my-auto
          max-h-[95vh] overflow-y-auto
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between pt-5 sm:pt-0">
          <h2 className="text-xl font-semibold">Write a review</h2>
          <button
            className="cursor-pointer rounded-full bg-white border border-gray-300 text-gray-500 hover:text-black text-2xl p-2"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="text-black" size={18} />
          </button>
        </div>

        {/* Product Info Section */}
        <div
          className="
            flex flex-col items-center gap-4 mb-4 mt-1
            md:flex-row md:items-center
          "
        >
          {previewImage ? (
            <Image
              src={previewImage}
              alt={resolvedName}
              width={120}
              height={120}
              className="p-3 mx-auto w-[120px] md:w-[70px] object-contain"
            />
          ) : (
            <div className="p-3 mx-auto w-[120px] h-[120px] md:w-[70px] md:h-[70px] bg-gray-100 rounded-md" />
          )}

          <div className="flex-1 text-left">
            <h3 className="text-[16px] font-bold underline">{resolvedName}</h3>
            <p className="text-[14px] text-[var(--color-textGray)] mt-2 line-clamp-2">
              {resolvedDescription}
            </p>
          </div>
        </div>

        {/* Rating Section */}
        <div className="mb-4">
          <span className="font-medium text-sm">Overall rating</span>

          <div className="flex items-center gap-3 mt-2 justify-start md:justify-start w-full">
            <RatingInput value={rating} onChange={setRating} size={28} />

            {rating > 0 && <span className="text-sm text-gray-600">{rating.toFixed(1)}</span>}
          </div>
        </div>

        {/* Review Summary Section */}
        <div className="mb-4">
          <label className="font-medium text-sm block mb-2">Review Summary</label>
          <textarea
            className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            placeholder="Share your thoughts about this product..."
            value={comment}
            onChange={(e) => {
              const value = e.target.value;
              if (value.length <= MAX_LENGTH) {
                setComment(value);
              }
            }}
            rows={4}
            maxLength={MAX_LENGTH}
          />
          <div className="text-xs text-gray-500 mt-1 text-right">
            {comment.length}/{MAX_LENGTH} characters
          </div>
        </div>

        {/* Submit Button */}
        <button
          className="bg-black text-white py-3 rounded font-semibold mt-4 w-full md:w-auto md:float-right disabled:opacity-50 cursor-pointer inline-flex items-center justify-center md:px-6 md:py-2.5 md:text-base md:min-w-[260px] lg:px-8 lg:py-2.5 lg:text-lg lg:min-w-[300px]"
          disabled={rating === 0 || comment.trim().length === 0 || mutation.isPending}
          onClick={handleSubmit}
        >
          {mutation.isPending ? 'SUBMITTING...' : 'SUBMIT'}
        </button>
      </div>
    </div>
  );
};

export default WriteReviewDialog;
