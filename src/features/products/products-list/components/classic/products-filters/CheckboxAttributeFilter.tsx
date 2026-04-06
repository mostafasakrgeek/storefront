import React, { useId, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { FilterAttribute } from '@/features/products/products-list/types';
import { FilterSection } from './FilterSection';
import { FilterSearch } from './FilterSearch';

interface CheckboxAttributeFilterProps {
  attr: FilterAttribute;
  selected: number[];
  onToggle: (valueId: number) => void;
  onClear: () => void;
}

export function CheckboxAttributeFilter({
  attr,
  selected,
  onToggle,
  onClear,
}: CheckboxAttributeFilterProps) {
  const instanceId = useId();
  const [search, setSearch] = useState('');
  const [showMore, setShowMore] = useState(false);

  const OPTIONS_LIMIT = 10;

  const filtered = attr.values.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()));
  const selectedSet = new Set(selected);
  const filteredSorted = [
    ...filtered.filter((v) => selectedSet.has(v.id)),
    ...filtered.filter((v) => !selectedSet.has(v.id)),
  ];

  const hasMore = filteredSorted.length > OPTIONS_LIMIT;
  const displayedOptions = showMore ? filteredSorted : filteredSorted.slice(0, OPTIONS_LIMIT);
  const remainingCount = filteredSorted.length - OPTIONS_LIMIT;

  return (
    <FilterSection title={attr.name} onClear={onClear}>
      <FilterSearch value={search} onChange={setSearch} />
      <div className="space-y-1 max-h-50 overflow-y-auto px-1">
        {displayedOptions.map((val) => (
          <div key={val.id} className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              id={`${instanceId}-attr-${attr.id}-${val.id}`}
              checked={selected.includes(val.id)}
              onCheckedChange={() => onToggle(val.id)}
            />
            <Label
              htmlFor={`${instanceId}-attr-${attr.id}-${val.id}`}
              className="text-sm font-normal cursor-pointer"
            >
              {val.name}
            </Label>
          </div>
        ))}
        {filteredSorted.length === 0 && <p className="text-xs text-gray-400">No results</p>}

        {/* See More button */}
        {hasMore && (
          <button
            onClick={() => setShowMore(!showMore)}
            className="text-left mt-2 text-sm font-medium transition-colors"
            style={{ color: 'var(--color-primary)' }}
          >
            {showMore ? 'See Less' : `See All (+${remainingCount})`}
          </button>
        )}
      </div>
    </FilterSection>
  );
}
