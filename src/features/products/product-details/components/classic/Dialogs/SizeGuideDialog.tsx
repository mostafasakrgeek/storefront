'use client';
import React from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';

interface SizeGuideDialogProps {
  onClose: () => void;
}

const SizeGuideDialog: React.FC<SizeGuideDialogProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-200/50 p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl w-full relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Size Guide</h2>
          <button
            className="cursor-pointer rounded-full bg-white border border-gray-300 text-gray-500 hover:text-black text-2xl p-2"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="text-black" size={18} />
          </button>
        </div>
        
        <div className="relative w-full">
          <Image
            src="/ProductDetailsImages/sizeGuid.png"
            alt="Size Guide"
            width={1200}
            height={800}
            className="w-full h-auto rounded-lg"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default SizeGuideDialog;
