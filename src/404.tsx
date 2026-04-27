import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">

      {/* BIG 404 */}
      <h1 className="text-7xl font-bold text-gray-800">404</h1>

      {/* MESSAGE */}
      <h2 className="text-2xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-2">
        The page you are looking for does not exist or has been moved.
      </p>

      {/* BUTTON */}
      <Link
        to="/"
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        Go Home
      </Link>

    </div>
  );
}