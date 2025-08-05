import { Router } from 'express';
import { signup, login } from '../controllers/authController';
import upload from '../middleware/uploadMiddleware';

const router = Router();

router.post('/signup', upload.single('profilePicture'), signup);

router.post('/login', login);

export default router;