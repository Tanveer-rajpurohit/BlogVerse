

import type React from "react"

import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import api from "../services/api"
import PostContent from "../components/PostContent"
import { CgSpinner } from "react-icons/cg"
import { Edit, Trash2, Heart, MessageSquare, Calendar, ArrowLeft, Send, MoreHorizontal } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import toast from "react-hot-toast"
import type { Post, Comment } from "../types"

const PostDetailPage = () => {
  const { postId } = useParams<{ postId: string }>()
  const navigate = useNavigate()
  const { user: loggedInUser, isAuthenticated } = useAuth()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [isSubmittingComment, setIsSubmittingComment] = useState(false)
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

  useEffect(() => {
    const fetchPost = async () => {
      if (!postId) return
      try {
        setLoading(true)
        const { data } = await api.get(`/posts/${postId}`)
        setPost(data)
      } catch (error) {
        console.error("Failed to fetch post:", error)
        setPost(null)
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [postId])

  const handleLike = async () => {
    if (!isAuthenticated) return toast.error("Please sign in to like this post.")
    try {
      const { data } = await api.put(`/posts/${postId}/like`)
      setPost(data)
    } catch (error) {
      toast.error("Failed to update like status.")
    }
  }

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return
    if (!isAuthenticated) return toast.error("Please sign in to comment.")

    setIsSubmittingComment(true)
    try {
      const { data: updatedPost } = await api.post(`/posts/${postId}/comments`, { text: newComment })
      setPost(updatedPost)
      setNewComment("")
      toast.success("Comment added!")
    } catch (error) {
      toast.error("Failed to add comment.")
    } finally {
      setIsSubmittingComment(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
      try {
        await api.delete(`/posts/${postId}`)
        toast.success("Post deleted successfully")
        navigate("/")
      } catch (error) {
        toast.error("Failed to delete post.")
      }
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-96">
        <CgSpinner className="animate-spin text-blue-600 text-4xl mb-4" />
        <p className="text-gray-600 text-sm">Loading article...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-200">
          <MessageSquare className="mx-auto text-gray-400 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Article Not Found</h2>
          <p className="text-gray-600 mb-6">The article you are looking for does not exist or has been removed.</p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  const isAuthor = loggedInUser && loggedInUser._id === post.author._id
  const hasLiked = loggedInUser && post.likes.includes(loggedInUser._id)
  const formattedDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>
        </div>

        {/* Main Article */}
        <article className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          {/* Cover Image */}
          {post.coverImage && (
            <div className="aspect-video w-full overflow-hidden">
              <img src={`${API_BASE_URL}${post.coverImage}`} alt={post.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="p-8">
            {/* Article Header */}
            <header className="mb-8">
              <h1
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                {post.title}
              </h1>

              {/* Author Info and Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Link
                    to={`/profile/${post.author._id}`}
                    className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200"
                  >
                    <img
                      src={`${API_BASE_URL}${post.author.profilePicture}`}
                      alt={post.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-gray-200"
                    />
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{post.author.name}</div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar size={12} />
                        <time dateTime={post.createdAt}>{formattedDate}</time>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Author Actions */}
                {isAuthor && (
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/post/edit/${post._id}`}
                      className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200 text-sm font-medium"
                    >
                      <Edit size={14} /> Edit
                    </Link>
                    <button
                      onClick={handleDelete}
                      className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200 text-sm font-medium"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </header>

            {/* Article Content */}
            <div
              className="prose prose-gray max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900 mb-8"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <PostContent content={post.content} />
            </div>

            {/* Engagement Section */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium ${
                    hasLiked
                      ? "text-red-600 bg-red-50 hover:bg-red-100"
                      : "text-gray-600 hover:text-red-600 hover:bg-gray-50"
                  }`}
                >
                  <Heart size={16} fill={hasLiked ? "currentColor" : "none"} />
                  <span>{post.likes.length}</span>
                </button>

                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <MessageSquare size={16} />
                  <span>{post.comments.length} comments</span>
                </div>
              </div>

              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
            Comments ({post.comments.length})
          </h2>

          {/* Comment Form */}
          {isAuthenticated ? (
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <div className="flex gap-4">
                <img
                  src={`${API_BASE_URL}${loggedInUser?.profilePicture}`}
                  alt={loggedInUser?.name}
                  className="w-8 h-8 rounded-full object-cover border border-gray-200 flex-shrink-0"
                />
                <div className="flex-1">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a comment..."
                    className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                    rows={3}
                  />
                  <div className="flex justify-end mt-3">
                    <button
                      type="submit"
                      disabled={isSubmittingComment || !newComment.trim()}
                      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                    >
                      <Send size={14} />
                      {isSubmittingComment ? "Posting..." : "Post comment"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700 text-center text-sm">
                <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                  Sign in
                </Link>{" "}
                to join the conversation.
              </p>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {post.comments.length > 0 ? (
              post.comments
                .slice()
                .reverse()
                .map((comment: Comment) => (
                  <div key={comment._id} className="flex gap-4">
                    <Link to={`/profile/${comment.user._id}`} className="flex-shrink-0">
                      <img
                        src={`${API_BASE_URL}${comment.user.profilePicture}`}
                        alt={comment.user.name}
                        className="w-8 h-8 rounded-full object-cover border border-gray-200"
                      />
                    </Link>
                    <div className="flex-1 bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Link
                          to={`/profile/${comment.user._id}`}
                          className="font-medium text-gray-900 hover:text-blue-600 transition-colors text-sm"
                        >
                          {comment.user.name}
                        </Link>
                        <span className="text-gray-400">•</span>
                        <time className="text-xs text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </time>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{comment.text}</p>
                    </div>
                  </div>
                ))
            ) : (
              <div className="text-center py-8">
                <MessageSquare className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-gray-600 text-sm">No comments yet. Be the first to share your thoughts!</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default PostDetailPage
