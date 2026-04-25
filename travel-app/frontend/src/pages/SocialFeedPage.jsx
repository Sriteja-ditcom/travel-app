import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPosts, setLoading } from '../store/slices/postSlice';
import { postAPI } from '../services/api/apiClient';
import PostCard from '../components/PostCard';

export default function SocialFeedPage() {
  const dispatch = useDispatch();
  const { posts, isLoading, currentPage } = useSelector((state) => state.posts);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    const fetchPosts = async () => {
      dispatch(setLoading(true));
      try {
        const endpoint = isAuthenticated ? postAPI.getFeedPosts : postAPI.getExplorePosts;
        const response = await endpoint(currentPage);
        dispatch(setPosts(response.data.data));
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchPosts();
  }, [dispatch, currentPage, isAuthenticated]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        {isAuthenticated ? 'Your Feed' : 'Explore Travel Stories'}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="md:col-span-2">
          {isLoading ? (
            <div className="text-center">Loading...</div>
          ) : posts.length > 0 ? (
            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              No posts available. Start following travelers or explore more!
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-lg font-bold mb-4">Trending Tags</h2>
            <div className="space-y-2">
              {['#adventure', '#budget', '#luxury', '#family', '#solotravel'].map((tag) => (
                <button
                  key={tag}
                  className="block w-full text-left px-3 py-2 text-blue-600 hover:bg-blue-50 rounded transition"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-bold mb-4">Popular Destinations</h2>
            <div className="space-y-3">
              {['Bali', 'Paris', 'Tokyo', 'New York'].map((dest) => (
                <button key={dest} className="block w-full text-left px-3 py-2 hover:bg-gray-50 rounded transition">
                  {dest}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
