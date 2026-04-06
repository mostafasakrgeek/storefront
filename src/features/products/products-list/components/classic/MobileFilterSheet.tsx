'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Filter } from 'lucide-react';
import { ProductFilters } from './ProductFilters';
import type { ActiveFilters, FiltersData } from '@/features/products/products-list/types';

type MobileFilterSheetProps = {
  filtersData: FiltersData;
  activeFilters: ActiveFilters;
  onFiltersChange: (next: ActiveFilters) => void;
};

export function MobileFilterSheet({
  filtersData,
  activeFilters,
  onFiltersChange,
}: MobileFilterSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex lg:hidden items-center gap-2 px-4 py-2 bg-white border rounded-md shadow-sm text-sm font-medium hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100vh-2rem)] max-w-sm w-[90vw] mx-auto my-auto overflow-hidden flex flex-col p-0 rounded-lg shadow-lg">
        <DialogHeader className="px-6 pt-6 pb-0 flex-shrink-0">
          <DialogTitle className="text-lg font-semibold">Filters</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <ProductFilters
            filtersData={filtersData}
            activeFilters={activeFilters}
            onFiltersChange={onFiltersChange}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
