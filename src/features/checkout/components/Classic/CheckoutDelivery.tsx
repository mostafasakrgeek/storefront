'use client';

import React from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import useCheckoutStore from '@/features/checkout/store/checkoutStore';
import { cn } from '@/lib/utils'; // Make sure you have this utility

export default function CheckoutDelivery() {
  const options = useCheckoutStore((s) => s.deliveryOptions);
  const selectedDelivery = useCheckoutStore((s) => s.selectedDelivery?.id);
  const selectDelivery = useCheckoutStore((s) => s.selectDelivery);

  return (
    <div>
      <h3 className="font-semibold bg-muted text-sm py-2 px-6">Delivery Option</h3>

      <RadioGroup
        value={selectedDelivery != null ? String(selectedDelivery) : ''}
        onValueChange={(v) => selectDelivery(Number(v))}
        className={cn(
          'flex flex-wrap p-6 items-center',
          // Small screens
          'sm:flex-row flex-col items-start'
        )}
      >
        {options.map((opt, idx) => (
          <React.Fragment key={opt.id}>
            <label
              className={cn(
                'cursor-pointer',
                // Large screens only all except last one
                idx < options.length - 1 && 'sm:border-r border-border pr-8',
                // Large screens only all except first one
                idx !== 0 && 'sm:pl-4',
                // Remove default pl/borders on mobile
                idx !== 0 && 'sm:mt-0 mt-2'
              )}
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem className="h-5 w-5" value={String(opt.id)} />
                <div>
                  <p className="font-medium text-sm leading-5">{opt.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{opt.date}</p>
                </div>
              </div>
            </label>
          </React.Fragment>
        ))}
      </RadioGroup>
    </div>
  );
}
