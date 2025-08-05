import { Request, Response } from 'express';
import Post from '../models/Post';

export const createPost = async (req: Request, res: Response) => {
    const { title, content } = req.body;

    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    if (!title || !content) {
        return res.status(400).json({ message: 'Title and content are required' });
    }

    let parsedContent;
    try {
       
        parsedContent = JSON.parse(content);
    } catch (error) {
        return res.status(400).json({ message: 'Invalid content format. Must be a JSON string.' });
    }
    
    try {
        const newPost = new Post({
            title,
            content: parsedContent,
            coverImage: req.file ? `/uploads/${req.file.filename}` : '',
            author: req.user.id,
        });

        const createdPost = await newPost.save();
       
        const populatedPost = await Post.findById(createdPost._id).populate('author', 'name profilePicture');
        
        res.status(201).json(populatedPost);
    } catch (error: any) {
        console.error('Create Post Error:', error);
        res.status(400).json({ message: 'Post creation failed', error: error.message });
    }
};

export const getPosts = async (req: Request, res: Response) => {
    try {
        const posts = await Post.find({})
                                .populate('author', 'name profilePicture')
                                .populate('comments.user', 'name profilePicture')
                                .sort({ createdAt: -1 });
        res.json(posts);
    } catch (error: any) {
        console.error('Get Posts Error:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const getPostById = async (req: Request, res: Response) => {
    try {
        const post = await Post.findById(req.params.id)
                               .populate('author', 'name email profilePicture')
                               .populate('comments.user', 'name profilePicture');
        if (post) {
            res.json(post);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error:any) {
        if (error.kind === 'ObjectId') {
             return res.status(404).json({ message: 'Post not found' });
        }
        console.error('Get Post By ID Error:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


export const updatePost = async (req: Request, res: Response) => {
    const { title, content } = req.body;
    const { id } = req.params;

    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    try {
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to edit this post' });
        }

        post.title = title || post.title;
        if (content) {
            try {
                post.content = JSON.parse(content);
            } catch (e) {
                return res.status(400).json({ message: 'Invalid content JSON format' });
            }
        }
        if (req.file) {
            post.coverImage = `/uploads/${req.file.filename}` || '';
        }

        const updatedPost = await post.save();
        res.json(updatedPost);

    } catch (error: any) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const deletePost = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    try {
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to delete this post' });
        }

        await post.deleteOne();
        res.json({ message: 'Post removed successfully' });

    } catch (error: any) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};




export const likePost = async (req: Request, res: Response) => {
    if (!req.user) {
        return res.status(401).json({ message: 'User not found, please log in.' });
    }

    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const userId = req.user.id;

        if (post.likes.includes(userId as any)) {
            post.likes = post.likes.filter(
                (likeId) => likeId.toString() !== userId
            );
        } else {
            post.likes.push(userId as any);
        }

        await post.save();
        const updatedPost = await Post.findById(post._id).populate('author', 'name profilePicture');
        res.json(updatedPost);

    } catch (error: any) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


export const addComment = async (req: Request, res: Response) => {
    if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
    }
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const newComment = {
            text: req.body.text,
            user: req.user.id as any,
            createdAt: new Date(),
        };

        post.comments.push(newComment as any);

        await post.save();
        
        const populatedPost = await Post.findById(post._id)
            .populate('author', 'name profilePicture')
            .populate('comments.user', 'name profilePicture'); 

        res.status(201).json(populatedPost);

    } catch (error: any) {
        console.error("Add Comment Error:", error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


export const getFeaturedPosts = async (req: Request, res: Response) => {
    try {
        const featuredPosts = await Post.aggregate([
            { $addFields: { likesCount: { $size: "$likes" } } },
            { $sort: { likesCount: -1 } },
            { $limit: 3 },
            // Lookup author details
            { $lookup: { from: 'users', localField: 'author', foreignField: '_id', as: 'author' } },
            { $unwind: "$author" }
        ]);
        res.json(featuredPosts);
    } catch (error: any) {
        console.error('Error fetching featured posts:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};