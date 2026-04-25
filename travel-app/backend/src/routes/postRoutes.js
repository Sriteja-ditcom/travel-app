import express from 'express';
import * as postController from '../controllers/postController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/explore', postController.getExplorePost);
router.get('/user/:userId', postController.getPostsByUser);

// Protected routes
router.post('/', verifyToken, postController.createPost);
router.get('/feed', verifyToken, postController.getFeedPosts);
router.post('/:postId/like', verifyToken, postController.likePost);
router.post('/:postId/unlike', verifyToken, postController.unlikePost);
router.post('/:postId/comment', verifyToken, postController.addComment);
router.delete('/:postId', verifyToken, postController.deletePost);

export default router;
