import { useCommentContext } from "@/context/CommentContext";
import { usePostContext, Post } from "@/context/PostContext";
import { useState } from "react";
import PostRow from "./table/PostRow";
import { Comment } from "@/context/CommentContext";
import CommentFormModal from "./modals/CommentFormModal";
import ConfirmDeleteModal from "./modals/ConfirmDeleteModal";
import PostFormModal from "./modals/PostFormModal";

export default function PostTable() {
  const { posts, loading, deletePost, error } = usePostContext();
  const { getCommentsByPostId, deleteComment } = useCommentContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [expandedPostIds, setExpandedPostIds] = useState<string[]>([]);

  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
  const [selectedComment, setSelectedComment] = useState<Comment | null>(null);
  const [selectedPostId, setSelectedPostId] = useState<string>("");

  const toggleComments = (postId: string) => {
    setExpandedPostIds((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const openCreateModal = () => {
    setSelectedPost(null);
    setIsModalOpen(true);
  };

  const openEditModal = (post: Post) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const confirmDelete = (post: Post) => {
    setPostToDelete(post);
  };

  const handleDeleteConfirmed = () => {
    if (postToDelete) deletePost(postToDelete.id);
    setPostToDelete(null);
  };

  const openNewCommentModal = (postId: string) => {
    setSelectedComment(null);
    setSelectedPostId(postId);
    setIsCommentModalOpen(true);
  };

  const openEditCommentModal = (comment: Comment) => {
    setSelectedComment(comment);
    setSelectedPostId(comment.postId);
    setIsCommentModalOpen(true);
  };

  return (
    <div className="bg-zinc-900/70 text-white p-4 md:p-6 rounded-2xl shadow-xl transition-all duration-300 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold">📄 Posts</h2>
        <button
          onClick={openCreateModal}
          className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto"
        >
          + Novo Post
        </button>
      </div>

      {loading ? (
        <p className="text-zinc-400 animate-pulse">Carregando posts...</p>
      ) : error ? (
        <div className="text-red-500 bg-red-900/30 border border-red-800 rounded-lg p-4 mb-4">
          <p className="font-semibold">Erro:</p>
          <p>{error}</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-zinc-800">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-zinc-800 text-zinc-300 text-sm">
                <th className="p-3">ID</th>
                <th className="p-3">Título</th>
                <th className="p-3">Corpo</th>
                <th className="p-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <PostRow
                  key={post.id}
                  post={post}
                  expanded={expandedPostIds.includes(post.id)}
                  onEditPost={openEditModal}
                  onDeletePost={confirmDelete}
                  onToggleComments={toggleComments}
                  comments={getCommentsByPostId(post.id)}
                  onEditComment={openEditCommentModal}
                  onDeleteComment={deleteComment}
                  onAddComment={openNewCommentModal}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <PostFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedPost}
      />

      <ConfirmDeleteModal
        isOpen={!!postToDelete}
        onCancel={() => setPostToDelete(null)}
        onConfirm={handleDeleteConfirmed}
        title="Tem certeza que deseja excluir?"
        description={`Você está prestes a excluir o post: "${postToDelete?.title}".`}
      />

      <CommentFormModal
        isOpen={isCommentModalOpen}
        onClose={() => setIsCommentModalOpen(false)}
        postId={selectedPostId}
        initialData={selectedComment}
      />
    </div>
  );
}
