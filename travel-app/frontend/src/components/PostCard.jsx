import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { postAPI } from '../services/api/apiClient';

export default function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert('Please login to like posts');
      return;
    }

    try {
      if (isLiked) {
        await postAPI.unlikePost(post._id);
      } else {
        await postAPI.likePost(post._id);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;

    try {
      await postAPI.addComment(post._id, { content: commentText });
      setCommentText('');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center space-x-3 p-4 border-b">
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
          {post.author?.firstName?.[0]}
        </div>
        <div>
          <h3 className="font-semibold">
            {post.author?.firstName} {post.author?.lastName}
          </h3>
          <p className="text-xs text-gray-500">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-gray-800 mb-3">{post.content}</p>

        {post.images?.[0] && (
          <img
            src={post.images[0]}
            alt="Post"
            className="w-full h-64 object-cover rounded-lg mb-3"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        )}

        {post.destination && (
          <p className="text-blue-600 text-sm mb-3">📍 {post.destination?.name}</p>
        )}

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-4 px-4 py-2 border-t border-b text-gray-600">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-2 hover:text-blue-600 transition ${
            isLiked ? 'text-blue-600' : ''
          }`}
        >
          <span className="text-xl">{isLiked ? '❤️' : '🤍'}</span>
          <span>{post.likes?.length || 0}</span>
        </button>

        <button className="flex items-center space-x-2 hover:text-blue-600 transition">
          <span className="text-xl">💬</span>
          <span>{post.comments?.length || 0}</span>
        </button>

        <button className="flex items-center space-x-2 hover:text-blue-600 transition">
          <span className="text-xl">↗️</span>
          <span>{post.shares || 0}</span>
        </button>
      </div>

      {/* Comments */}
      <div className="px-4 py-3 border-t">
        <div className="space-y-2 max-h-48 overflow-y-auto mb-3">
          {post.comments?.slice(0, 3).map((comment, idx) => (
            <div key={idx} className="text-sm">
              <p className="font-semibold">
                {comment.user?.firstName} {comment.user?.lastName}
              </p>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))}
        </div>

        {isAuthenticated && (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleComment}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
            >
              Post
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
