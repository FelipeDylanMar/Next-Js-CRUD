import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

export interface Post {
  id: string;
  title: string;
  body: string;
}

interface PostContextType {
  posts: Post[];
  loading: boolean;
  error: string | null;
  fetchPosts: () => void;
  addPost: (post: Omit<Post, "id">) => void;
  updatePost: (post: Post) => void;
  deletePost: (id: string) => void;
}

const PostContext = createContext({} as PostContextType);

export const PostProvider = ({ children }: { children: React.ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");

      if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
      }

      const data = await res.json();
      setPosts(data.slice(0, 10));
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Erro ao buscar posts:", err);
      setError("Não foi possível carregar os posts. Tente novamente mais tarde.");
    } finally {
      setLoading(false);
    }
  };

  const addPost = (post: Omit<Post, "id">) => {
    try {
      const newPost = { id: uuidv4(), ...post };
      setPosts((prev) => [newPost, ...prev]);
    } catch (err) {
      console.error("Erro ao adicionar post:", err);
      setError("Erro ao adicionar o post.");
    }
  };

  const updatePost = (updated: Post) => {
    try {
      setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    } catch (err) {
      console.error("Erro ao atualizar post:", err);
      setError("Erro ao atualizar o post.");
    }
  };

  const deletePost = (id: string) => {
    try {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Erro ao excluir post:", err);
      setError("Erro ao excluir o post.");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <PostContext.Provider
      value={{ posts, loading, error, fetchPosts, addPost, updatePost, deletePost }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePostContext = () => useContext(PostContext);
