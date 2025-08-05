
import type React from "react"

import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"
import toast from "react-hot-toast"
import Editor from "../components/Editor"
import { Save, Upload, FileText, ImageIcon, Sparkles } from "lucide-react"
import type EditorJS from "@editorjs/editorjs"

const CreatePostPage = () => {
  const navigate = useNavigate()
  const editorRef = useRef<EditorJS | null>(null)
  const [title, setTitle] = useState("")
  const [coverImage, setCoverImage] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null
    setCoverImage(file)

    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setImagePreview(null)
    }
  }

  const handleSave = async () => {
    if (!title.trim()) return toast.error("Title is required!")
    if (!editorRef.current) return toast.error("Editor is not initialized.")

    setLoading(true)
    try {
      const content = await editorRef.current.save()
      if (content.blocks.length === 0) {
        setLoading(false)
        return toast.error("Content cannot be empty!")
      }

      const formData = new FormData()
      formData.append("title", title)
      formData.append("content", JSON.stringify(content))
      if (coverImage) {
        formData.append("coverImage", coverImage)
      }

      const { data } = await api.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      toast.success("Post created successfully!")
      navigate(`/post/${data._id}`)
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create post")
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-2xl">
            <FileText className="text-purple-600" size={32} />
          </div>
        </div>
        <h1 className="text-5xl font-extrabold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
          Create Your Story
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Share your thoughts, ideas, and experiences with the world. Every great story starts with a single word.
        </p>
      </div>

      <div className="glass-effect p-8 md:p-12 rounded-3xl">
        <div className="space-y-8">
          <div className="relative">
            <label className=" text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ImageIcon className="text-purple-600" size={24} />
              Cover Image
              <span className="text-sm font-normal text-gray-500">(Optional)</span>
            </label>

            <div className="relative">
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" id="cover-image" />
              <label
                htmlFor="cover-image"
                className="flex flex-col items-center justify-center w-full h-64 border-3 border-dashed border-purple-300 rounded-2xl cursor-pointer bg-gradient-to-br from-purple-50 to-blue-50 hover:from-purple-100 hover:to-blue-100 transition-all duration-300 group"
              >
                {imagePreview ? (
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img
                      src={imagePreview || "/placeholder.svg"}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Upload className="text-white" size={32} />
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <Upload
                      className="mx-auto text-purple-400 mb-4 group-hover:text-purple-600 transition-colors"
                      size={48}
                    />
                    <p className="text-lg font-semibold text-gray-700 mb-2">Upload Cover Image</p>
                    <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          <div>
            <label className=" text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Sparkles className="text-purple-600" size={24} />
              Story Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's your story about?"
              className="w-full text-3xl font-bold p-6 border-3 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 focus:outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm placeholder-gray-400"
              style={{ fontFamily: "Poppins, sans-serif" }}
            />
          </div>

          <div>
            <label className=" text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FileText className="text-purple-600" size={24} />
              Your Story
            </label>
            <div className="border-3 border-gray-200 rounded-2xl p-6 min-h-[500px] bg-white/80 backdrop-blur-sm focus-within:ring-4 focus-within:ring-purple-200 focus-within:border-purple-500 transition-all duration-300">
              <Editor editorRef={editorRef} holder="editorjs-container" />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-12 pt-8 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={24} />
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Publishing...
              </div>
            ) : (
              "Publish Story"
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl hover:border-purple-300 transition-all duration-300 font-semibold text-gray-700"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreatePostPage
