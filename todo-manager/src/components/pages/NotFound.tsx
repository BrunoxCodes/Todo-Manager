import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gray-50">
      <div className="text-center max-w-lg">
        <h1 className="text-9xl font-extrabold text-[#00d44e]">
          404
        </h1>

        <h2 className="text-3xl font-bold text-gray-900 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-relaxed">
          Oops! The page you're looking for doesn't exist or may have been
          moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 px-6 py-3 bg-[#00d44e] text-white font-medium rounded-lg hover:bg-[#00bd45] transition-colors"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}