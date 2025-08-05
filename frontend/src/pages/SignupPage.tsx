

import type React from "react"
import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import api from "../services/api"
import toast from "react-hot-toast"
import { useNavigate, Link } from "react-router-dom"
import { Mail, Lock, User, Camera, Sparkles } from "lucide-react"

const SignupPage = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [profilePicture, setProfilePicture] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !password) {
      return toast.error("Please fill in all required fields.")
    }
    setLoading(true)
    const formData = new FormData()
    formData.append("name", name)
    formData.append("email", email)
    formData.append("password", password)
    if (profilePicture) {
      formData.append("profilePicture", profilePicture)
    }
    try {
      const response = await api.post("/auth/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      login(response.data)
      toast.success("Account created successfully! Welcome!")
      navigate("/")
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Signup failed.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center items-center py-20 px-4 min-h-screen">
      <div className="w-full max-w-md relative">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-3xl opacity-20 transform -rotate-6"></div>

        <div className="relative glass-effect p-10 space-y-8 rounded-3xl">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl">
                <Sparkles className="text-white" size={32} />
              </div>
            </div>
            <h2 className="text-4xl font-extrabold gradient-text mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
              Join BlogVerse
            </h2>
            <p className="text-gray-600 font-medium">Create your account and start sharing stories</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="form-input pl-12"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div className="relative">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="form-input pl-12"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="relative">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="form-input pl-12"
                  placeholder="Create a strong password"
                />
              </div>
            </div>

            <div className="relative">
              <label htmlFor="profilePicture" className="block text-sm font-semibold text-gray-700 mb-2">
                Profile Picture (Optional)
              </label>
              <div className="relative">
                <Camera className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="profilePicture"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProfilePicture(e.target.files ? e.target.files[0] : null)}
                  className="form-input pl-12 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 cursor-pointer"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full btn-primary text-lg py-4">
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating Account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-purple-600 hover:text-purple-700 transition-colors duration-300"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignupPage
