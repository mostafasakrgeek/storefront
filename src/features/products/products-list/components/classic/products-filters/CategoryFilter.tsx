import { useState } from 'react';
// import Image from 'next/image';
import Link from 'next/link';
import type { FilterCategory } from '@/features/products/products-list/types';
// import arrow from '@/assets/arrow.svg';
interface CategoryFilterProps {
  categories: FilterCategory[];
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const [showAll, setShowAll] = useState(false);

  if (categories.length === 0) return null;

  const visibleCategories = showAll ? categories : categories.slice(0, 3);
  const hasMore = categories.length > 3;

  return (
    <div className="mb-8 border-b pb-4">
      <h3 className="text-sm font-bold mb-3">Categories</h3>
      {visibleCategories.map((cat) => (
        <Link
          key={cat.id}
          href={`/products?category=${cat.slug}`}
          className="flex items-center gap-2 py-2 hover:text-black text-[var(--color-text-secondary)]"
        >
          {/* comment this part till we implement the categories tree in the backend  */}
          {/* <Image src={arrow} alt="Arrow" className="w-3 h-3" /> */}
          <span className="text-sm">{cat.name.toLocaleUpperCase()}</span>
        </Link>
      ))}
      {hasMore && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm text-black underline mt-2 hover:no-underline cursor-pointer"
        >
          {showAll ? 'Show less' : 'See all'}
        </button>
      )}
    </div>
  );
}
