import Images from '../images';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { GalleryImage } from '@/features/products/product-details/types';

interface ImagesDialogProps {
  gallery: GalleryImage[];
  open: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export function ImagesDialog({ gallery, open, onClose, initialIndex = 0 }: ImagesDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="
      w-full
      sm:h-[100dvh]
      h-[78vh]
      max-w-full
      sm:h-auto
      sm:max-w-4xl
      p-2 sm:p-4
      flex flex-col
    "
      >
        <Images gallery={gallery} disableDialog initialIndex={initialIndex} />
      </DialogContent>
    </Dialog>
  );
}

export default ImagesDialog;
