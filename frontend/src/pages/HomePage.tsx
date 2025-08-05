

import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"
import PostCard from "../components/PostCard"
import { CgSpinner } from "react-icons/cg"
import type { Post } from "../types"
import { ArrowRight, Sparkles, TrendingUp, Users, BookOpen, Star, Award, Globe, Heart, CheckCircle } from "lucide-react"

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedPosts = async () => {
      try {
        setLoading(true)
        const { data } = await api.get("/posts/featured")
        setPosts(data)
      } catch (error) {
        console.error("Failed to fetch featured posts:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchFeaturedPosts()
  }, [])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center h-96">
        <CgSpinner className="animate-spin text-purple-600 text-6xl mb-4" />
        <p className="text-gray-600 font-medium">Loading amazing stories...</p>
      </div>
    )
  }

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1, 4)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="py-20 text-center relative">
        <div className="absolute inset-0 hero-gradient opacity-10 rounded-3xl blur-3xl"></div>
        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-3 bg-gradient-to-r from-purple-100 to-blue-100 px-8 py-4 rounded-full shadow-lg">
              <Sparkles className="text-purple-600" size={24} />
              <span className="text-purple-700 font-bold text-lg">Welcome to BlogVerse</span>
            </div>
          </div>

          <h1
            className="text-6xl md:text-8xl font-extrabold mb-8 leading-tight"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            <span className="gradient-text">Discover Stories</span>
            <br />
            <span className="text-gray-800">That Matter</span>
          </h1>

          <p className="mt-8 text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Join thousands of writers and readers in our vibrant community. Share your voice, discover new perspectives,
            and connect with stories that inspire, educate, and entertain.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
            <Link to="/blogs" className="btn-primary text-xl px-10 py-5">
              Explore Stories
            </Link>
            <Link to="/signup" className="btn-secondary text-xl px-10 py-5">
              Start Writing
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
            <div className="glass-effect p-6 rounded-2xl text-center">
              <Users className="text-purple-500 mx-auto mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-800">10K+</div>
              <div className="text-gray-600 font-medium">Active Writers</div>
            </div>
            <div className="glass-effect p-6 rounded-2xl text-center">
              <BookOpen className="text-blue-500 mx-auto mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-800">50K+</div>
              <div className="text-gray-600 font-medium">Published Stories</div>
            </div>
            <div className="glass-effect p-6 rounded-2xl text-center">
              <Heart className="text-pink-500 mx-auto mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-800">1M+</div>
              <div className="text-gray-600 font-medium">Story Likes</div>
            </div>
            <div className="glass-effect p-6 rounded-2xl text-center">
              <Globe className="text-green-500 mx-auto mb-3" size={32} />
              <div className="text-3xl font-bold text-gray-800">150+</div>
              <div className="text-gray-600 font-medium">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Story Section */}
      {featuredPost && (
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
              Featured Story
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Handpicked by our editorial team for its exceptional quality and compelling narrative.
            </p>
          </div>

          <div className="glass-effect rounded-3xl overflow-hidden shadow-2xl group">
            <div className="grid lg:grid-cols-2 items-center">
              <div className="p-12 lg:p-16 order-2 lg:order-1">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2">
                    <Star size={20} fill="currentColor" />
                    FEATURED
                  </div>
                </div>

                <h3
                  className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  <Link
                    to={`/post/${featuredPost._id}`}
                    className="gradient-text hover:opacity-80 transition-opacity duration-300"
                  >
                    {featuredPost.title}
                  </Link>
                </h3>

                <div className="flex items-center gap-4 mb-8">
                  <Link
                    to={`/profile/${featuredPost.author._id}`}
                    className="flex items-center gap-3 hover:text-purple-600 transition-colors"
                  >
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URL}${featuredPost.author.profilePicture}`}
                      alt={featuredPost.author.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-purple-200"
                    />
                    <div>
                      <div className="font-bold text-gray-800">{featuredPost.author.name}</div>
                      <div className="text-sm text-gray-500">Featured Author</div>
                    </div>
                  </Link>
                </div>

                <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                  Dive into our most engaging story of the week, carefully selected for its unique perspective,
                  compelling narrative, and thought-provoking insights.
                </p>

                <Link
                  to={`/post/${featuredPost._id}`}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-10 py-5 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg"
                >
                  Read Full Story
                  <ArrowRight size={24} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="h-96 lg:h-full overflow-hidden order-1 lg:order-2 relative">
                {featuredPost.coverImage && (
                  <>
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URL}${featuredPost.coverImage}`}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent"></div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Stories Section */}
      {otherPosts.length > 0 && (
        <section className="py-20">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="text-5xl font-bold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
                Latest Stories
              </h2>
              <p className="text-xl text-gray-600">Fresh perspectives from our community of writers</p>
            </div>
            <Link
              to="/blogs"
              className="hidden md:flex items-center gap-2 text-purple-600 hover:text-purple-700 font-bold text-lg transition-colors duration-300"
            >
              View All Stories
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post, index) => (
              <div key={post._id} style={{ animationDelay: `${index * 0.1}s` }}>
                <PostCard post={post} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link to="/blogs" className="btn-primary text-lg px-8 py-4">
              View All Stories
            </Link>
          </div>
        </section>
      )}

      {/* Why Choose BlogVerse Section */}
      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            Why Choose BlogVerse?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built the perfect platform for writers and readers to connect, share, and grow together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="glass-effect p-8 rounded-3xl text-center group hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Award className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Quality Content</h3>
            <p className="text-gray-600 leading-relaxed">
              Our community of writers produces high-quality, engaging content that educates, inspires, and entertains
              readers worldwide.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-3xl text-center group hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Vibrant Community</h3>
            <p className="text-gray-600 leading-relaxed">
              Connect with like-minded writers and readers from around the world. Share ideas, get feedback, and grow
              together.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-3xl text-center group hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-r from-orange-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Easy to Use</h3>
            <p className="text-gray-600 leading-relaxed">
              Our intuitive editor and clean interface make it easy to write, publish, and share your stories with the
              world.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20">
        <div className="glass-effect p-12 lg:p-20 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10"></div>
          <div className="relative z-10">
            <h2
              className="text-5xl lg:text-6xl font-bold gradient-text mb-6"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Ready to Share Your Story?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Join thousands of writers who have already discovered the joy of sharing their thoughts, experiences, and
              creativity with our global community.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/signup" className="btn-primary text-xl px-12 py-6">
                Start Writing Today
              </Link>
              <Link to="/blogs" className="btn-secondary text-xl px-12 py-6">
                Explore Stories
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-8 mt-16 text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Free to join</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>No ads</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Easy publishing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                <span>Global reach</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
