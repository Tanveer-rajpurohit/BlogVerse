
import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../services/api"
import toast from "react-hot-toast"
import Editor from "../components/Editor"
import type { OutputData } from "@editorjs/editorjs"
import { Save, Upload, FileText, ImageIcon, Sparkles, ArrowLeft } from "lucide-react"
import { CgSpinner } from "react-icons/cg"
import type { Post } from "../types"
import type EditorJS from "@editorjs/editorjs"

const EditPostPage = () => {
  const { postId } = useParams<{ postId: string }>()
  const navigate = useNavigate()
  const editorRef = useRef<EditorJS | null>(null)

  const [title, setTitle] = useState("")
  const [initialContent, setInitialContent] = useState<OutputData | undefined>(undefined)
  const [coverImage, setCoverImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [currentCoverImage, setCurrentCoverImage] = useState<string | null>(null)
  const [initialLoading, setInitialLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const fetchPostData = async () => {
      try {
        const { data }: { data: Post } = await api.get(`/posts/${postId}`)
        setTitle(data.title)
        setInitialContent(data.content)
        if (data.coverImage) {
          setCurrentCoverImage(`${import.meta.env.VITE_API_BASE_URL}${data.coverImage}`)
        }
      } catch (error) {
        toast.error("Failed to load post data or you don't have permission.")
        navigate("/")
      } finally {
        setInitialLoading(false)
      }
    }
    if (postId) {
      fetchPostData()
    }
  }, [postId, navigate])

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

  const handleUpdate = async () => {
    if (!editorRef.current) return

    setIsSaving(true)
    try {
      const content = await editorRef.current.save()

      const formData = new FormData()
      formData.append("title", title)
      formData.append("content", JSON.stringify(content))
      if (coverImage) {
        formData.append("coverImage", coverImage)
      }

      await api.put(`/posts/${postId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      toast.success("Post updated successfully!")
      navigate(`/post/${postId}`)
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update post")
    } finally {
      setIsSaving(false)
    }
  }

  if (initialLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <CgSpinner className="animate-spin text-purple-600 text-6xl mb-4" />
        <p className="text-gray-600 font-medium">Loading your story...</p>
      </div>
    )
  }

  const displayImage = imagePreview || currentCoverImage

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-4 rounded-2xl">
            <FileText className="text-blue-600" size={32} />
          </div>
        </div>
        <h1 className="text-5xl font-extrabold gradient-text mb-4" style={{ fontFamily: "Poppins, sans-serif" }}>
          Edit Your Story
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Refine your thoughts and perfect your narrative. Great stories evolve with every edit.
        </p>
      </div>

      <div className="glass-effect p-8 md:p-12 rounded-3xl">
        <div className="space-y-8">
          <div className="relative">
            <label className=" text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ImageIcon className="text-blue-600" size={24} />
              Update Cover Image
              <span className="text-sm font-normal text-gray-500">(Optional)</span>
            </label>

            <div className="relative">
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" id="cover-image" />
              <label
                htmlFor="cover-image"
                className="flex flex-col items-center justify-center w-full h-64 border-3 border-dashed border-blue-300 rounded-2xl cursor-pointer bg-gradient-to-br from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 transition-all duration-300 group"
              >
                {displayImage ? (
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img src={displayImage || "/placeholder.svg"} alt="Cover" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Upload className="text-white" size={32} />
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <Upload
                      className="mx-auto text-blue-400 mb-4 group-hover:text-blue-600 transition-colors"
                      size={48}
                    />
                    <p className="text-lg font-semibold text-gray-700 mb-2">Upload New Cover Image</p>
                    <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          <div>
            <label className=" text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Sparkles className="text-blue-600" size={24} />
              Story Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's your story about?"
              className="w-full text-3xl font-bold p-6 border-3 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm"
              style={{ fontFamily: "Poppins, sans-serif" }}
            />
          </div>

          <div>
            <label className=" text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FileText className="text-blue-600" size={24} />
              Your Story
            </label>
            <div className="border-3 border-gray-200 rounded-2xl p-6 min-h-[500px] bg-white/80 backdrop-blur-sm focus-within:ring-4 focus-within:ring-blue-200 focus-within:border-blue-500 transition-all duration-300">
              {!initialLoading && (
                <Editor editorRef={editorRef} initialData={initialContent} holder="editorjs-container" />
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-12 pt-8 border-t border-gray-200">
          <button
            onClick={handleUpdate}
            disabled={isSaving}
            className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={24} />
            {isSaving ? (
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
            onClick={() => navigate(`/post/${postId}`)}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl hover:border-blue-300 transition-all duration-300 font-semibold text-gray-700"
          >
            <ArrowLeft size={20} />
            Back to Post
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditPostPage
