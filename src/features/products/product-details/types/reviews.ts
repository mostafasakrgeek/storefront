export interface Review {
  id?: string;
  user: string;
  avatarUrl?: string | null;
  rating: number;
  comment: string;
  date: string;
  title: string;
}

export interface ReviewSummary {
  average: number;
  total: number;
  breakdown: { [star: number]: number };
}

export interface ReviewsResponse {
  comment: ReviewSummary;
  reviews: Review[];
}

// Backend API response structure
export interface ApiReview {
  id: number;
  title: string;
  rating: number;
  comment: string;
  customer: {
    id: number;
    name: string;
    avatar: string | null;
  };
  created_at: string;
  updated_at: string;
}

export interface ApiResponse {
  status: number;
  message: string;
  data: ApiReview[];
  pagination: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number;
    to: number;
  };
}
