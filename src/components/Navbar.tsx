import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 py-4">
      <div className="max-w-6xl mx-auto px-8 flex justify-between items-center flex-wrap gap-4">
        <Link to="/" className="text-2xl font-bold text-gray-800 no-underline">
          ShopHub
        </Link>
        <div className="flex gap-6 items-center">
          <Link
            to="/"
            className="text-gray-800 font-medium hover:text-blue-500 transition-colors no-underline"
          >
            Home
          </Link>
          <Link
            to="/checkout"
            className="text-gray-800 font-medium hover:text-blue-500 transition-colors no-underline"
          >
            Cart
          </Link>
        </div>
        <div className="flex items-center gap-4">
          {!user ? (
            <div className="flex gap-2">
              <Link
                to="/auth?mode=login"
                className="px-4 py-2 rounded bg-gray-500 text-white font-medium hover:bg-gray-600 transition-colors no-underline"
              >
                Login
              </Link>
              <Link
                to="/auth?mode=signup"
                className="px-4 py-2 rounded bg-blue-500 text-white font-medium hover:bg-blue-700 transition-colors no-underline"
              >
                Signup
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-sm">Hello, {user.email}</span>
              <button
                className="px-4 py-2 rounded bg-gray-500 text-white font-medium hover:bg-gray-600 transition-colors cursor-pointer"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
