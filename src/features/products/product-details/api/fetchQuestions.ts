import { axiosInstance } from '@/shared/lib/axios';
import { API_ROUTES } from '@/shared/constants/apiRoutes';
import type { Question, QuestionsResponse } from '../types/questions';

interface ApiResponse {
  status: number;
  message: string;
  data: Question[];
  pagination?: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number;
    to: number;
  };
}

export async function fetchQuestions(productId: string): Promise<QuestionsResponse> {
  try {
    const response = await axiosInstance.get<ApiResponse>(
      API_ROUTES.PRODUCT_QUESTIONS(productId)
    );
    
    const apiData = response.data;
    
    return {
      questions: apiData.data,
      pagination: apiData.pagination,
    };
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw error;
  }
}

export async function submitQuestion(
  productId: string,
  questionData: { question: string }
): Promise<Question> {
  try {
    const response = await axiosInstance.post<Question>(
      API_ROUTES.PRODUCT_QUESTIONS(productId),
      questionData
    );
    return response.data;
  } catch (error) {
    console.error('Error submitting question:', error);
    throw error;
  }
}
