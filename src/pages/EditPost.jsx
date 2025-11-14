import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost, updatePost } from "../services/postService";
import toast from "react-hot-toast";

export default function EditPost() {
  const { id } = useParams();
  const [post, setPost] = useState({ title: "", content: "", tags: [] });
  const [tagsText, setTagsText] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await getPost(id);
      setPost(data || { title: "", content: "", tags: [] });
      setTagsText((data.tags || []).join(", "));
    })();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePost(id, { ...post, tags: tagsText.split(",").map(t => t.trim()).filter(Boolean) });
      toast.success("Updated");
      navigate("/");
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Edit Post</h1>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded shadow space-y-4">
        <input value={post.title} onChange={e => setPost({ ...post, title: e.target.value })} type="text" className="w-full p-2 border rounded" />
        <textarea value={post.content} onChange={e => setPost({ ...post, content: e.target.value })} rows="8" className="w-full p-2 border rounded" />
        <input value={tagsText} onChange={e => setTagsText(e.target.value)} placeholder="tags, comma, separated" className="w-full p-2 border rounded" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Update Post</button>
      </form>
    </div>
  );
}
