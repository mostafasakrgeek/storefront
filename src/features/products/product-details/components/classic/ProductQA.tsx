'use client';
import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import AskQuestionDialog from './Dialogs/AskQuestionDialog';
import { useQuestions } from '@/features/products/product-details/hooks/useQuestions';
import type { Question, Answer } from '@/features/products/product-details/types/questions';

interface ProductQAProps {
  productId: string;
}

const ProductQA: React.FC<ProductQAProps> = ({ productId }) => {
  const [visibleCount, setVisibleCount] = useState(4);
  const [askDialogOpen, setAskDialogOpen] = useState(false);

  const { data, isLoading, error } = useQuestions(productId);

  const handleSeeMore = () => {
    const qa = data?.questions || [];
    setVisibleCount((prev) => Math.min(prev + 2, qa.length));
  };

  const handleSeeLess = () => {
    setVisibleCount(4);
  };

  const handleAskQuestion = () => {
    setAskDialogOpen(true);
  };

  const handleAskDialogSubmit = () => {
    setAskDialogOpen(false);
  };

  // Early return for loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded border border-[var(--color-border)] px-6 py-8">
        <div className="text-center text-gray-500">Loading questions...</div>
      </div>
    );
  }

  // Early return for error state
  if (error) {
    return (
      <div className="bg-white rounded border border-[var(--color-border)] px-6 py-8">
        <div className="text-center text-red-500">Failed to load questions</div>
      </div>
    );
  }

  const qa = data?.questions || [];

  return (
    <>
      <div className="bg-white rounded border border-[var(--color-border)] px-6 py-2 relative">
        {qa.length === 0 ? (
          <div className="mt-4 mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg">No Questions Yet</h2>
            <button
              onClick={handleAskQuestion}
              className="w-full sm:w-auto border border-black py-3 rounded text-sm font-medium text-black flex items-center justify-center gap-2 px-4 cursor-pointer"
            >
              ASK QUESTION
              <span>
                <ChevronRight />
              </span>
            </button>
          </div>
        ) : (
          <>
            {/* Single Button - Normal flow on mobile, Absolute on desktop */}
            <div className="pb-4 sm:absolute sm:right-6 sm:top-4 md:top-6">
              <button
                onClick={handleAskQuestion}
                className="w-full sm:w-auto border border-black py-3 rounded text-sm font-medium text-black flex items-center justify-center lg:justify-start gap-2 px-4 cursor-pointer"
              >
                ASK QUESTION
                <span>
                  <ChevronRight />
                </span>
              </button>
            </div>
          </>
        )}

        {qa.length > 0 &&
          qa.slice(0, visibleCount).map((item: Question) => (
            <div key={item.id} className="border-b pb-4 mb-4 mt-4">
              <div className="flex sm:flex-row  items-center sm:justify-between  justify-center gap-4">
                <h3 className="font-semibold sm:text-lg text-sm leading-snug flex-1">
                  {item.question}
                </h3>
              </div>
              <div className="text-xs text-[var(--color-light-gray)]">
                {new Date(item.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
              {item.answers && item.answers.length > 0 && (
                <div className="mt-3 space-y-2">
                  {item.answers.map((answer: Answer) => (
                    <div key={answer.id}>
                      <div className="">
                        <span className="text-xs text-black">
                          <span className="text-[var(--color-light-gray)]">Answer from</span>{' '}
                          {answer.user.name}
                        </span>
                      </div>
                      <div className="text-sm text-gray-700">{answer.answer}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

        {qa.length > 0 && visibleCount < qa.length && (
          <div className="flex justify-start ">
            <button
              className="text-md underline text-black mb-2 font-semibold cursor-pointer"
              onClick={handleSeeMore}
            >
              See All
            </button>
          </div>
        )}
        {qa.length > 0 && visibleCount === qa.length && (
          <div className="flex justify-start ">
            <button
              className="text-md underline text-black mb-2 font-semibold cursor-pointer"
              onClick={handleSeeLess}
            >
              See Less
            </button>
          </div>
        )}
      </div>
      {askDialogOpen && (
        <AskQuestionDialog
          onClose={() => setAskDialogOpen(false)}
          onSubmit={handleAskDialogSubmit}
          productId={productId}
        />
      )}
    </>
  );
};

export default ProductQA;
