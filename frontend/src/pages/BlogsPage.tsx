
import { useEffect, useState } from "react"
import api from "../services/api"
import PostCard from "../components/PostCard"
import { CgSpinner } from "react-icons/cg"
import type { Post } from "../types"
import { BookOpen, Search, Filter } from "lucide-react"

const BlogsPage = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const { data } = await api.get("/posts")
        setPosts(data)
      } catch (error) {
        console.error("Failed to fetch posts:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center h-96">
        <CgSpinner className="animate-spin text-purple-600 text-6xl mb-4" />
        <p className="text-gray-600 font-medium">Loading amazing stories...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
     
      <div className="text-center mb-16">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-2xl">
            <BookOpen className="text-purple-600" size={32} />
          </div>
        </div>

        <h1 className="text-5xl font-extrabold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
          All Stories
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore our complete collection of inspiring stories, insights, and ideas from writers around the world.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 max-w-2xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search stories..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-xl hover:border-purple-300 transition-all duration-300">
            <Filter size={20} className="text-gray-600" />
            <span className="font-medium text-gray-700">Filter</span>
          </button>
        </div>
      </div>

      {posts.length > 0 ? (
        <div>
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-600 font-medium">
              Showing <span className="font-bold text-purple-600">{posts.length}</span> stories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <div key={post._id} style={{ animationDelay: `${index * 0.1}s` }}>
                <PostCard post={post} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="glass-effect rounded-3xl p-12 max-w-md mx-auto">
            <BookOpen className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Stories Found</h3>
            <p className="text-gray-600">Be the first to share your story with the community!</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default BlogsPage
