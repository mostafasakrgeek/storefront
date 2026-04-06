import Image, { type StaticImageData } from 'next/image';
import type { ProductTab } from '@/features/products/product-details/types';
import DeliveryCar from '@public/ProductDetailsImages/delivery.svg';
import card from '@public/ProductDetailsImages/return.svg';
import warranty from '@public/ProductDetailsImages/Frame.svg';
import care from '@public/ProductDetailsImages/line.svg';
import { useState } from 'react';
import DeliveryDetailsDialog from './Dialogs/DeliveryDetailsDialog';

import { sanitizeAndParseHtml } from '@/shared/utils/sanitizeHtml';

interface ProductPolicyProps {
  tabs?: ProductTab[];
}

// Map tab keys to their icons
const getIconForKey = (key: string): StaticImageData => {
  const iconMap: Record<string, StaticImageData> = {
    warranty: warranty,
    delivery: DeliveryCar,
    return_policy: card,
    care_instructions: care,
  };
  return iconMap[key] ?? warranty;
};

export default function ProductPolicy({ tabs }: ProductPolicyProps) {
  // Filter to get only 'block' type tabs for policy section
  const policyBlocks =
    tabs?.filter((tab) => tab.type === 'block').sort((a, b) => a.sort_order - b.sort_order) || [];
  const [showDeliveryDialog, setShowDeliveryDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState<{ title: string; content: string } | null>(
    null
  );

  const handleOpenDialog = (title: string, content: string) => {
    setDialogContent({ title, content });
    setShowDeliveryDialog(true);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Dynamic Policy Blocks from API */}
      {policyBlocks.length > 0 ? (
        policyBlocks.map((block) => (
          <div key={block.id} className="bg-white rounded-md shadow-sm space-y-3">
            <div className="flex items-center gap-2 px-3 py-2 border border-b border-[var(--color-greyBorder)]">
              <div className="flex items-center justify-center w-8 h-8 rounded-md border border-[var(--color-greyBorder)]">
                <Image src={getIconForKey(block.key)} alt={block.title} className="text-black/60" />
              </div>
              <h4 className="text-md text-[var(--color-mdGray)]">{block.title}</h4>
            </div>
            <div className="px-4 pb-2 text-[14px] text-black/70">
              <div className="prose prose-sm max-w-none line-clamp-3">
                {sanitizeAndParseHtml(block.content)}
              </div>
              <div className="flex justify-end">
                {block.content.length >= 150 && (
                  <button
                    className="mt-1 text-sm underline text-black/70 cursor-pointer"
                    onClick={() => handleOpenDialog(block.title, block.content)}
                  >
                    Details
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center text-gray-500 py-10">
          No policy information available for this product.
        </div>
      )}

      {/* Dynamic Dialog */}
      {showDeliveryDialog && dialogContent && (
        <DeliveryDetailsDialog
          onClose={() => {
            setShowDeliveryDialog(false);
            setDialogContent(null);
          }}
          title={dialogContent.title}
          content={dialogContent.content}
        />
      )}
    </div>
  );
}
