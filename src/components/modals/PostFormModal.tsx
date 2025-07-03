import { Post, usePostContext } from "@/context/PostContext";
import { useState, useEffect } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Post | null;
}

export default function PostFormModal({ isOpen, onClose, initialData }: Props) {
  const { addPost, updatePost } = usePostContext();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setBody(initialData.body);
    } else {
      setTitle("");
      setBody("");
    }
    setIsSubmitting(false);
  }, [initialData, isOpen]);

  const handleSubmit = async () => {
    if (!title.trim() || !body.trim()) return;

    setIsSubmitting(true);
    try {
      if (initialData) {
        await updatePost({ ...initialData, title, body });
      } else {
        await addPost({ title, body });
      }
      onClose();
    } catch (error) {
      console.error("Erro ao salvar post:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-opacity-60 backdrop-blur-sm overflow-auto z-50 bg-black/60">
      <div
        className="bg-zinc-900 text-white p-4 rounded-xl shadow-2xl max-w-sm w-full fixed top-10 left-1/2 -translate-x-1/2 animate-fade-in"
        role="dialog"
        aria-modal="true"
      >
        <h2 className="text-lg font-bold mb-3">
          {initialData ? "✏️ Editar Post" : "📝 Novo Post"}
        </h2>
        <input
          className="w-full p-2 bg-zinc-800 border border-zinc-700 text-white rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full p-2 bg-zinc-800 border border-zinc-700 text-white rounded-md mb-4 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          placeholder="Conteúdo"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            className="bg-zinc-700 hover:bg-zinc-600 px-3 py-1.5 rounded-md transition-all hover:scale-105"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancelar
          </button>
          <button
            className={`bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-md transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}
