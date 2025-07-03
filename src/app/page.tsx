"use client";

import PostTable from "@/components/PostTable";
import { CommentProvider } from "@/context/CommentContext";
import { PostProvider } from "@/context/PostContext";

export default function HomePage() {
  return (
    <PostProvider>
      <CommentProvider>
        <div className="min-h-screen bg-black/90 text-white p-6">
          <h1 className="text-3xl font-bold mb-6 text-center animate-fade-in">
            Gerenciador de Posts
          </h1>
          <PostTable />
        </div>
      </CommentProvider>
    </PostProvider>
  );
}
