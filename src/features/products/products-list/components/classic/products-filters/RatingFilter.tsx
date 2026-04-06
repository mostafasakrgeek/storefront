import React, { useId } from 'react';
import { Star } from 'lucide-react';
import { FilterSection } from './FilterSection';

interface RatingFilterProps {
  selected?: number;
  onSelect: (rating: number) => void;
  onClear: () => void;
}

const RATING_OPTIONS = [
  { value: 4, label: '4 stars & up' },
  { value: 3, label: '3 stars & up' },
  { value: 2, label: '2 stars & up' },
  { value: 1, label: '1 star & up' },
];

export function RatingFilter({ selected, onSelect, onClear }: RatingFilterProps) {
  const instanceId = useId();
  const optionsSorted = selected
    ? [
        ...RATING_OPTIONS.filter((o) => o.value === selected),
        ...RATING_OPTIONS.filter((o) => o.value !== selected),
      ]
    : RATING_OPTIONS;
  return (
    <FilterSection title="Rating" onClear={onClear} noBorder>
      <div className="flex flex-col gap-2">
        {optionsSorted.map((option) => (
          <label key={option.value} className="flex items-center gap-2 cursor-pointer group">
            <input
              type="radio"
              name={`${instanceId}-rating`}
              value={option.value}
              checked={selected === option.value}
              onChange={() => onSelect(option.value)}
              className="w-4 h-4 accent-black cursor-pointer"
            />
            <div className="flex items-center gap-1">
              {Array.from({ length: option.value }).map((_, i) => (
                <Star key={i} fill="currentColor" className="w-4 h-4 text-orange-400" />
              ))}
              <span className="text-sm ml-1 group-hover:text-black transition-colors">& up</span>
            </div>
          </label>
        ))}
      </div>
    </FilterSection>
  );
}
