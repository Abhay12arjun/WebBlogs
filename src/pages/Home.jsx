import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PostContext } from "../context/PostContext";
import { getPosts, deletePost, likePost } from "../services/postService";
import Pagination from "../components/Pagination";
import Modal from "../components/Modal";
import toast from "react-hot-toast";

export default function Home() {
  const { postsData, fetchPosts } = useContext(PostContext);
  const { posts, total, page, limit } = postsData;

  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [localPage, setLocalPage] = useState(page || 1);
  const [showModal, setShowModal] = useState(false);
  const [targetDeleteId, setTargetDeleteId] = useState(null);
  const [availableTags, setAvailableTags] = useState([]);

  // load posts with current filters
  const load = async (opts = {}) => {
    setLoading(true);
    try {
      await fetchPosts({ search: q, tag, page: opts.page || localPage, limit });
    } catch (e) {
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // fetch tags quickly (pulling all posts and extracting tags)
  useEffect(() => {
    (async () => {
      try {
        const res = await getPosts({ limit: 1000, page: 1 });
        const allTags = new Set();
        (res.posts || []).forEach(p => (p.tags || []).forEach(t => allTags.add(t)));
        setAvailableTags(Array.from(allTags));
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLocalPage(1);
    await load({ page: 1 });
  }

  const handleFilterTag = async (t) => {
    setTag(t);
    setLocalPage(1);
    await fetchPosts({ search: q, tag: t, page: 1, limit });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deletePost(targetDeleteId);
      toast.success("Deleted");
      setShowModal(false);
      await load();
    } catch (e) {
      toast.error("Delete failed");
    }
  };

  const askDelete = (id) => {
    setTargetDeleteId(id);
    setShowModal(true);
  };

  const handleLike = async (id) => {
    try {
      await likePost(id);
      toast.success("Liked");
      await load();
    } catch {
      toast.error("Like failed");
    }
  };

  const changePage = async (p) => {
    setLocalPage(p);
    await fetchPosts({ search: q, tag, page: p, limit });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">All Posts</h1>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search title or content..."
          className="flex-1 p-2 border rounded"
        />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Search</button>
      </form>

      <div className="mb-4 flex gap-2 items-center">
        <div>Tags:</div>
        <button className={`px-2 py-1 rounded ${tag === "" ? "bg-slate-200" : ""}`} onClick={() => handleFilterTag("")}>All</button>
        {availableTags.map(t => (
          <button key={t} onClick={() => handleFilterTag(t)} className={`px-2 py-1 rounded ${tag === t ? "bg-slate-200" : ""}`}>{t}</button>
        ))}
      </div>

      {loading && <div>Loading...</div>}

      <div className="grid md:grid-cols-2 gap-4">
        {posts.map((post) => (
          <div key={post._id} className="bg-white dark:bg-slate-800 p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-gray-600 dark:text-gray-300">{post.content.substring(0, 120)}...</p>
            <div className="flex gap-3 mt-3 items-center">
              <Link to={`/post/${post._id}`} className="text-blue-600 hover:underline">View</Link>
              <Link to={`/edit/${post._id}`} className="text-green-600 hover:underline">Edit</Link>
              <button onClick={() => askDelete(post._id)} className="text-red-600">Delete</button>
              <button onClick={() => handleLike(post._id)} className="ml-auto px-2 py-1 border rounded">❤️ {post.likes || 0}</button>
            </div>
            <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {post.tags && post.tags.map(t => <span key={t} className="mr-2">#{t}</span>)}
            </div>
          </div>
        ))}
      </div>

      <Pagination page={localPage} limit={limit} total={total} onChange={changePage} />

      {showModal && (
        <Modal
          title="Delete post"
          message="Are you sure you want to delete this post? This action cannot be undone."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
