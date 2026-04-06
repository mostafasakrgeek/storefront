import { AxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchQuestions, submitQuestion } from '../api/fetchQuestions';
import { toast } from 'sonner';
import { getLoginUrlWithReturn } from '@/features/auth/utils/loginRedirect';

type ApiErrorResponse = {
  message?: string;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const apiError = error.response?.data as ApiErrorResponse | undefined;
    return apiError?.message || error.message || 'Failed to submit question. Please try again.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Failed to submit question. Please try again.';
}

/**
 * Custom hook to fetch product questions
 * @param productId - The product ID
 * @returns Query result with questions data
 */
export function useQuestions(productId: string) {
  return useQuery({
    queryKey: ['questions', productId],
    queryFn: () => fetchQuestions(productId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}

/**
 * Custom hook to submit a product question
 * @param productId - The product ID
 * @param options - Optional callbacks for success and error
 * @returns Mutation object with submit function and loading state
 */
export function useSubmitQuestion(
  productId: string,
  options?: {
    onSuccess?: () => void;
    onError?: (error: unknown) => void;
  }
) {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (questionData: { question: string }) => submitQuestion(productId, questionData),
    onSuccess: () => {
      // Invalidate and refetch questions
      queryClient.invalidateQueries({ queryKey: ['questions', productId] });
      toast.success('Question submitted successfully!');
      options?.onSuccess?.();
    },
    onError: (error: unknown) => {
      console.error('Error submitting question:', error);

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
