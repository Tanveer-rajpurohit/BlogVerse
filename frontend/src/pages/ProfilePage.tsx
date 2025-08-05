

import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import api from "../services/api"
import { CgSpinner } from "react-icons/cg"
import PostCard from "../components/PostCard"
import { Mail, Edit, Twitter, Linkedin, Github, Calendar, BookOpen, Heart, Users } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import type { User, Post } from "../types"

interface ProfileData {
  user: User
  posts: Post[]
}

const ProfilePage = () => {
  const { userId } = useParams<{ userId: string }>()
  const { user: loggedInUser } = useAuth()
  const [profileData, setProfileData] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const API_URL = import.meta.env.VITE_API_BASE_URL

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userId) return
      try {
        setLoading(true)
        const { data } = await api.get(`/users/profile/${userId}`)
        setProfileData(data)
      } catch (error) {
        console.error("Failed to fetch profile:", error)
        setProfileData(null)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [userId])

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <CgSpinner className="animate-spin text-purple-600 text-6xl mb-4" />
        <p className="text-gray-600 font-medium">Loading profile...</p>
      </div>
    )
  }

  if (!profileData) {
    return (
      <div className="text-center py-20">
        <div className="glass-effect rounded-3xl p-12 max-w-md mx-auto">
          <Users className="mx-auto text-gray-400 mb-4" size={64} />
          <h2 className="text-3xl font-bold gradient-text mb-4">User Not Found</h2>
          <p className="text-gray-600">The profile you are looking for does not exist.</p>
        </div>
      </div>
    )
  }

  const { user, posts } = profileData
  const { twitter, linkedin, github } = user.socialLinks || {}
  const isOwner = loggedInUser?._id === userId

  // Calculate total likes across all posts
  const totalLikes = posts.reduce((sum, post) => sum + post.likes.length, 0)

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      {/* Profile Header */}
      <div className="glass-effect p-8 md:p-12 rounded-3xl mb-12">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-purple-200 shadow-2xl">
              <img src={`${API_URL}${user.profilePicture}`} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-4 border-white shadow-lg"></div>
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1
                  className="text-4xl md:text-5xl font-extrabold gradient-text mb-2"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  {user.name}
                </h1>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-gray-600 mb-4">
                  <Mail size={18} />
                  <span className="font-medium">{user.email}</span>
                </div>
              </div>

              {isOwner && (
                <Link
                  to="/edit-profile"
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Edit size={18} />
                  Edit Profile
                </Link>
              )}
            </div>

            {/* Bio */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6 max-w-2xl">
              {user.bio || "This user hasn't written a bio yet. Every great story starts with a single word!"}
            </p>

            {/* Social Links */}
            {(twitter || linkedin || github) && (
              <div className="flex justify-center lg:justify-start gap-4 mb-6">
                {twitter && (
                  <a
                    href={twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors duration-300"
                  >
                    <Twitter size={18} />
                    <span className="hidden sm:inline">Twitter</span>
                  </a>
                )}
                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-xl hover:bg-blue-800 transition-colors duration-300"
                  >
                    <Linkedin size={18} />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-colors duration-300"
                  >
                    <Github size={18} />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                )}
              </div>
            )}

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-gray-200">
                <BookOpen className="text-purple-600" size={20} />
                <span className="font-bold text-gray-800">{posts.length}</span>
                <span className="text-gray-600">Stories</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-gray-200">
                <Heart className="text-pink-500" size={20} />
                <span className="font-bold text-gray-800">{totalLikes}</span>
                <span className="text-gray-600">Likes</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-xl border border-gray-200">
                <Calendar className="text-blue-500" size={20} />
                <span className="text-gray-600">Joined {new Date(user.createdAt || Date.now()).getFullYear()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="glass-effect p-8 md:p-12 rounded-3xl">
        <div className="flex items-center justify-between mb-8">
          <h2
            className="text-3xl font-bold gradient-text flex items-center gap-3"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            <BookOpen size={32} />
            Stories by {user.name}
          </h2>
          {posts.length > 0 && (
            <span className="text-gray-600 font-medium">
              {posts.length} {posts.length === 1 ? "story" : "stories"}
            </span>
          )}
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <div key={post._id} style={{ animationDelay: `${index * 0.1}s` }}>
                <PostCard post={post} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <BookOpen className="mx-auto text-gray-400 mb-6" size={64} />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No Stories Yet</h3>
            <p className="text-gray-600 text-lg mb-6">
              {isOwner ? "You haven't published any stories yet." : `${user.name} hasn't published any stories yet.`}
            </p>
            {isOwner && (
              <Link to="/create-post" className="btn-primary inline-flex items-center gap-2">
                <BookOpen size={20} />
                Write Your First Story
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfilePage
