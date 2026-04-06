import React, { useState } from 'react';
import type { FilterAttribute } from '@/features/products/products-list/types';
import { FilterSection } from './FilterSection';

interface ColorAttributeFilterProps {
  attr: FilterAttribute;
  selected: number[];
  onToggle: (valueId: number) => void;
  onClear: () => void;
}

export function ColorAttributeFilter({
  attr,
  selected,
  onToggle,
  onClear,
}: ColorAttributeFilterProps) {
  const [showMore, setShowMore] = useState(false);

  const COLORS_LIMIT = 12;
  const selectedSet = new Set(selected);
  const sortedColors = [
    ...attr.values.filter((v) => selectedSet.has(v.id)),
    ...attr.values.filter((v) => !selectedSet.has(v.id)),
  ];

  const hasMore = sortedColors.length > COLORS_LIMIT;
  const displayedColors = showMore ? sortedColors : sortedColors.slice(0, COLORS_LIMIT);
  const remainingCount = sortedColors.length - COLORS_LIMIT;

  return (
    <FilterSection title={attr.name} onClear={onClear}>
      <div className="flex flex-col gap-3">
        {/* Color swatches grid */}
        <div className="flex flex-wrap gap-2">
          {displayedColors.map((val) => {
            const isSelected = selected.includes(val.id);
            const swatchColor = val.color_code ?? '#ccc';

            return (
              <button
                type="button"
                key={val.id}
                title={val.name}
                aria-label={val.name}
                aria-pressed={isSelected}
                onClick={() => onToggle(val.id)}
                className={`w-10 h-10 rounded-full p-px transition-all cursor-pointer ${
                  isSelected ? 'border-2 border-black' : 'border border-gray-300'
                }`}
              >
                <div
                  className="w-full h-full rounded-full"
                  style={{ backgroundColor: swatchColor }}
                />
              </button>
            );
          })}
        </div>

        {/* Show More button */}
        {hasMore && (
          <button
            onClick={() => setShowMore(!showMore)}
            className="text-left mt-2 text-sm text-(--color-primary) font-medium transition-colors"
          >
            {showMore ? 'See Less' : `See All (+${remainingCount})`}
          </button>
        )}
      </div>
    </FilterSection>
  );
}
