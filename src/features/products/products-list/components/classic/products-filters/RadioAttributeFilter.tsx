import React, { useId, useState } from 'react';
import type { FilterAttribute } from '@/features/products/products-list/types';
import { FilterSection } from './FilterSection';
import { FilterSearch } from './FilterSearch';

interface RadioAttributeFilterProps {
  attr: FilterAttribute;
  selected?: number | number[];
  onSelect: (valueId: number) => void;
  onClear: () => void;
}

export function RadioAttributeFilter({
  attr,
  selected,
  onSelect,
  onClear,
}: RadioAttributeFilterProps) {
  const instanceId = useId();
  const [search, setSearch] = useState('');
  const selectedArray = Array.isArray(selected) ? selected : selected ? [selected] : [];
  const selectedSet = new Set(selectedArray);
  const filtered = attr.values.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()));
  const filteredSorted = [
    ...filtered.filter((v) => selectedSet.has(v.id)),
    ...filtered.filter((v) => !selectedSet.has(v.id)),
  ];
  // see all and see less button
  const [showAll, setShowAll] = useState(false);
  const displayedValues = showAll ? filteredSorted : filteredSorted.slice(0, 10);
  const hasMore = filteredSorted.length > 10;

  return (
    <FilterSection title={attr.name} onClear={onClear}>
      <FilterSearch value={search} onChange={setSearch} />
      <div className="space-y-1">
        <div className="flex flex-wrap gap-2">
          {displayedValues.map((val) => (
            <button
              key={val.id}
              id={`${instanceId}-attr-${attr.id}-${val.id}`}
              type="button"
              onClick={() => onSelect(val.id)}
              className={`flex h-10 min-w-[95px] items-center justify-center rounded-[4px] border px-4 text-base transition-all cursor-pointer ${
                selectedSet.has(val.id)
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300 bg-white text-[#6F6F6F]'
              }`}
              aria-pressed={selectedSet.has(val.id)}
            >
              {val.name}
            </button>
          ))}
        </div>

        {filteredSorted.length === 0 && <p className="text-xs text-gray-400">No results</p>}

        {hasMore && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-left mt-2 text-sm font-medium transition-colors"
            style={{ color: 'var(--color-primary)' }}
          >
            {showAll ? 'See Less' : `See All (${filteredSorted.length - displayedValues.length})`}
          </button>
        )}
      </div>
    </FilterSection>
  );
}
