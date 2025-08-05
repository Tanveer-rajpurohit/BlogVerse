import { Schema, model, Document, Types } from 'mongoose';

export interface IPost extends Document {
    title: string;
    content: any; 
    coverImage?: string;
    author: Types.ObjectId | Record<string, unknown>;
    likes: Types.ObjectId[];
    comments: {
        user: Types.ObjectId;
        text: string;
        createdAt: Date;
    }[];
}

const PostSchema = new Schema<IPost>({
    title: { type: String, required: true },
    content: { type: Object, required: true },
    coverImage: { type: String },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    comments: [{
        user: { type: Schema.Types.ObjectId, ref: 'User' },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
    }],
}, { timestamps: true });

export default model<IPost>('Post', PostSchema);