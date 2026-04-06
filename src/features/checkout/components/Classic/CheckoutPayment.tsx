'use client';

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { CircleAlert, PlusIcon } from 'lucide-react';
import useCheckoutStore from '@/features/checkout/store/checkoutStore';

export default function CheckoutPayment() {
  const paymentMethods = useCheckoutStore((s) => s.payments);
  const selected = useCheckoutStore((s) => s.selectedPayment?.id);
  const selectPayment = useCheckoutStore((s) => s.selectPayment);

  return (
    <div>
      <h3 className="font-semibold bg-muted text-sm py-2 px-6">Payment Methods</h3>

      <div className="p-6">
        <RadioGroup
          value={selected ?? undefined}
          onValueChange={(v) => selectPayment(v)}
          className="space-y-4"
        >
          {paymentMethods.map((p) => (
            <label key={p.id} className="flex items-center gap-3 rounded-lg cursor-pointer">
              <RadioGroupItem value={p.id} />
              <Image
                src={p.imageUrl}
                alt={'Method'}
                width={32}
                height={32}
                className="object-contain"
              />
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm mb-0.5">
                    {p.type}
                    {/* {p.lastFour ? `(*** ${p.lastFour})` : ''} */}
                  </span>
                  {p.isDefault && (
                    <Badge className="ml-auto text-[11px] bg-[#FFCB05] text-primary px-4">
                      Default
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-primary/70 flex gap-1">
                  {p.type.toLowerCase() === 'cash on delivery' && <CircleAlert size="12" />}{' '}
                  <span>{p.subtitle}</span>
                </div>
              </div>
            </label>
          ))}
        </RadioGroup>

        <button className="mt-5 border border-primary h-9.5 px-5 rounded-sm flex items-center gap-2 text-sm">
          <PlusIcon size={14} /> ADD METHOD
        </button>
      </div>
    </div>
  );
}
