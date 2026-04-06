'use client';

import { useState } from 'react';
import type { ProductAttribute } from '@/features/products/product-details/types';
import SizeGuideDialog from './Dialogs/SizeGuideDialog';

interface ProductAttributeSelectorProps {
  attribute: ProductAttribute;
  selectedOptionId: number | null;
  availableOptionIds: Set<number>;
  onSelect: (optionId: number) => void;
  disabled?: boolean;
}

export default function ProductAttributeSelector({
  attribute,
  selectedOptionId,
  availableOptionIds,
  onSelect,
  disabled = false,
}: ProductAttributeSelectorProps) {
  const [showDialogGuide, setShowDialogGuide] = useState(false);

  // Render based on attribute type
  if (attribute.type === 'color') {
    return (
      <div>
        <h1 className="text-[16px] mb-2 text-[var(--text-primary)]">{attribute.name}</h1>

        <div className="flex flex-wrap gap-2">
          {attribute.options.map((option) => {
            const isAvailable = availableOptionIds.has(option.id);
            const isSelected = selectedOptionId === option.id;
            const isDisabled = disabled || !isAvailable;

            return (
              <button
                key={option.id}
                type="button"
                disabled={isDisabled}
                onClick={() => !isDisabled && onSelect(option.id)}
                className={`relative flex items-center justify-center w-10 h-9 p-0 rounded-[2px] transition-all
                  ${
                    isSelected && !isDisabled
                      ? 'border border-black bg-white'
                      : isDisabled
                        ? 'border border-dashed border-[#E5E5E5] bg-[var(--color-greyBorder)]'
                        : 'border border-gray-300 bg-white'
                  }
                  ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                {/* Color swatch */}
                <span
                  className="block w-9 h-8 rounded-[2px]"
                  style={{
                    backgroundColor: option.color_code || option.name,
                    opacity: isDisabled ? 0.4 : 1,
                  }}
                />

                {/* Diagonal slash for unavailable */}
                {isDisabled && (
                  <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="absolute w-[120%] h-[1px] bg-[#D5D5D5] -rotate-42 origin-center z-10" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Default: radio type (for Size, etc.)
  return (
    <div className="mt-1">
      <div className="flex items-center justify-between">
        <span className="font-medium">{attribute.name}:</span>
      </div>

      <div className="flex gap-2 mt-2 flex-wrap">
        {attribute.options.map((option) => {
          const isAvailable = availableOptionIds.has(option.id);
          const isSelected = selectedOptionId === option.id;
          const isDisabled = disabled || !isAvailable;

          return (
            <button
              key={option.id}
              type="button"
              disabled={isDisabled}
              onClick={() => !isDisabled && onSelect(option.id)}
              className={`
                relative
                w-[95px]
                h-10
                rounded-[4px]
                flex
                items-center
                justify-center
                text-base
                transition-all
                ${
                  isSelected && !isDisabled
                    ? 'bg-black text-white border border-black'
                    : isDisabled
                      ? 'bg-[var(--color-greyBorder)] border border-dashed border-[rgba(0,0,0,0.10)] text-[#6F6F6F]'
                      : 'bg-white border border-gray-300 text-[#6F6F6F]'
                }
                ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {option.name}

              {/* Diagonal slash for unavailable */}
              {isDisabled && (
                <span className="absolute inset-0 pointer-events-none overflow-hidden">
                  <span
                    className="
                      absolute
                      left-1/2
                      top-1/2
                      w-[100px]
                      h-[1px]
                      bg-[#E5E5E5]
                      -translate-x-1/2
                      -translate-y-1/2
                      -rotate-22
                    "
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {showDialogGuide && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 max-w-md">
            <h2 className="text-xl font-bold mb-4">Size Guide</h2>
            <SizeGuideDialog onClose={() => setShowDialogGuide(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
