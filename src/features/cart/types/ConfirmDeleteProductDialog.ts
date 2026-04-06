export type ConfirmDeleteProductDialogProps = {
    showConfirmDelete: boolean,
    setShowConfirmDelete: (prev: boolean) => void;
    isDeleting :boolean,
    handleConfirmDelete: ()=>void
}