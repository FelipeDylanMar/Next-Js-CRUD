import { createContext, useContext, useState, ReactNode } from "react";
import { v4 as uuidv4 } from "uuid";

export interface Comment {
  id: string;
  postId: string;
  content: string;
}

interface CommentContextType {
  comments: Comment[];
  error: string | null;
  addComment: (postId: string, content: string) => void;
  editComment: (id: string, newContent: string) => void;
  deleteComment: (id: string) => void;
  getCommentsByPostId: (postId: string) => Comment[];
}

const CommentContext = createContext<CommentContextType | undefined>(undefined);

export function CommentProvider({ children }: { children: ReactNode }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [error, setError] = useState<string | null>(null);

  const addComment = (postId: string, content: string) => {
    try {
      const newComment: Comment = {
        id: uuidv4(),
        postId,
        content,
      };
      setComments((prev) => [...prev, newComment]);
      setError(null);
    } catch (err) {
      console.error("Erro ao adicionar comentário:", err);
      setError("Não foi possível adicionar o comentário.");
    }
  };

  const editComment = (id: string, newContent: string) => {
    try {
      setComments((prev) =>
        prev.map((comment) =>
          comment.id === id ? { ...comment, content: newContent } : comment
        )
      );
      setError(null);
    } catch (err) {
      console.error("Erro ao editar comentário:", err);
      setError("Não foi possível editar o comentário.");
    }
  };

  const deleteComment = (id: string) => {
    try {
      setComments((prev) => prev.filter((comment) => comment.id !== id));
      setError(null);
    } catch (err) {
      console.error("Erro ao excluir comentário:", err);
      setError("Não foi possível excluir o comentário.");
    }
  };

  const getCommentsByPostId = (postId: string) => {
    return comments.filter((comment) => comment.postId === postId);
  };

  return (
    <CommentContext.Provider
      value={{
        comments,
        error,
        addComment,
        editComment,
        deleteComment,
        getCommentsByPostId,
      }}
    >
      {children}
    </CommentContext.Provider>
  );
}

export function useCommentContext() {
  const context = useContext(CommentContext);
  if (!context) {
    throw new Error("useCommentContext deve ser usado dentro de CommentProvider");
  }
  return context;
}
