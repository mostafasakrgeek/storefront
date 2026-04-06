'use client';

import React, { useEffect } from 'react';
import { toast } from "sonner";
import { Instagram, X, Copy } from 'lucide-react';
import faceBook from '@public/ProductDetailsImages/Facebook.svg';
import pinterestIcon from '@public/ProductDetailsImages/paintrest.svg';
import emailIcon from '@public/ProductDetailsImages/Mail.svg';
import smsIcon from '@public/ProductDetailsImages/SMS.svg';
import Image from 'next/image';

const shareOptions = [
  { key: 'facebook', name: 'Facebook', icon: <Image src={faceBook} alt="Facebook" />, bg: 'bg-[#3D5A96]', hover: 'hover:bg-[#166FE5]' },
  { key: 'x', name: 'X', icon: <svg className="p-1" xmlns="http://www.w3.org/2000/svg" width="29" height="27" viewBox="0 0 29 27" fill="none">
  <path d="M0.068952 0L11.1373 14.8026L0 26.8381H2.50729L12.259 16.3013L20.1373 26.8381H28.6682L16.9776 11.2029L27.3447 0H24.8374L15.8576 9.70409L8.60146 0H0.0706147H0.068952ZM3.75504 1.84696H7.67321L24.9787 24.9911H21.0605L3.75504 1.84696Z" fill="white"/>
</svg>, bg: 'bg-black', hover: 'hover:bg-neutral-800' },
  { key: 'pinterest', name: 'Pinterest', icon: <Image src={pinterestIcon} alt="Pinterest" className="p-1"/>, bg: 'bg-[#FF0000]', hover: 'hover:bg-[#CC0000]' },
  { key: 'whatsapp', name: 'WhatsApp', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M11.9951 0C15.1717 0.000123229 18.1608 1.23751 20.4053 3.4873C22.6499 5.7373 24 8.72165 24 11.8984C23.9999 18.4553 18.5466 23.7908 11.9951 23.791H11.9893C9.99651 23.791 8.0413 23.2928 6.30566 22.3447L0 24L1.6875 17.8389C0.648332 16.0336 0.101562 13.9871 0.101562 11.8926C0.101714 5.33556 5.43807 0 11.9951 0ZM12 2.00879C6.54652 2.00879 2.1105 6.44449 2.11035 11.8926C2.11035 13.7621 2.63016 15.5784 3.62109 17.1533L3.85742 17.5283L2.86035 21.1768L6.59961 20.1963L6.95898 20.4111C8.475 21.311 10.2166 21.7871 11.9951 21.7871C17.443 21.7869 21.9911 17.3517 21.9912 11.8984C21.9966 9.25737 20.8496 6.77687 18.9854 4.90723C17.1211 3.03767 14.641 2.00879 12 2.00879ZM7.77832 6.40723C7.97653 6.40723 8.17525 6.40725 8.34668 6.41797C8.52878 6.42859 8.77469 6.34866 9.01562 6.92676C9.26205 7.5214 9.85762 8.98379 9.93262 9.13379C10.0076 9.28371 10.0553 9.45524 9.95898 9.65332C9.3912 10.7889 8.78087 10.7516 9.08594 11.2764C10.2376 13.253 11.3837 13.9394 13.1299 14.8125C13.4245 14.9625 13.602 14.9355 13.7734 14.7373C13.9504 14.5335 14.5177 13.8692 14.7158 13.5693C14.914 13.2694 15.1126 13.3181 15.3857 13.4199C15.6592 13.5165 17.1212 14.2337 17.416 14.3838C17.7105 14.5284 17.9088 14.6035 17.9785 14.7373C18.0535 14.8605 18.0539 15.4552 17.8076 16.1514C17.5612 16.8478 16.377 17.4806 15.8037 17.5664C14.8609 17.7057 14.1211 17.6356 12.2354 16.8213C9.25162 15.5301 7.30722 12.5302 7.15723 12.332C7.01249 12.1337 5.94629 10.7193 5.94629 9.25684C5.9464 7.79454 6.71216 7.07635 6.98535 6.77637C7.25844 6.48189 7.5801 6.40729 7.77832 6.40723Z" fill="white"/>
</svg>, bg: 'bg-[#25D366]', hover: 'hover:bg-[#1EBE57]' },
  { key: 'instagram', name: 'Instagram', icon: <Instagram size={20} />,  bg: 'bg-gradient-to-tr from-[#E09B3D] via-[#C21975] to-[#2F75EC]', hover: 'hover:opacity-90' },
  { key: 'email', name: 'Email', icon: <Image src={emailIcon} alt="Email" />, bg: 'bg-[#2F75EC]', hover: 'hover:bg-[#2764D6]' },
  { key: 'sms', name: 'SMS', icon: <Image src={smsIcon} alt="SMS" />, bg: 'bg-[#D9D9D9]', hover: 'hover:bg-gray-400' },
];


