import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';

const generateToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET!, {
        expiresIn: '30d',
    });
};

export const signup = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide name, email, and password' });
    }
    
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const profilePicturePath = req.file ? `/uploads/${req.file.filename}` : undefined;

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            profilePicture: profilePicturePath,
        });

        const savedUser = await newUser.save();
        
        const userResponse = await User.findById(savedUser._id).select('-password');

        if (!userResponse) {
            return res.status(500).json({ message: 'Error creating user' });
        }

        res.status(201).json({
            token: generateToken(savedUser._id as string),
            user: userResponse
        });

    } catch (error: any) {
        console.error('Signup Error:', error);
        res.status(500).json({ message: 'Server error during signup', error: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide email and password' });
    }

    try {
        // Explicitly select the password field which is excluded by default in the schema
        const user = await User.findOne({ email }).select('+password');
        
        if (!user || !user.password) {
             return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Fetch user data again without the password for the response
        const userResponse = await User.findById(user._id).select('-password');

        res.status(200).json({
            token: generateToken(user._id as string),
            user: userResponse
        });

    } catch (error: any) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error during login', error: error.message });
    }
};