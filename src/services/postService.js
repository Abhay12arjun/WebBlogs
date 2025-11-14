const API_URL = "http://localhost:5000/api/posts";

// CREATE
export const addPost = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// READ ALL (supports query params)
export const getPosts = async ({ search = "", tag, page = 1, limit = 6 } = {}) => {
  const params = new URLSearchParams();
  if (search) params.append("search", search);
  if (tag) params.append("tag", tag);
  if (page) params.append("page", page);
  if (limit) params.append("limit", limit);

  const res = await fetch(`${API_URL}?${params.toString()}`);
  return res.json(); // { posts, total, page, limit }
};

// READ ONE
export const getPost = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

// UPDATE
export const updatePost = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// DELETE
export const deletePost = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res.json();
};

// LIKE
export const likePost = async (id) => {
  const res = await fetch(`${API_URL}/${id}/like`, { method: "POST" });
  return res.json();
};

// COMMENT
export const addComment = async (id, comment) => {
  const res = await fetch(`${API_URL}/${id}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment),
  });
  return res.json();
};
