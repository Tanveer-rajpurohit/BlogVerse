import { Link } from "react-router-dom"
import type { Post } from "../types"
import { Calendar, Heart } from "lucide-react"

const PostCard = ({ post }: { post: Post }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

  return (
    <article className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transition-all duration-200 group">
      <Link to={`/post/${post._id}`} className="block overflow-hidden aspect-video">
        {post.coverImage ? (
          <img
            src={`${API_BASE_URL}${post.coverImage}`}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <span className="text-blue-300 text-4xl font-bold opacity-50">B</span>
          </div>
        )}
      </Link>

      <div className="p-6">
        <h2 className="text-lg font-bold mb-3 leading-tight line-clamp-2" style={{ fontFamily: "Poppins, sans-serif" }}>
          <Link to={`/post/${post._id}`} className="text-gray-900 hover:text-blue-600 transition-colors duration-200">
            {post.title}
          </Link>
        </h2>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <Link
            to={`/profile/${post.author._id}`}
            className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200 -ml-2"
          >
            <img
              src={`${API_BASE_URL}${post.author.profilePicture}`}
              alt={post.author.name}
              className="w-8 h-8 rounded-full object-cover border border-gray-200"
            />
            <div>
              <div className="font-medium text-gray-900 text-sm">{post.author.name}</div>
              <div className="flex items-center text-xs text-gray-500 mt-0.5">
                <Calendar size={10} className="mr-1" />
                {new Date(post.createdAt).toLocaleDateString()}
              </div>
            </div>
          </Link>

          <div className="flex items-center text-gray-500">
            <Heart size={14} className="mr-1" />
            <span className="text-sm">{post.likes.length}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PostCard
