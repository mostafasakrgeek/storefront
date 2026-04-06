import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/shared/ui/button';
import { SuccessDeleteDialogProps } from '../../types/SuccessDeleteDialogProps';
import Image from 'next/image';
import validatedIcon from '@public/images/Validated.svg';

const SuccessDeleteDialog = ({
  showSuccessDelete,
  setShowSuccessDelete,
}: SuccessDeleteDialogProps) => {
  return (
    <Dialog open={showSuccessDelete} onOpenChange={setShowSuccessDelete}>
      <DialogContent className="max-w-xs md:max-w-xs lg:max-w-xs flex flex-col items-center gap-4 [&>button]:hidden">
        <Image src={validatedIcon} alt="success" width={50} height={50} />
        <DialogTitle className="text-sm">Item deleted Successfully</DialogTitle>
        <DialogFooter className="w-full">
          <Button size={'lg'} className="w-full" onClick={() => setShowSuccessDelete(false)}>
            OK
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SuccessDeleteDialog;
