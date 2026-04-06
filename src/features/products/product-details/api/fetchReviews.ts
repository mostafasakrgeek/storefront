import { axiosInstance } from '@/shared/lib/axios';
import { API_ROUTES } from '@/shared/constants/apiRoutes';

import type {
  Review,
  ReviewSummary,
  ReviewsResponse,
  ApiReview,
  ApiResponse,
} from '../types/reviews';

function transformReview(apiReview: ApiReview): Review {
  return {
    id: apiReview.id.toString(),
    user: apiReview.customer.name.trim() || 'Anonymous',
    avatarUrl: apiReview.customer.avatar,
    rating: apiReview.rating,
    comment: apiReview.comment,
    date: new Date(apiReview.created_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    title: apiReview.title,
  };
}

/**
 * Calculate review summary from reviews array
 */
function calculateSummary(reviews: ApiReview[]): ReviewSummary {
  if (reviews.length === 0) {
    return {
      average: 0,
      total: 0,
      breakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };
  }

  const breakdown: { [star: number]: number } = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalRating = 0;

  reviews.forEach((review) => {
    breakdown[review.rating] = (breakdown[review.rating] || 0) + 1;
    totalRating += review.rating;
  });

  return {
    average: totalRating / reviews.length,
    total: reviews.length,
    breakdown,
  };
}

/**
 * Fetch product reviews
 * @param productId - The product ID
 * @returns Promise with reviews data
 */
export async function fetchReviews(productId: string): Promise<ReviewsResponse> {
  try {
    const response = await axiosInstance.get<ApiResponse>(API_ROUTES.PRODUCT_REVIEWS(productId));

    const apiData = response.data;
    const transformedReviews = apiData.data.map(transformReview);
    const comments = calculateSummary(apiData.data);

    return {
      comment: comments,
      reviews: transformedReviews,
    };
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
}

export async function submitReview(
  productId: string,
  reviewData: { rating: number; comment: string }
): Promise<Review> {
  try {
    const response = await axiosInstance.post<Review>(
      API_ROUTES.PRODUCT_REVIEWS(productId),
      reviewData
    );
    return response.data;
  } catch (error) {
    console.error('Error submitting review:', error);
    throw error;
  }
}
