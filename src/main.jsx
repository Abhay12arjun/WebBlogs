import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";
import { PostProvider } from "./context/PostContext";
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <PostProvider>
        <App />
        <Toaster position="top-right" />
      </PostProvider>
    </ThemeProvider>
  </React.StrictMode>
);
