import { useEffect, useState } from "react";
import { getPost, deletePost, likePost, addComment } from "../services/postService";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [commentAuthor, setCommentAuthor] = useState("");

  const load = async () => {
    const data = await getPost(id);
    setPost(data);
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete post?")) return;
    await deletePost(id);
    toast.success("Deleted");
    navigate("/");
  };

  const handleLike = async () => {
    await likePost(id);
    toast.success("Liked");
    load();
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return toast.error("Enter comment");
    try {
      await addComment(id, { author: commentAuthor || "Anonymous", text: commentText });
      setCommentText("");
      setCommentAuthor("");
      toast.success("Comment added");
      load();
    } catch {
      toast.error("Comment failed");
    }
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 dark:text-gray-200 mb-4">{post.content}</p>

      <div className="flex gap-3 items-center mb-4">
        <button onClick={handleLike} className="px-3 py-1 border rounded">❤️ {post.likes || 0}</button>
        <button onClick={handleDelete} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
      </div>

      <div className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Created: {new Date(post.createdAt).toLocaleString()}
      </div>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Comments</h3>
        {post.comments && post.comments.length === 0 && <div className="text-sm text-gray-500">No comments yet.</div>}
        <ul>
          {(post.comments || []).map(c => (
            <li key={c._id || c.createdAt} className="mb-2 border-b pb-2">
              <div className="text-sm font-semibold">{c.author}</div>
              <div className="text-sm">{c.text}</div>
              <div className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleComment} className="space-y-2">
        <input value={commentAuthor} onChange={e => setCommentAuthor(e.target.value)} placeholder="Your name (optional)" className="w-full p-2 border rounded" />
        <textarea value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Write a comment..." rows="3" className="w-full p-2 border rounded" />
        <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">Add Comment</button>
      </form>
    </div>
  );
}
