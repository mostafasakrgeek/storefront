import { X } from 'lucide-react';
import React from 'react';

import { sanitizeAndParseHtml } from "@/shared/utils/sanitizeHtml";

interface DeliveryDetailsDialogProps {
  onClose: () => void;
  title?: string;
  content?: string;
}

const DeliveryDetailsDialog: React.FC<DeliveryDetailsDialogProps> = ({ onClose, title, content }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100/50">
      <div className="bg-white rounded-xl px-6 max-w-xl w-full relative pb-8 pt-5 max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl">{title || 'Delivery Details'}</h2>
          <button
            className="cursor-pointer rounded-full bg-white border border-gray-300 text-gray-500 hover:text-black text-2xl p-2"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="text-black" size={18}/>
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          {content && (
            <div 
              className="prose prose-sm max-w-none text-gray-700" 
            >
              {sanitizeAndParseHtml(content)}
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default DeliveryDetailsDialog;
