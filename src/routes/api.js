import express from 'express';
import { getPosts, getPostsById, createPost, updatePost, deletePost } from '../controllers/userController.js';

const router = express.Router();

router.get('/posts', getPosts);
router.get('/posts/:id', getPostsById);
router.post('/posts', createPost);
router.put('/posts/:id', updatePost);
router.delete('/posts/:id', deletePost);

export default router;