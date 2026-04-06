'use client';

import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { PlusIcon } from 'lucide-react';
import useCheckoutStore from '@/features/checkout/store/checkoutStore';

export default function CheckoutAddresses() {
  const addresses = useCheckoutStore((s) => s.addresses);
  const selectedAddress = useCheckoutStore((s) => s.selectedAddress);
  const selectAddress = useCheckoutStore((s) => s.selectAddress);

  return (
    <div>
      <h3 className="font-semibold bg-muted text-sm py-2 px-6">Shipping Address</h3>

      <div className="p-6">
        <RadioGroup
          value={`${selectedAddress?.id ?? undefined}`}
          onValueChange={(v) => selectAddress(Number(v))}
          className="space-y-4"
        >
          {addresses.map((addr) => (
            <label key={addr.id} className="flex items-center gap-3 rounded-lg cursor-pointer">
              <RadioGroupItem value={`${addr.id}`} />
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{addr.type}</span>
                  <Badge variant="secondary" className="text-[9px]">
                    {addr.type}
                  </Badge>
                  {addr.isDefault && (
                    <Badge className="ml-auto text-[11px] bg-[#FFCB05] text-primary px-4">
                      Default
                    </Badge>
                  )}
                </div>
                <p className="text-sm">{addr.addressLine}</p>
                <p className="text-xs text-primary/70">{addr.phone}</p>
              </div>
            </label>
          ))}
        </RadioGroup>
        <button className="mt-5 border border-primary/85 text-primary/85 h-9.5 px-5 rounded-sm flex items-center gap-2 text-sm">
          <PlusIcon size={14} /> ADD ADDRESS
        </button>
      </div>
    </div>
  );
}
