import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string; 
    profilePicture?: string;
    bio?: string;
    socialLinks?: {
        twitter?: string;
        linkedin?: string;
        github?: string;
    };
}

const UserSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false }, 
    profilePicture: { type: String, default: '' },
    bio: { type: String, default: '' },
    socialLinks: {
        twitter: { type: String, default: '' },
        linkedin: { type: String, default: '' },
        github: { type: String, default: '' },
    },
}, { timestamps: true });

export default model<IUser>('User', UserSchema);