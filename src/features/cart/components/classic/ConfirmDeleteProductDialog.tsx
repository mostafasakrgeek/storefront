'use client';
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/shared/ui/button';
import { ConfirmDeleteProductDialogProps } from '@/features/cart/types/ConfirmDeleteProductDialog';
import Image from 'next/image';
import trashImage from '@public/images/Trash-xl.svg';

const ConfirmDeleteProductDialog = ({
  showConfirmDelete,
  setShowConfirmDelete,
  isDeleting,
  handleConfirmDelete,
}: ConfirmDeleteProductDialogProps) => {
  return (
    <Dialog open={showConfirmDelete} onOpenChange={setShowConfirmDelete}>
      <DialogContent className="max-w-xs md:max-w-xs lg:max-w-xs flex flex-col items-center gap-3 [&>button]:hidden">
        <Image src={trashImage} alt="success image" width={50} height={50} />
        <DialogTitle className="text-lg font-semibold">Delete</DialogTitle>
        <p className="text-sm">Are you sure you want to delete this item?</p>
        <DialogFooter className="w-full grid grid-cols-2">
          <Button
            size={'lg'}
            variant={'outline'}
            onClick={() => setShowConfirmDelete(false)}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            size={'lg'}
            onClick={handleConfirmDelete}
            disabled={isDeleting}
            isLoading={isDeleting}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDeleteProductDialog;
