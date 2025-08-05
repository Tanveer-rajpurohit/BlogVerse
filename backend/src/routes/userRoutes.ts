import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import User from '../models/User';
import Post from '../models/Post';
import { getUserProfileAndPosts, updateUserProfile } from '../controllers/userController';

const router = Router();

router.get('/profile/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const posts = await Post.find({ author: req.params.id }).sort({ createdAt: -1 });
        res.json({ user, posts });
    } catch (error: any) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

router.route('/profile')
    .put(protect, updateUserProfile);

router.route('/profile/:id')
    .get(getUserProfileAndPosts);


export default router;