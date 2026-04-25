import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!user) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header Background */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-400"></div>

        {/* Profile Content */}
        <div className="px-8 py-8">
          {/* Profile Picture & Name */}
          <div className="flex items-center space-x-6 -mt-16 mb-8">
            <img
              src={user?.profilePicture || '/default-avatar.png'}
              alt={user?.firstName}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                {user?.firstName} {user?.lastName}
              </h1>
              <p className="text-gray-600 text-lg mt-2">{user?.email}</p>
              <p className="text-gray-500 text-sm mt-1">Member since registration</p>
            </div>
          </div>

          {/* User Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-gray-600 font-semibold text-sm uppercase tracking-wide">First Name</h3>
              <p className="text-gray-800 text-lg font-semibold mt-1">{user?.firstName}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-gray-600 font-semibold text-sm uppercase tracking-wide">Last Name</h3>
              <p className="text-gray-800 text-lg font-semibold mt-1">{user?.lastName}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg md:col-span-2">
              <h3 className="text-gray-600 font-semibold text-sm uppercase tracking-wide">Email Address</h3>
              <p className="text-gray-800 text-lg font-semibold mt-1">{user?.email}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/edit-profile')}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              ✏️ Edit Profile
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400 transition font-semibold"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
