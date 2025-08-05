import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import upload from '../middleware/uploadMiddleware';
import { addComment, createPost, deletePost, getFeaturedPosts, getPostById, getPosts, likePost, updatePost } from '../controllers/postController';

const router = Router();

router.get('/featured', getFeaturedPosts);

router.route('/')
    .get(getPosts)
    .post(protect, upload.single('coverImage'), createPost);

router.route('/:id')
    .get(getPostById)
    .put(protect, upload.single('coverImage'), updatePost)
    .delete(protect, deletePost);

// New routes for likes and comments
router.route('/:id/like').put(protect, likePost);
router.route('/:id/comments').post(protect, addComment);


export default router;