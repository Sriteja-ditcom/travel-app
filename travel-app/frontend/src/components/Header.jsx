import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setShowDropdown(false);
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          ✈️ TravelApp
        </Link>

        <nav className="flex items-center space-x-6">
          <Link to="/hotels/search" className="text-gray-700 hover:text-blue-600 transition">
            Hotels
          </Link>
          <Link to="/feed" className="text-gray-700 hover:text-blue-600 transition">
            Feed
          </Link>
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition">
            Dashboard
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center space-x-4 relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 hover:opacity-80 transition"
              >
                <img
                  src={user?.profilePicture || '/default-avatar.png'}
                  alt={user?.firstName}
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-600"
                />
                <span className="text-gray-700">{user?.firstName}</span>
                <svg
                  className={`w-4 h-4 transition ${showDropdown ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {showDropdown && (
                <div className="absolute right-0 top-14 bg-white shadow-xl rounded-lg py-2 w-48 z-50">
                  <button
                    onClick={() => {
                      navigate('/profile');
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700 transition"
                  >
                    👤 View Profile
                  </button>
                  <button
                    onClick={() => {
                      navigate('/edit-profile');
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700 transition"
                  >
                    ✏️ Edit Profile
                  </button>
                  <hr className="my-2" />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 transition font-semibold"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
