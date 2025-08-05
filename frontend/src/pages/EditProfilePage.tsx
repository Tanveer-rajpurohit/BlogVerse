
import type React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import api from "../services/api"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { CgSpinner } from "react-icons/cg"
import { User, FileText, Twitter, Linkedin, Github, Save, ArrowLeft, Sparkles } from "lucide-react"

const EditProfilePage = () => {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    socialLinks: { twitter: "", linkedin: "", github: "" },
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        bio: user.bio || "",
        socialLinks: {
          twitter: user.socialLinks?.twitter || "",
          linkedin: user.socialLinks?.linkedin || "",
          github: user.socialLinks?.github || "",
        },
      })
    }
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value },
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.put("/users/profile", formData)
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}")
      login({ user: data, token: storedUser.token })
      toast.success("Profile updated successfully!")
      navigate(`/profile/${user?._id}`)
    } catch (error) {
      toast.error("Failed to update profile.")
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <CgSpinner className="animate-spin text-purple-600 text-6xl mb-4" />
        <p className="text-gray-600 font-medium">Loading profile...</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-2xl">
            <User className="text-purple-600" size={32} />
          </div>
        </div>
        <h1 className="text-5xl font-extrabold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
          Edit Your Profile
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Customize your profile to let others know more about you and your story.
        </p>
      </div>

      {/* Back Navigation */}
      <div className="mb-8">
        <button
          onClick={() => navigate(`/profile/${user._id}`)}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors duration-300 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Profile
        </button>
      </div>

      <div className="glass-effect p-8 md:p-12 rounded-3xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <h2
              className="text-2xl font-bold gradient-text flex items-center gap-3"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              <Sparkles size={28} />
              Basic Information
            </h2>

            <div>
              <label htmlFor="name" className=" text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <User className="text-purple-600" size={20} />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="bio" className=" text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <FileText className="text-purple-600" size={20} />
                Bio
              </label>
              <textarea
                name="bio"
                id="bio"
                rows={5}
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself, your interests, and what drives you to write..."
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">Share your story, interests, and what makes you unique.</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6 pt-8 border-t border-gray-200">
            <h2
              className="text-2xl font-bold gradient-text flex items-center gap-3"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              <Twitter size={28} />
              Social Links
            </h2>
            <p className="text-gray-600">Connect your social profiles to help others find and follow you.</p>

            <div className="grid gap-6">
              <div>
                <label htmlFor="twitter" className=" text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Twitter className="text-blue-500" size={20} />
                  Twitter
                </label>
                <input
                  type="url"
                  name="twitter"
                  id="twitter"
                  placeholder="https://twitter.com/yourhandle"
                  value={formData.socialLinks.twitter}
                  onChange={handleSocialChange}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                />
              </div>

              <div>
                <label
                  htmlFor="linkedin"
                  className=" text-lg font-bold text-gray-800 mb-3 flex items-center gap-2"
                >
                  <Linkedin className="text-blue-700" size={20} />
                  LinkedIn
                </label>
                <input
                  type="url"
                  name="linkedin"
                  id="linkedin"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={formData.socialLinks.linkedin}
                  onChange={handleSocialChange}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                />
              </div>

              <div>
                <label htmlFor="github" className=" text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Github className="text-gray-800" size={20} />
                  GitHub
                </label>
                <input
                  type="url"
                  name="github"
                  id="github"
                  placeholder="https://github.com/yourusername"
                  value={formData.socialLinks.github}
                  onChange={handleSocialChange}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-gray-200 focus:border-gray-500 transition-all duration-300 bg-white/80 backdrop-blur-sm text-lg"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={24} />
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving Changes...
                </div>
              ) : (
                "Save Changes"
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate(`/profile/${user._id}`)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl hover:border-purple-300 transition-all duration-300 font-semibold text-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditProfilePage
