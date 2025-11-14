import React, { createContext, useState, useCallback } from "react";
import * as api from "../services/postService";

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [postsData, setPostsData] = useState({ posts: [], total: 0, page: 1, limit: 6 });

  const fetchPosts = useCallback(async (options = {}) => {
    const res = await api.getPosts(options);
    setPostsData({
      posts: res.posts || [],
      total: res.total || 0,
      page: res.page || 1,
      limit: res.limit || options.limit || 6,
    });
    return res;
  }, []);

  return (
    <PostContext.Provider value={{ postsData, fetchPosts }}>
      {children}
    </PostContext.Provider>
  );
};
