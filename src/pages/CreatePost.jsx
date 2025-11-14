import { useState } from "react";
import { addPost } from "../services/postService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Title and content required");
      return;
    }
    try {
      await addPost({ title, content, tags: tags.split(",").map(t => t.trim()).filter(Boolean) });
      toast.success("Post created");
      navigate("/");
    } catch {
      toast.error("Create failed");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Create New Post</h1>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded shadow space-y-4">
        <input value={title} onChange={e => setTitle(e.target.value)} type="text" placeholder="Post Title" className="w-full p-2 border rounded" />
        <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Post Content" rows="8" className="w-full p-2 border rounded" />
        <input value={tags} onChange={e => setTags(e.target.value)} placeholder="tags, comma, separated" className="w-full p-2 border rounded" />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Post</button>
      </form>
    </div>
  );
}
