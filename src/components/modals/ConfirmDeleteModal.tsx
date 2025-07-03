import { useState } from "react";

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => Promise<void> | void;
}

export default function ConfirmDeleteModal({
  isOpen,
  title = "Tem certeza?",
  description = "Essa ação não poderá ser desfeita.",
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConfirm();
    } catch (error) {
      console.error("Erro ao confirmar:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-opacity-60 backdrop-blur-sm overflow-auto z-50 bg-black/60">
      <div
        className="bg-zinc-900 text-white p-4 rounded-xl shadow-2xl max-w-sm w-full fixed top-10 left-1/2 -translate-x-1/2 animate-fade-in"
        role="dialog"
        aria-modal="true"
      >
        <h2 className="text-lg font-bold mb-2">{title}</h2>
        <p className="text-zinc-400 mb-6">{description}</p>
        <div className="flex justify-end gap-3">
          <button
            className="px-3 py-1.5 bg-zinc-700 hover:bg-zinc-600 rounded-md transition hover:scale-105"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            className={`px-3 py-1.5 bg-red-600 hover:bg-red-700 rounded-md transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Excluindo..." : "Confirmar"}
          </button>
        </div>
      </div>
    </div>
  );
}
