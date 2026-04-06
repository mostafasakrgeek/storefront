'use client';
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useSubmitQuestion } from '@/features/products/product-details/hooks/useQuestions';

interface AskQuestionDialogProps {
  onClose: () => void;
  onSubmit: () => void;
  productId: string;
}

const MAX_LENGTH = 150;

const AskQuestionDialog: React.FC<AskQuestionDialogProps> = ({ onClose, onSubmit, productId }) => {
  const [question, setQuestion] = useState('');
  
  const mutation = useSubmitQuestion(productId, {
    onSuccess: () => {
      setQuestion('');
      onSubmit();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      mutation.mutate({ question: question.trim() });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-200/50 ">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-xl w-full relative">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Ask Question</h2>
          <button
            className="cursor-pointer rounded-full bg-white border border-gray-300 text-gray-500 hover:text-black text-2xl p-2"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="text-black" size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
        <textarea
                className="w-full border border-gray-300 rounded-md p-4 text-sm resize-x resize-y
                            focus:outline-none focus:ring-2 focus:ring-black min-h-[120px]"
                placeholder="Have a question? Ask here..."
                maxLength={MAX_LENGTH}
                value={question}
                onChange={e => setQuestion(e.target.value)}
                />

          <div className="flex flex-col items-end justify-end w-full mt-2 space-y-2">
            <span className="text-xs text-gray-400">{question.length}/{MAX_LENGTH}</span>
           <button
                type="submit"
                className="bg-black text-white px-5 w-[280px] py-3.5 rounded-sm font-normal text-md hover:bg-gray-900 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!question.trim() || mutation.isPending}
                >
                {mutation.isPending ? 'SUBMITTING...' : 'SUBMIT'}
                </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AskQuestionDialog;
