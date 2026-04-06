'use client';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { GalleryImage } from '@/features/products/product-details/types';
import {
  filterSpecialTags,
  getTagBgColor,
  normalizeTagName,
} from '@/features/products/utils/tagUtils';
import ImagesDialog from './Dialogs/ImagesDialog';

interface ImagesProps {
  gallery?: GalleryImage[];
  tags?: { id: number; name: string }[];
  onImageClick?: (idx: number) => void;
  disableDialog?: boolean;
  initialIndex?: number;
  isOutOfStock?: boolean;
}

function Images({
  gallery = [],
  tags = [],
  onImageClick,
  disableDialog = false,
  initialIndex = 0,
  isOutOfStock = false,
}: ImagesProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [open, setOpen] = useState(false);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    thumbRefs.current[currentIndex]?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [currentIndex]);

  // Filter out invalid gallery images
  const validImages = gallery.filter(
    (img) => img?.original_url && typeof img.original_url === 'string'
  );

  // Filter special tags (Hot / Best Seller for image, New Arrival for info)
  const { onImage: imageTagsFiltered } = filterSpecialTags(tags);

  // If no valid images, show placeholder
  if (validImages.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        <div className="bg-white rounded shadow p-4 relative">
          <div className="relative w-full h-[50vh] sm:h-[280px] md:h-[360px] flex items-center justify-center bg-gray-100">
            <p className="text-gray-400">No images available</p>
            {imageTagsFiltered.length > 0 && (
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                {imageTagsFiltered.map((tag) => {
                  const normalizedName = normalizeTagName(tag.name);
                  const bgColor = getTagBgColor(normalizedName);
                  return (
                    <span
                      key={tag.id}
                      className="rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap font-semibold w-fit"
                      style={{ backgroundColor: bgColor }}
                    >
                      {normalizedName}
                    </span>
                  );
                })}
              </div>
            )}
            {isOutOfStock && (
              <div className="absolute top-0 left-0">
                <span className="inline-block bg-[#929FA5] rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const handleImageClick = (index: number) => {
    setCurrentIndex(index);
    if (onImageClick) onImageClick(index);
    if (!disableDialog) setOpen(true);
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* -------- Main Image Box -------- */}
        <div className="bg-white rounded shadow p-4 relative">
          <div
            className="
            relative
            w-full
            h-[50vh]
            sm:h-[280px]
            md:h-[360px]
            overflow-hidden
            cursor-pointer
          "
            onClick={() => handleImageClick(currentIndex)}
          >
            <Image
              src={validImages[currentIndex].original_url}
              alt={`Product image ${currentIndex + 1}`}
              fill
              className="object-contain"
            />
            {/* tags - only display Hot and Best Seller on image */}
            {imageTagsFiltered.length > 0 && (
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                {imageTagsFiltered.map((tag) => {
                  const normalizedName = normalizeTagName(tag.name);
                  const bgColor = getTagBgColor(normalizedName);
                  return (
                    <span
                      key={tag.id}
                      className="rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap font-semibold w-fit"
                      style={{ backgroundColor: bgColor }}
                    >
                      {normalizedName}
                    </span>
                  );
                })}
              </div>
            )}
            {isOutOfStock && (
              <div className="absolute top-0 left-0 ">
                <span className="inline-block bg-[#929FA5] rounded-[2px] px-2 py-1 text-[10px] text-white whitespace-nowrap">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </div>

        {/* -------- Thumbnails Box -------- */}
        <div className="relative overflow-hidden">
          <div className="flex items-center justify-center gap-3 relative">
            {/* Prev Arrow */}
            {currentIndex > 0 && validImages.length >= 4 && (
              <button
                onClick={() => setCurrentIndex((prev) => prev - 1)}
                className="absolute left-1 top-1/2 -translate-y-1/2 z-20
                      w-8 h-8 rounded-full bg-white shadow
                      flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="rotate-180 w-5 h-5" />
              </button>
            )}

            {/* Thumbnails */}
            <div
              className="
            flex items-center gap-3 cursor-pointer
            max-w-full
            overflow-x-auto
            scrollbar-hide
            px-2
          "
            >
              {validImages.map((img, idx) => (
                <button
                  key={idx}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  onClick={() => handleImageClick(idx)}
                  className={`
                flex-shrink-0
                w-28 h-28 sm:w-24 sm:h-28
                bg-white
                rounded-lg
                cursor-pointer
                transition
                ${idx === currentIndex ? 'border-2 border-red-900' : 'border-0'}
              `}
                >
                  <div className="w-full h-full overflow-hidden rounded-md p-1">
                    <Image
                      src={img.original_url}
                      alt={`Thumbnail ${idx + 1}`}
                      width={100}
                      height={100}
                      className="object-contain w-full h-full cursor-pointer"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Next Arrow */}
            {currentIndex < validImages.length - 1 && validImages.length >= 4 && (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="absolute right-1 top-1/2 -translate-y-1/2 z-20
                      w-8 h-8 rounded-full bg-white shadow
                      flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
      {!disableDialog && (
        <ImagesDialog
          gallery={validImages}
          open={open}
          onClose={() => setOpen(false)}
          initialIndex={currentIndex}
        />
      )}
    </>
  );
}

export default Images;
