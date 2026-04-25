import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { setUser, setToken } from '../store/slices/authSlice';
import toast from 'react-hot-toast';

export default function AuthSuccessPage() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const provider = searchParams.get('provider');
    const error = searchParams.get('error');

    // Show error - OAuth requires backend
    toast.error('OAuth login requires backend server. Please use Email/Password or Register instead.');
    navigate('/login');
  }, [searchParams, dispatch, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="text-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
        <p className="text-xl font-semibold">Authenticating...</p>
      </div>
    </div>
  );
}
