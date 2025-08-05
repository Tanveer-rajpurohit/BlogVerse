import { Request, Response } from 'express';
import User from '../models/User';
import Post from '../models/Post';

export const getUserProfileAndPosts = async (req: Request, res: Response) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 }).populate('author', 'name profilePicture');
        res.json({ user, posts });
    } catch (error: any) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const updateUserProfile = async (req: Request, res: Response) => {
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized' });
    }
    try {
        const user = await User.findById(req.user.id);
        if (user) {
            user.name = req.body.name || user.name;
            user.bio = req.body.bio; 
            if (req.body.socialLinks) {
                user.socialLinks = {
                    twitter: req.body.socialLinks.twitter || '',
                    linkedin: req.body.socialLinks.linkedin || '',
                    github: req.body.socialLinks.github || '',
                };
            }
            const updatedUser = await user.save();
            const userResponse = await User.findById(updatedUser._id).select('-password');
            res.json(userResponse);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error: any) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};