import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchReviews, submitReview } from '../api/fetchReviews';
import { toast } from 'sonner';
import { getLoginUrlWithReturn } from '@/features/auth/utils/loginRedirect';

type ApiErrorResponse = {
  message?: string;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const apiError = error.response?.data as ApiErrorResponse | undefined;
    return apiError?.message || error.message || 'Failed to submit review. Please try again.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Failed to submit review. Please try again.';
}

/**
 * Custom hook to fetch product reviews
 * @param productId - The product ID
 * @returns Query result with reviews data
 */
export function useReviews(productId: string) {
  return useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => fetchReviews(productId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Custom hook to submit a product review
 * @param productId - The product ID
 * @param options - Optional callbacks for success and error
 * @returns Mutation object with submit function and loading state
 */
export function useSubmitReview(
  productId: string,
  options?: {
    onSuccess?: () => void;
    onError?: (error: unknown) => void;
  }
) {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (reviewData: { rating: number; comment: string }) =>
      submitReview(productId, reviewData),
    onSuccess: () => {
      // Invalidate and refetch reviews
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
      toast.success('Review submitted successfully!');
      options?.onSuccess?.();
    },
    onError: (error: unknown) => {
      console.error('Error submitting review:', error);

      const status = error instanceof AxiosError ? error.response?.status : undefined;
      const errorMessage = getErrorMessage(error);

      // Show error toast
      toast.error(errorMessage);

      // Handle authentication error with redirect
      if (status === 401) {
        setTimeout(() => {
          router.replace(getLoginUrlWithReturn());
        }, 1500);
        return;
      }

      options?.onError?.(error);
    },
  });
}
