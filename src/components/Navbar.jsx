import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <nav className="bg-white dark:bg-slate-900 shadow mb-6">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">BlogApp</Link>

        <div className="flex items-center gap-4">
          <Link className="text-gray-700 dark:text-gray-300 hover:text-black" to="/">Home</Link>
          <Link className="text-gray-700 dark:text-gray-300 hover:text-black" to="/create">Create Post</Link>

          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded border"
            aria-label="Toggle theme"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}
