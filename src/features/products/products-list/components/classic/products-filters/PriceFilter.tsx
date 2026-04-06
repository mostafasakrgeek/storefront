import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { FilterSection } from './FilterSection';

interface PriceFilterProps {
  priceRange: { min: number; max: number };
  activeMin?: number;
  activeMax?: number;
  onPriceChange: (min?: number, max?: number) => void;
  onClear: () => void;
}

export function PriceFilter({
  priceRange,
  activeMin,
  activeMax,
  onPriceChange,
  onClear,
}: PriceFilterProps) {
  const [draftRange, setDraftRange] = useState<[number, number]>([priceRange.min, priceRange.max]);

  const [isEditing, setIsEditing] = useState(false);

  const displayedRange: [number, number] = isEditing
    ? draftRange
    : [activeMin ?? priceRange.min, activeMax ?? priceRange.max];

  const handleSliderChange = (values: number[]) => {
    if (values.length === 2) {
      setIsEditing(true);
      setDraftRange([values[0], values[1]]);
    }
  };

  const handleSliderCommit = (values: number[]) => {
    if (values.length !== 2) return;

    const [min, max] = values;
    onPriceChange(
      min === priceRange.min ? undefined : min,
      max === priceRange.max ? undefined : max
    );
  };

  const handleClear = () => {
    setIsEditing(false);
    setDraftRange([priceRange.min, priceRange.max]);
    onClear();
  };

  return (
    <>
      <div className="font-semibold">Refine By</div>
      <FilterSection title="Price" onClear={handleClear}>
        <div className="space-y-4 px-1">
          <Slider
            min={priceRange.min}
            max={priceRange.max}
            step={1}
            value={displayedRange}
            onValueChange={handleSliderChange}
            onValueCommit={handleSliderCommit}
            className="w-full"
          />

          <div className="flex  justify-center items-start text-sm gap-2">
            <span className="text-start text-(--color-text-primary) border rounded px-8 py-1">
              {displayedRange[0].toLocaleString()}
            </span>
            <span className="text-start text-(--color-text-primary) border rounded px-8 py-1">
              {displayedRange[1].toLocaleString()}
            </span>
          </div>
        </div>
      </FilterSection>
    </>
  );
}
