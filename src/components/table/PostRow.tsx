import { Post } from "@/context/PostContext";
import PostActions from "./PostActions";
import CommentsSection from "./CommentSection";
import { Comment } from "./CommentSection";

export default function PostRow({
  post,
  expanded,
  onEditPost,
  onDeletePost,
  onToggleComments,
  comments,
  onEditComment,
  onDeleteComment,
  onAddComment,
}: {
  post: Post;
  expanded: boolean;
  onEditPost: (post: Post) => void;
  onDeletePost: (post: Post) => void;
  onToggleComments: (postId: string) => void;
  comments: Comment[];
  onEditComment: (comment: Comment) => void;
  onDeleteComment: (commentId: string) => void;
  onAddComment: (postId: string) => void;
}) {
  return (
    <>
      <tr className="border-t border-zinc-700 hover:bg-zinc-800 transition-all duration-200">
        <td className="p-3">{post.id}</td>
        <td className="p-3 break-words max-w-[200px]">{post.title}</td>
        <td className="p-3 break-words max-w-[300px]">{post.body}</td>
        <td className="p-3">
          <PostActions
            post={post}
            onEdit={onEditPost}
            onDelete={onDeletePost}
            onToggleComments={onToggleComments}
            expanded={expanded}
          />
        </td>
      </tr>
      {expanded && (
        <tr className="bg-zinc-900">
          <td colSpan={4} className="p-4 border-t border-zinc-800">
            <CommentsSection
              post={post}
              comments={comments}
              onEditComment={onEditComment}
              onDeleteComment={onDeleteComment}
              onAddComment={onAddComment}
            />
          </td>
        </tr>
      )}
    </>
  );
}
