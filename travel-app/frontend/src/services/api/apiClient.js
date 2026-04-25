import axios from 'axios';
import { MOCK_HOTELS, searchMockHotels, getMockHotelById } from '../mockData/hotels';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth API ────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  followUser: (userId) => apiClient.post(`/auth/follow/${userId}`),
  unfollowUser: (userId) => apiClient.post(`/auth/unfollow/${userId}`),
};

// ── Hotel API (backend → mock fallback) ────────────────────────────────────
export const hotelAPI = {
  async searchHotels(params = {}) {
    try {
      const res = await apiClient.get('/hotels/search', { params });
      if (res.data?.data?.length) return res;
    } catch { /* fall through */ }
    return { data: { data: searchMockHotels(params.city || '') } };
  },

  async getFeaturedHotels() {
    try {
      const res = await apiClient.get('/hotels/featured');
      if (res.data?.data?.length) return res;
    } catch { /* fall through */ }
    return { data: { data: MOCK_HOTELS.filter((h) => h.stars >= 4).slice(0, 8) } };
  },

  async getHotelsByLocation(city) {
    try {
      const res = await apiClient.get(`/hotels/location/${encodeURIComponent(city || '')}`, { timeout: 2000 });
      if (res.data?.data?.length) return res;
    } catch { /* fall through to mock */ }
    return { data: { data: searchMockHotels(city) } };
  },

  async getHotelById(id) {
    try {
      const res = await apiClient.get(`/hotels/${id}`, { timeout: 2000 });
      if (res.data?.data) return res;
    } catch { /* fall through to mock */ }
    const hotel = getMockHotelById(id);
    return { data: { data: hotel || MOCK_HOTELS[0] } };
  },

  addHotel: (data) => apiClient.post('/hotels', data),
  updateHotel: (id, data) => apiClient.put(`/hotels/${id}`, data),
  deleteHotel: (id) => apiClient.delete(`/hotels/${id}`),
};

// ── Post API ─────────────────────────────────────────────────────────────────
export const postAPI = {
  createPost: (data) => apiClient.post('/posts', data),
  getFeedPosts: (page = 1, limit = 10) => apiClient.get('/posts/feed', { params: { page, limit } }),
  getExplorePosts: (page = 1, limit = 12) => apiClient.get('/posts/explore', { params: { page, limit } }),
  getPostsByUser: (userId, page = 1, limit = 10) =>
    apiClient.get(`/posts/user/${userId}`, { params: { page, limit } }),
  likePost: (postId) => apiClient.post(`/posts/${postId}/like`),
  unlikePost: (postId) => apiClient.post(`/posts/${postId}/unlike`),
  addComment: (postId, data) => apiClient.post(`/posts/${postId}/comment`, data),
  deletePost: (postId) => apiClient.delete(`/posts/${postId}`),
};

export default apiClient;
