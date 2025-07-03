import { Post } from "@/context/PostContext";
import { useCommentContext } from "@/context/CommentContext";

export interface Comment {
  id: string;
  postId: string;
  content: string;
}

export default function CommentsSection({
  post,
  comments,
  onEditComment,
  onDeleteComment,
  onAddComment,
}: {
  post: Post;
  comments: Comment[];
  onEditComment: (comment: Comment) => void;
  onDeleteComment: (commentId: string) => void;
  onAddComment: (postId: string) => void;
}) {
  const { error } = useCommentContext();

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-bold text-zinc-300">
        💬 Comentários do post <span className="italic">{post.title}</span>
      </h4>

      {error && (
        <div className="text-red-400 bg-red-900/20 border border-red-800 rounded-md p-3">
          <p className="font-semibold">Erro:</p>
          <p>{error}</p>
        </div>
      )}

      <ul className="space-y-2 text-sm text-zinc-400">
        {comments.length === 0 && (
          <li className="italic text-zinc-500">Nenhum comentário ainda.</li>
        )}
        {comments.map((comment) => (
          <li
            key={comment.id}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-zinc-800 px-4 py-3 rounded-lg"
          >
            <span className="mb-2 sm:mb-0">{comment.content}</span>
            <div className="flex gap-3 text-sm">
              <button
                className="text-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded px-2 py-1 transition-colors"
                onClick={() => onEditComment(comment)}
                aria-label="Editar comentário"
                type="button"
              >
                ✏️ Editar
              </button>
              <button
                className="text-red-400 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 rounded px-2 py-1 transition-colors"
                onClick={() => onDeleteComment(comment.id)}
                aria-label="Excluir comentário"
                type="button"
              >
                🗑️ Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button
        onClick={() => onAddComment(post.id)}
        className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded text-sm"
      >
        ➕ Adicionar Comentário
      </button>
    </div>
  );
}
