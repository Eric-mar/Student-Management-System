import { Link } from "react-router-dom";
import { useTheme } from "../contexts/themeContext";

function Nav() {
  const { theme, handleTheme } = useTheme();

  return (
    <div className="flex bg-gray-200 dark:bg-gray-800 text-black dark:text-white">

      <Link
        className="flex-1 text-center py-4 hover:bg-gray-300 dark:hover:bg-gray-700"
        to="/"
      >
        Register
      </Link>

      <Link
        className="flex-1 text-center py-4 hover:bg-gray-300 dark:hover:bg-gray-700"
        to="/student"
      >
        StudentList
      </Link>

      {/* Theme toggle */}
      <button
        onClick={handleTheme}
        className="flex-1 text-center py-4 hover:bg-gray-300 dark:hover:bg-gray-700"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

    </div>
  );
}

export default Nav;