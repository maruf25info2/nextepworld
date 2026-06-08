import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-24 text-center">

      <h1 className="text-7xl font-bold">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-4">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="inline-block mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl"
      >
        Back Home
      </Link>

    </div>
  );
}