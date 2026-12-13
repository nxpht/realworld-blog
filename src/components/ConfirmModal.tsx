import { useEffect } from "react";

type ConfirmModalProps = {
  open: boolean;
  message: string;
  pendingLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isPending?: boolean;
};
function ConfirmModal({
  open,
  message,
  onConfirm,
  onCancel,
  isPending,
  pendingLabel = "Please wait...",
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isPending) onCancel();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onCancel, isPending]);
  const handleCancel = () => {
    if (!isPending) onCancel();
  };
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleCancel}
    >
      <div
        className="bg-white max-w-sm w-full p-6 rounded-lg"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <p className="text-heading">{message}</p>
        <div className="flex justify-end gap-2 mt-4">
          <button
            className="cursor-pointer border text-muted border-muted rounded-lg px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleCancel}
            disabled={isPending}
          >
            No
          </button>
          <button
            className="cursor-pointer bg-danger text-white rounded-lg px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? pendingLabel : "Yes"}
          </button>
        </div>
      </div>
    </div>
  );
}
export default ConfirmModal;
