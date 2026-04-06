'use client';

import { useState, ComponentType } from 'react';
import { Star } from 'lucide-react';
import ReactRating from 'react-rating';

// Cast to bypass React 19 type incompatibility with legacy react-rating types
const Rating = ReactRating as ComponentType<{
  initialRating?: number;
  fractions?: number;
  onChange?: (value: number) => void;
  emptySymbol?: React.ReactNode;
  fullSymbol?: React.ReactNode;
  readonly?: boolean;
}>;

type RatingInputProps = {
  value?: number;
  onChange?: (value: number) => void;
  size?: number;
  showValue?: boolean;
};

export default function RatingInput({
  value,
  onChange,
  size = 24,
  showValue = false,
}: RatingInputProps) {
  const [internal, setInternal] = useState(0);
  const isControlled = typeof value === 'number' && typeof onChange === 'function';
  const ratingValue = isControlled ? (value as number) : internal;

  const handleChange = (v: number) => {
    if (isControlled) {
      onChange?.(v);
    } else {
      setInternal(v);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Rating
        initialRating={ratingValue}
        fractions={2}
        onChange={(v: number) => handleChange(v)}
        emptySymbol={
          <Star
            size={size}
            className="text-[var(--color-gray-filled)] fill-[var(--color-gray-filled)]"
          />
        }
        fullSymbol={
          <Star size={size} className="text-[var(--color-orange)] fill-[var(--color-orange)]" />
        }
      />
      {showValue && <span className="text-sm text-gray-600">{ratingValue}</span>}
    </div>
  );
}
