import { useEffect, useState } from "react";
import { useCommentContext, Comment } from "@/context/CommentContext";

interface CommentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  postId: string;
  initialData?: Comment | null;
}

export default function CommentFormModal({
  isOpen,
  onClose,
  postId,
  initialData,
}: CommentFormModalProps) {
  const { addComment, editComment } = useCommentContext();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setContent(initialData.content);
      } else {
        setContent("");
      }
      setIsSubmitting(false);
    }
  }, [isOpen, initialData]);

  const handleSubmit = async () => {
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      if (initialData) {
        await editComment(initialData.id, content);
      } else {
        await addComment(postId, content);
      }
      onClose();
    } catch (err) {
      console.error("Erro ao salvar comentário:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-opacity-60 backdrop-blur-sm overflow-auto z-50 bg-black/60">
      <div
        className="bg-zinc-900 text-white p-5 rounded-xl max-w-sm w-full fixed top-10 left-1/2 -translate-x-1/2 shadow-lg animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <h3 className="text-lg font-bold mb-4">
          {initialData ? "✏️ Editar Comentário" : "➕ Novo Comentário"}
        </h3>

        <textarea
          className="w-full p-2 rounded-md bg-zinc-800 text-white border border-zinc-700 resize-none h-24 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          placeholder="Escreva seu comentário..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="mt-4 flex justify-end gap-3">
          <button
            className="px-3 py-1.5 bg-zinc-700 hover:bg-zinc-600 rounded-md transition hover:scale-105"
            onClick={onClose}
            disabled={isSubmitting}
            type="button"
          >
            Cancelar
          </button>
          <button
            className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleSubmit}
            disabled={isSubmitting}
            type="button"
          >
            {isSubmitting
              ? initialData
                ? "Salvando..."
                : "Adicionando..."
              : initialData
                ? "Salvar"
                : "Adicionar"}
          </button>
        </div>
      </div>
    </div>
  );
}