interface ShareProductDialogProps {
  open: boolean;
  onClose: () => void;
  productUrl: string;
}

const ShareProductDialog: React.FC<ShareProductDialogProps> = ({ open, onClose, productUrl }) => {
 useEffect(() => {
  if (!open) return;
  const handleKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };
  window.addEventListener('keydown', handleKey);
  return () => window.removeEventListener('keydown', handleKey);
}, [open, onClose]);

if (!open) return null;

  
  const handleCopy = () => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = productUrl;
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (!success) throw new Error('execCommand failed');
      toast.success('Copied to clipboard');
    } catch (e) {
      toast.error('Copy failed');
    }
  };

  const openWindow = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async (key: string) => {
    const encodedUrl = encodeURIComponent(productUrl);
    const text = encodeURIComponent('Check out this product');

    switch (key) {
      case 'facebook':
        openWindow(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`);
        break;
      case 'x':
        openWindow(`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${text}`);
        break;
          case 'pinterest':
        openWindow(
          `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${text}`
        );
        break;
      case 'whatsapp': {
          const waText = encodeURIComponent(
            `Check this product 👇\n${productUrl}`
          );
          openWindow(`https://wa.me/?text=${waText}`);
          break;
        }
      case 'instagram':
      await handleCopy();
      toast.info('Link copied. Paste it in Instagram.');
      break;

      case 'email': {
        const subject = encodeURIComponent('Check out this product');
        const body = encodeURIComponent(`${productUrl}\n\nThought you might like this.`);
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
        break;
      }
      case 'sms': {
        // sms: URL schemes vary across platforms; use generic body param
        const body = encodeURIComponent(`Check this product: ${productUrl}`);
        // ios uses &body=, android supports ?body=
        window.location.href = `sms:?body=${body}`;
        break;
      }
      default:
        break;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-400/60"
    >
      <div className="bg-white rounded-xl shadow-lg p-6 relative">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">Share this product</h2>
          <button
            className="cursor-pointer rounded-full bg-white border border-gray-300 text-gray-500 hover:text-black text-2xl p-2"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="text-black" size={18} />
          </button>
        </div>
        <div className="text-gray-500 text-base mb-4">If you like this product share it with your friends.</div>
         <div className="flex gap-4 mb-4 flex-wrap">
          {shareOptions.map(opt => (
            <button
              key={opt.name}
              onClick={() => handleShare(opt.key)}
              className="flex flex-col items-center gap-1 w-16"
            >
              <span
                className={`w-12 h-12 rounded-full flex items-center justify-center 
                text-white transition-all duration-200 
                shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer
                ${opt.bg} ${opt.hover}`}
                >
                {opt.icon}
                </span>

              <span className="text-xs text-gray-700 font-medium mt-1">{opt.name}</span>
            </button>
          ))}
        </div>
        <div className="text-sm font-medium mb-1">Or copy link</div>
        <div className="flex items-center gap-2 border rounded px-2 py-1 bg-gray-50">
          <input
            type="text"
            value={productUrl}
            readOnly
            className="flex-1 bg-transparent outline-none text-gray-700 text-sm py-2"
          />
          <button
            className="p-2 hover:bg-gray-200 rounded cursor-pointer transition"
            onClick={handleCopy}
            aria-label="Copy link"
          >
            <Copy size={20} className='text-[#222222]'/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareProductDialog;
