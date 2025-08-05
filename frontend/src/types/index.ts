
export interface User {
  _id: string;
  name: string;
  email: string;
  profilePicture: string;
  bio?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}


export interface Comment {
    _id: string;
    text: string;
    user: User;
    createdAt: string;
}

export interface Post {
  _id: string;
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: any;
  coverImage?: string;
  author: User;
  likes: string[];
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}