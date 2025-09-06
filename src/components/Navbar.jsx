import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <div
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        🎬 FilmScope
      </div>

      <ul className="flex gap-6">
        <li>
          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>
        </li>
        <li>
          <Link to="/search" className="hover:text-blue-400">
            Search
          </Link>
        </li>
        <li>
          <Link to="/watchlist" className="hover:text-blue-400">
            WatchList
          </Link>
        </li>
        <li>
          <Link to="/favorites" className="hover:text-blue-400">
            Favorites
          </Link>
        </li>
        {isAuthenticated ? (
          <li>
            <button
              onClick={handleLogout}
              className="hover:text-red-400 transition"
            >
              Logout
            </button>
          </li>
        ) : (
          <li>
            <Link to="/login" className="hover:text-blue-400">
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
