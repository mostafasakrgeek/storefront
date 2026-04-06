import React, { useId, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { FilterBrand } from '@/features/products/products-list/types';
import { FilterSection } from './FilterSection';
import { FilterSearch } from './FilterSearch';

interface BrandFilterProps {
  brands: FilterBrand[];
  selected: number[];
  onToggle: (id: number) => void;
  onClear: () => void;
}

export function BrandFilter({ brands, selected, onToggle, onClear }: BrandFilterProps) {
  const instanceId = useId();
  const [search, setSearch] = useState('');

  const selectedSet = new Set(selected);

  const matchesSearch = (name: string) => name.toLowerCase().includes(search.toLowerCase());
  const isSelected = (id: number) => selectedSet.has(id);

  const filtered = brands.filter((b) => matchesSearch(b.name));
  const filteredSorted = [
    ...filtered.filter((b) => isSelected(b.id)),
    ...filtered.filter((b) => !isSelected(b.id)),
  ];

  return (
    <FilterSection title="Brands" onClear={onClear}>
      <FilterSearch value={search} onChange={setSearch} />
      <div className="space-y-1 max-h-50 overflow-y-auto px-1">
        {filteredSorted.map((brand) => (
          <div key={brand.id} className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              id={`${instanceId}-brand-${brand.id}`}
              checked={selected.includes(brand.id)}
              onCheckedChange={() => onToggle(brand.id)}
            />
            <Label
              htmlFor={`${instanceId}-brand-${brand.id}`}
              className="text-sm font-normal cursor-pointer"
            >
              {brand.name}
            </Label>
          </div>
        ))}
      </div>
    </FilterSection>
  );
}
