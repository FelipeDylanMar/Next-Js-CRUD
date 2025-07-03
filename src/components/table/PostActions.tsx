import { Post } from "@/context/PostContext";

export default function PostActions({
  post,
  onEdit,
  onDelete,
  onToggleComments,
  expanded,
}: {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
  onToggleComments: (postId: string) => void;
  expanded: boolean;
}) {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-2">
      <button
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm transition-transform hover:scale-105"
        onClick={() => onEdit(post)}
      >
        ✏️ Editar
      </button>
      <button
        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm transition-transform hover:scale-105"
        onClick={() => onDelete(post)}
      >
        🗑️ Excluir
      </button>
      <button
        className="bg-zinc-700 hover:bg-zinc-600 text-white px-3 py-1 rounded-lg text-sm transition-all"
        onClick={() => onToggleComments(post.id)}
      >
        {expanded ? "🔽 Ocultar Comentários" : "🔼 Ver Comentários"}
      </button>
    </div>
  );
}
