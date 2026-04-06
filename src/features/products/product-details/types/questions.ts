export interface Answer {
  id: number;
  answer: string;
  user: {
    id: number;
    name: string;
  };
  created_at: string;
}

export interface Question {
  id: number;
  question: string;
  customer: {
    id: number;
    name: string;
  };
  answers: Answer[];
  created_at: string;
}

export interface QuestionsResponse {
  questions: Question[];
  pagination?: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: number;
    to: number;
  };
}
