import Post from "../models/Post.js";

// CREATE
export const createPost = async (req, res) => {
  try {
    const payload = {
      title: req.body.title,
      content: req.body.content,
      tags: Array.isArray(req.body.tags) ? req.body.tags : (req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []),
    };
    const post = await Post.create(payload);
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ALL with search, tag filter, pagination
export const getPosts = async (req, res) => {
  try {
    const { search = "", tag, page = 1, limit = 6 } = req.query;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    const query = {};

    if (search) {
      // text search on title/content (simple regex)
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    if (tag) {
      query.tags = tag;
    }

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .exec();

    res.json({ posts, total, page: pageNum, limit: limitNum });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ONE
export const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
export const updatePost = async (req, res) => {
  try {
    const payload = {
      title: req.body.title,
      content: req.body.content,
      tags: Array.isArray(req.body.tags) ? req.body.tags : (req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []),
    };
    const updatedPost = await Post.findByIdAndUpdate(req.params.id, payload, { new: true });
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
export const deletePost = async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LIKE (increment)
export const likePost = async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { author = "Anonymous", text } = req.body;
    if (!text || !text.trim()) return res.status(400).json({ error: "Empty comment" });

    const post = await Post.findById(req.params.id);
    post.comments.push({ author, text });
    await post.save();

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
